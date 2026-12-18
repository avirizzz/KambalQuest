import type { RoleId } from "@/lib/auth/roles";
import type { Who } from "@/lib/requests/types";

export type Ngo = { id: string; name: string; city: string; coordinator: string };
export type StockRow = { id: string; item: string; gender: string; size: string; qty: number; at: number };
/** A coordinator post. With `slots` it is an activity volunteers can join. */
export type Alert = {
  id: string;
  title: string;
  body: string;
  city: string;
  at: number;
  by: Who;
  ngoId?: string;
  slots?: number;
  joined: Who[];
};
export type Msg = { id: string; text: string; at: number; by: Who & { role: RoleId } };
