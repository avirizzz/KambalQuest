"use client";

import { can } from "@/lib/auth/roles";
import { roles } from "@/lib/data";
import { useSession } from "@/components/session/SessionProvider";

/** Role actions the signed-in user may use. */
export function useActions() {
  const { role } = useSession();
  return roles.find((r) => r.id === role)!.actions.filter((a) => can(role, a.perm));
}

/** The role's main "create a request" action, if it has one. */
export const useCreateAction = () => useActions().find((a) => a.kind);
