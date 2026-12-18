import type { Perm } from "./roles";

/** Permission needed per app route. Routes not listed only need a session. */
export const routePerms: Record<string, Perm> = {
  "/map": "map:view",
  "/quests": "quest:view",
  "/alerts": "alert:view",
  "/tonight": "tonight:view",
  "/stock": "stock:manage",
};

