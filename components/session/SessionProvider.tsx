"use client";

import { createContext, useContext, type ReactNode } from "react";
import { can, type Perm } from "@/lib/auth/roles";
import type { SessionUser } from "@/lib/auth/users";

const Ctx = createContext<SessionUser | null>(null);

export function SessionProvider({ user, children }: { user: SessionUser; children: ReactNode }) {
  return <Ctx value={user}>{children}</Ctx>;
}

export function useSession() {
  const user = useContext(Ctx);
  if (!user) throw new Error("useSession needs SessionProvider");
  return user;
}

export const useCan = (perm: Perm) => can(useSession().role, perm);

/** UI gate only. The server re-checks every permission. */
export function Can({ perm, children }: { perm: Perm; children: ReactNode }) {
  return useCan(perm) ? children : null;
}
