import type { RoleId } from "@/lib/auth/roles";

export type Kind = "need" | "spot" | "donation";
export type Status = "open" | "accepted" | "done";
export type Who = { id: string; name: string };

export type Req = {
  id: string;
  kind: Kind;
  title: string;
  item: string;
  qty: number;
  gender?: string;
  size?: string;
  area: string;
  lat: number;
  lng: number;
  note?: string;
  photo?: string;
  /** Raised for a seeker by a volunteer or coordinator. */
  behalf?: boolean;
  status: Status;
  at: number;
  by: Who & { role: RoleId };
  /** Who took it. For a spot, who verified it. */
  helper?: Who & { ngo?: string };
  /** Set when the helper handed a need's items to an NGO drop-off instead of the seeker. */
  drop?: { id: string; name: string };
  acceptedAt?: number;
  doneAt?: number;
};

/** What a client sends to open a request. */
export type NewReq = {
  kind: Kind;
  item?: string;
  qty?: number;
  gender?: string;
  size?: string;
  area?: string;
  lat?: number;
  lng?: number;
  note?: string;
  photo?: string;
  behalf?: boolean;
};

/** What the composer sheet opens with. `message` is the seeker's note to the coordinators. */
export type Draft = { kind: Kind | "message"; behalf?: boolean };

export type LiveEvent = { type: "snapshot"; items: Req[] } | { type: "created" | "updated"; item: Req };

/** One word for where a request stands. A spot is unverified until someone passing by checks it. */
export const stateOf = (r: Req) => (r.kind === "spot" ? (r.status === "done" ? "verified" : "unverified") : r.status);

export const kinds: Record<Kind, { label: string; verb: string; done: string }> = {
  need: { label: "Need", verb: "Deliver", done: "Delivered" },
  spot: { label: "Sleeping spot", verb: "Verify", done: "Verified" },
  donation: { label: "Donation", verb: "Collect", done: "Collected" },
};
