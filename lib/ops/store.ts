import "server-only";
import type { SessionUser } from "@/lib/auth/users";
import { ngos } from "./ngos";
import type { Alert, Msg, StockRow } from "./types";

type Db = { stock: StockRow[]; alerts: Alert[]; messages: Msg[]; members: Map<string, string> };

const day = 86_400_000;

function seed(): Db {
  const row = (item: string, gender: string, size: string, qty: number, ago: number): StockRow => ({
    id: crypto.randomUUID(), item, gender, size, qty, at: Date.now() - ago * day,
  });
  const kabir = { id: "u-kabir", name: "Kabir Singh" };
  return {
    stock: [
      row("Blanket", "Any", "Free", 140, 1),
      row("Blanket", "Any", "Free", 60, 6),
      row("Jacket", "Men", "L", 24, 2),
      row("Jacket", "Men", "M", 18, 2),
      row("Jacket", "Women", "M", 15, 3),
      row("Jacket", "Kids", "S", 22, 4),
      row("Sweater", "Women", "L", 12, 5),
      row("Socks", "Any", "Free", 80, 1),
      row("Cap and gloves", "Any", "Free", 45, 3),
    ],
    alerts: [
      {
        id: "alert-1", title: "Blanket drive, Old Delhi Station", city: "Delhi", area: "Old Delhi Station", at: Date.now() - 3_600_000, by: kabir,
        body: "Meet at platform 1 gate at 9 pm. Bring a torch. We hand out 60 blankets.", slots: 6, joined: [],
      },
      {
        id: "alert-2", title: "Cold wave warning tonight", city: "Delhi", area: "Yamuna Pushta", at: Date.now() - 7_200_000, by: kabir,
        body: "Dense fog and 4 degrees expected after midnight. Extra rounds on the Yamuna side.", joined: [],
      },
    ],
    messages: [],
    members: new Map([["u-asha", "ngo-warm"]]),
  };
}

// Survives dev hot reloads. Replace with DynamoDB when the backend lands.
const g = globalThis as unknown as { __kqOps2?: Db };
const db = (g.__kqOps2 ??= seed());

/** The NGO a user belongs to. A coordinator belongs to the one they run. */
export const ngoOf = (userId: string) => ngos.find((n) => n.coordinator === userId)?.id ?? db.members.get(userId);
export const ngoName = (userId: string) => ngos.find((n) => n.id === ngoOf(userId))?.name;
export const membersOf = (ngoId: string) => [...db.members].filter(([, n]) => n === ngoId).map(([id]) => id);

export function setNgo(userId: string, ngoId: string | null) {
  if (!ngoId) return void db.members.delete(userId);
  if (!ngos.some((n) => n.id === ngoId)) return false;
  db.members.set(userId, ngoId);
}

export const stockList = () => db.stock;
export function stockAdd(r: Omit<StockRow, "id" | "at"> & { at?: number }) {
  const row = { ...r, id: crypto.randomUUID(), at: r.at ?? Date.now() };
  db.stock.push(row);
  return row;
}

export const alertsFor = (user: SessionUser) =>
  db.alerts.filter((a) => !a.ngoId || a.ngoId === ngoOf(user.id)).sort((a, b) => b.at - a.at);

export function alertAdd(a: Omit<Alert, "id" | "at" | "joined">) {
  const alert = { ...a, id: crypto.randomUUID(), at: Date.now(), joined: [] };
  db.alerts.push(alert);
  return alert;
}

export function alertJoin(id: string, user: SessionUser, join: boolean): Alert | "missing" | "full" | "hidden" {
  const a = db.alerts.find((x) => x.id === id);
  if (!a) return "missing";
  if (a.ngoId && a.ngoId !== ngoOf(user.id)) return "hidden";
  const has = a.joined.some((w) => w.id === user.id);
  if (join && !has) {
    if (a.slots === undefined || a.joined.length >= a.slots) return "full";
    a.joined.push({ id: user.id, name: user.name });
  }
  if (!join) a.joined = a.joined.filter((w) => w.id !== user.id);
  return a;
}

export const msgList = () => [...db.messages].sort((a, b) => b.at - a.at);
export function msgAdd(text: string, by: SessionUser) {
  const m: Msg = { id: crypto.randomUUID(), text, at: Date.now(), by };
  db.messages.push(m);
  return m;
}
