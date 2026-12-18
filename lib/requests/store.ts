import "server-only";
import { areas, inNcr, nearestArea } from "@/lib/areas";
import type { SessionUser } from "@/lib/auth/users";
import { genders, isWorn, itemNames, sizes } from "@/lib/catalog";
import { ngos } from "@/lib/ops/ngos";
import { ngoName, stockAdd } from "@/lib/ops/store";
import type { Kind, LiveEvent, NewReq, Req } from "./types";

type Listener = (e: LiveEvent) => void;
type Db = { items: Map<string, Req>; subs: Set<Listener> };
export type Result = { ok: true; item: Req } | { ok: false; error: "missing" | "taken" | "forbidden" };

const system = { id: "system", name: "Kambal Quest", role: "coordinator" } as const;

const titleOf = (kind: Kind, item: string, qty: number) =>
  kind === "need" ? `${item} needed` : kind === "spot" ? "Sleeping spot" : `${qty} × ${item} to collect`;

function seed(): Db {
  const rows: [Kind, string, number, string][] = [
    ["need", "Blanket", 12, "Nizamuddin Bridge"],
    ["spot", "Blanket", 1, "Kashmere Gate ISBT"],
    ["donation", "Jacket", 8, "Hauz Khas"],
    ["need", "Warm food", 20, "Huda City Centre"],
    ["spot", "Blanket", 1, "Sector 18 Metro"],
    ["need", "Blanket", 6, "Ghaziabad Station"],
  ];
  const items = new Map<string, Req>();
  rows.forEach(([kind, item, qty, area], i) => {
    const a = areas.find((x) => x.name === area)!;
    const id = `seed-${i + 1}`;
    items.set(id, {
      id, kind, item, qty, title: titleOf(kind, item, qty), area, lat: a.lat, lng: a.lng,
      status: "open", at: Date.now() - (i + 1) * 600_000, by: system,
    });
  });
  return { items, subs: new Set() };
}

// Survives dev hot reloads. Replace with DynamoDB plus AppSync subscriptions when the backend lands.
const g = globalThis as unknown as { __kq3?: Db };
const db = (g.__kq3 ??= seed());

const emit = (e: LiveEvent) => db.subs.forEach((fn) => fn(e));
const jitter = () => (Math.random() - 0.5) * 0.008;
const pick = <T extends string>(v: unknown, from: readonly T[], fallback: T) => (from.includes(v as T) ? (v as T) : fallback);

export const list = () => [...db.items.values()].sort((a, b) => b.at - a.at);

export const subscribe = (fn: Listener) => {
  db.subs.add(fn);
  return () => void db.subs.delete(fn);
};

/** Validates the input and opens a request. Returns the problem as text when it is not valid. */
export function create(input: NewReq, by: SessionUser): Req | string {
  const { kind } = input;
  const item = kind === "spot" ? "Blanket" : input.item ?? "";
  if (!itemNames.includes(item)) return "Pick an item";

  let { lat, lng } = input;
  let area = areas.find((a) => a.name === input.area);
  if (typeof lat === "number" && typeof lng === "number" && inNcr(lat, lng)) {
    area = nearestArea(lat, lng);
  } else if (area) {
    lat = area.lat + jitter();
    lng = area.lng + jitter();
  } else return "Pick a place or share your location";

  const photo = typeof input.photo === "string" && input.photo.startsWith("data:image/jpeg;base64,") && input.photo.length < 90_000 ? input.photo : undefined;
  const qty = kind === "spot" ? 1 : Math.min(99, Math.max(1, Math.round(Number(input.qty) || 1)));
  const worn = isWorn(item);

  const req: Req = {
    id: crypto.randomUUID(),
    kind,
    title: titleOf(kind, item, qty),
    item,
    qty,
    gender: worn ? pick(input.gender, genders, "Any") : undefined,
    size: worn ? pick(input.size, sizes, "Free") : undefined,
    area: area!.name,
    lat: lat!,
    lng: lng!,
    note: input.note?.trim().slice(0, 140) || undefined,
    photo: kind === "spot" ? photo : undefined,
    behalf: input.behalf || undefined,
    status: "open",
    at: Date.now(),
    by,
  };
  db.items.set(req.id, req);
  emit({ type: "created", item: req });
  return req;
}

function update(id: string, change: (r: Req) => Req | "taken" | "forbidden"): Result {
  const cur = db.items.get(id);
  if (!cur) return { ok: false, error: "missing" };
  const next = change(cur);
  if (typeof next === "string") return { ok: false, error: next };
  db.items.set(id, next);
  emit({ type: "updated", item: next });
  return { ok: true, item: next };
}

export const accept = (id: string, helper: SessionUser) =>
  update(id, (r) =>
    r.status === "open"
      ? { ...r, status: "accepted", helper: { id: helper.id, name: helper.name, ngo: ngoName(helper.id) }, acceptedAt: Date.now() }
      : "taken",
  );

export function complete(id: string, helper: SessionUser) {
  const res = update(id, (r) =>
    r.status !== "accepted" || r.helper?.id !== helper.id ? "forbidden" : { ...r, status: "done", doneAt: Date.now() },
  );
  // A collected donation goes into the stock room.
  if (res.ok && res.item.kind === "donation") {
    const { item, gender, size, qty } = res.item;
    stockAdd({ item, gender: gender ?? "Any", size: size ?? "Free", qty });
  }
  return res;
}

const who = (u: SessionUser) => ({ id: u.id, name: u.name, ngo: ngoName(u.id) });
const holds = (r: Req, u: SessionUser) => r.status === "accepted" && r.helper?.id === u.id;
const reopen = (r: Req): Req => ({ ...r, status: "open", helper: undefined, acceptedAt: undefined });

/** Anyone who sees an unverified spot can verify it, except whoever reported it. */
export const verify = (id: string, user: SessionUser) =>
  update(id, (r) =>
    r.kind !== "spot" || r.status !== "open" ? "taken" : r.by.id === user.id ? "forbidden" : { ...r, status: "done", helper: who(user), doneAt: Date.now() },
  );

/** The helper gives the quest back. It returns to the queue for someone else. */
export const cancel = (id: string, helper: SessionUser) => update(id, (r) => (holds(r, helper) ? reopen(r) : "forbidden"));

/** The person was not there: drop this quest and take another open one in one step. */
export function reroute(id: string, helper: SessionUser, to: string): Result {
  const from = db.items.get(id);
  const next = db.items.get(to);
  if (!from || !next) return { ok: false, error: "missing" };
  if (!holds(from, helper)) return { ok: false, error: "forbidden" };
  if (next.id === from.id || next.status !== "open" || next.kind === "spot") return { ok: false, error: "taken" };
  cancel(id, helper);
  return accept(to, helper);
}

/** The person was not there: hand the items to an NGO drop-off. Closes the need and adds to stock. */
export function toNgo(id: string, helper: SessionUser, ngoId: string): Result {
  const ngo = ngos.find((n) => n.id === ngoId);
  if (!ngo) return { ok: false, error: "missing" };
  const res = update(id, (r) =>
    !holds(r, helper) || r.kind !== "need" || !ngo.drop.takes.includes(r.item)
      ? "forbidden"
      : { ...r, status: "done", doneAt: Date.now(), drop: { id: ngo.id, name: ngo.name } },
  );
  if (res.ok) {
    const { item, gender, size, qty } = res.item;
    stockAdd({ item, gender: gender ?? "Any", size: size ?? "Free", qty });
  }
  return res;
}
