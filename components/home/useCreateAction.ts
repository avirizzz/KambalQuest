"use client";

import { can } from "@/lib/auth/roles";
import { roles } from "@/lib/data";
import { useLive } from "@/components/live/RequestsProvider";
import { useSession } from "@/components/session/SessionProvider";

/** The quest this user accepted and has not finished. */
export function useActiveQuest() {
  const { id } = useSession();
  return useLive().items.find((r) => r.status === "accepted" && r.helper?.id === id);
}

/** Role actions the signed-in user may use right now. */
export function useActions() {
  const { role } = useSession();
  const quest = useActiveQuest();
  return roles.find((r) => r.id === role)!.actions.filter((a) => can(role, a.perm) && (!a.needsQuest || quest));
}

/** The role's main "create a request" action, if it has one. */
export const useCreateAction = () => useActions().find((a) => a.open);
