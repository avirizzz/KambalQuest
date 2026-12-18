import "server-only";
import { areas } from "@/lib/areas";
import type { SessionUser } from "@/lib/auth/users";
import { kinds, type Kind, type LiveEvent, type Req } from "./types";

type Listener = (e: LiveEvent) => void;
type Db = { items: Map<string, Req>; subs: Set<Listener> };
type Result = { ok: true; item: Req } | { ok: false; error: "missing" | "taken" | "forbidden" };

const system = { id: "system", name: "Kambal Quest", role: "coordinator" } as const;

function seed(): Db {
  const rows: [Kind, string, string][] = [
    ["blanket", "Drop 12 blankets", "Nizamuddin Bridge"],
    ["spot", "Verify a sleeping spot", "Kashmere Gate ISBT"],
    ["pickup", "Jacket swap pickup", "Hauz Khas"],
    ["pickup", "Warm tea run", "Sarai Kale Khan"],
  ];
  const items = new Map<string, Req>();
  rows.forEach(([kind, title, area], i) => {
    const a = areas.find((x) => x.name === area)!;
    const id = `seed-${i + 1}`;
    items.set(id, { id, kind, title, area, lat: a.lat, lng: a.lng, status: "open", at: Date.now() - (i + 1) * 600_000, by: system });
  });
  return { items, subs: new Set() };
}

// Survives dev hot reloads. Replace with DynamoDB plus AppSync subscriptions when the backend lands.
const g = globalThis as unknown as { __kq?: Db };
const db = (g.__kq ??= seed());

const emit = (e: LiveEvent) => db.subs.forEach((fn) => fn(e));
const jitter = () => (Math.random() - 0.5) * 0.008;

export const list = () => [...db.items.values()].sort((a, b) => b.at - a.at);

export const subscribe = (fn: Listener) => {
  db.subs.add(fn);
  return () => void db.subs.delete(fn);
};

export function create(kind: Kind, area: string, note: string | undefined, by: SessionUser): Req | null {
  const spot = areas.find((a) => a.name === area);
  if (!spot) return null;
  const item: Req = {
    id: crypto.randomUUID(),
    kind,
    title: kinds[kind].title,
    area: spot.name,
    lat: spot.lat + jitter(),
    lng: spot.lng + jitter(),
    note: note?.trim().slice(0, 140) || undefined,
    status: "open",
    at: Date.now(),
    by,
  };
  db.items.set(item.id, item);
  emit({ type: "created", item });
  return item;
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
  update(id, (r) => (r.status === "open" ? { ...r, status: "accepted", helper: { id: helper.id, name: helper.name }, acceptedAt: Date.now() } : "taken"));

export const complete = (id: string, helper: SessionUser) =>
  update(id, (r) => (r.status !== "accepted" || r.helper?.id !== helper.id ? "forbidden" : { ...r, status: "done", doneAt: Date.now() }));
