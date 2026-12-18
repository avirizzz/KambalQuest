"use client";

import { useMemo } from "react";
import { can } from "@/lib/auth/roles";
import { tabs } from "@/lib/nav";
import { useSession } from "@/components/session/SessionProvider";

/** Tabs the signed-in role may open, in menu order. */
export function useTabs() {
  const { role } = useSession();
  return useMemo(() => tabs.filter((t) => !t.perm || can(role, t.perm)), [role]);
}
