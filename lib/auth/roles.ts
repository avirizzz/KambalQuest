export const roleIds = ["spotter", "volunteer", "donor", "coordinator", "seeker"] as const;
export type RoleId = (typeof roleIds)[number];

export type Perm =
  | "map:view"
  | "quest:view"
  | "request:create"
  | "request:viewAll"
  | "request:accept"
  | "request:complete"
  | "spot:report"
  | "spot:verify"
  | "donation:create"
  | "stock:manage"
  | "alert:send";

const grants: Record<RoleId, readonly Perm[]> = {
  seeker: ["request:create"],
  spotter: ["map:view", "spot:report", "spot:verify"],
  volunteer: ["map:view", "quest:view", "request:viewAll", "request:accept", "request:complete"],
  donor: ["map:view", "donation:create"],
  coordinator: ["map:view", "quest:view", "request:viewAll", "spot:verify", "stock:manage", "alert:send"],
};

export const isRole = (v: unknown): v is RoleId => roleIds.includes(v as RoleId);
export const can = (role: RoleId, perm: Perm) => grants[role].includes(perm);
export const permsOf = (role: RoleId) => grants[role];
