"use client";

import { can } from "@/lib/auth/roles";
import { tabs } from "@/lib/nav";
import { useSession } from "@/components/session/SessionProvider";

/** Tabs the signed-in role may open. `liveOnly` is the phone dock set. */
export function useTabs(liveOnly = false) {
  const { role } = useSession();
  return tabs.filter((t) => (!t.perm || can(role, t.perm)) && (!liveOnly || (t.live && t.dock !== false)));
}
