"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { roles, type Role, type RoleId } from "@/lib/data";

type Ctx = { role: Role; setRole: (id: RoleId) => void };

const RoleContext = createContext<Ctx | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<RoleId>("volunteer");
  const role = roles.find((r) => r.id === id) ?? roles[0];
  return <RoleContext value={{ role, setRole: setId }}>{children}</RoleContext>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole needs RoleProvider");
  return ctx;
}
