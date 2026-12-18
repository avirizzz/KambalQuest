import type { RoleId } from "@/lib/auth/roles";
import type { Who } from "@/lib/requests/types";

/** Where people can store items for an NGO. `takes` lists the catalog items it accepts. */
export type Drop = { place: string; lat: number; lng: number; takes: readonly string[] };
export type Ngo = { id: string; name: string; city: string; coordinator: string; drop: Drop };
export type StockRow = { id: string; item: string; gender: string; size: string; qty: number; at: number };
/** A coordinator post. With `slots` it is an activity volunteers can join. */
export type Alert = {
  id: string;
  title: string;
  body: string;
  city: string;
  /** Named area for the map pin. */
  area?: string;
  at: number;
  by: Who;
  ngoId?: string;
  slots?: number;
  joined: Who[];
};
export type Msg = { id: string; text: string; at: number; by: Who & { role: RoleId } };
