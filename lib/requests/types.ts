import type { RoleId } from "@/lib/auth/roles";

export type Kind = "blanket" | "spot" | "pickup";
export type Status = "open" | "accepted" | "done";
export type Who = { id: string; name: string };

export type Req = {
  id: string;
  kind: Kind;
  title: string;
  area: string;
  lat: number;
  lng: number;
  note?: string;
  status: Status;
  at: number;
  by: Who & { role: RoleId };
  helper?: Who;
  acceptedAt?: number;
  doneAt?: number;
};

export type LiveEvent = { type: "snapshot"; items: Req[] } | { type: "created" | "updated"; item: Req };

export const kinds: Record<Kind, { label: string; title: string; verb: string }> = {
  blanket: { label: "Blanket needed", title: "Deliver a blanket", verb: "Deliver" },
  spot: { label: "New sleeping spot", title: "Verify a sleeping spot", verb: "Verify" },
  pickup: { label: "Pickup", title: "Collect a donation", verb: "Collect" },
};
