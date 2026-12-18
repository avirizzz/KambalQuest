export const roleIds = ["seeker", "volunteer", "coordinator"] as const;
export type RoleId = (typeof roleIds)[number];

export type Perm =
  | "map:view"
  | "quest:view"
  | "request:create"
  | "request:behalf"
  | "request:viewAll"
  | "request:accept"
  | "request:complete"
  | "spot:report"
  | "spot:verify"
  | "donation:create"
  | "activity:join"
  | "ngo:join"
  | "message:send"
  | "message:read"
  | "alert:view"
  | "alert:send"
  | "stock:manage"
  | "tonight:view";

const grants: Record<RoleId, readonly Perm[]> = {
  seeker: ["request:create", "message:send"],
  volunteer: [
    "map:view", "quest:view", "request:viewAll", "request:accept", "request:complete", "request:behalf",
    "spot:report", "spot:verify", "donation:create", "activity:join", "ngo:join", "alert:view",
  ],
  coordinator: [
    "map:view", "quest:view", "request:viewAll", "request:behalf", "spot:verify",
    "alert:view", "alert:send", "message:read", "stock:manage", "tonight:view",
  ],
};

export const isRole = (v: unknown): v is RoleId => roleIds.includes(v as RoleId);
export const can = (role: RoleId, perm: Perm) => grants[role].includes(perm);
export const permsOf = (role: RoleId) => grants[role];
