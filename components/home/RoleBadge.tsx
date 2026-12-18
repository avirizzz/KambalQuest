"use client";

import clsx from "clsx";
import { useRole } from "./RoleProvider";

export function RoleBadge() {
  const { role } = useRole();
  const Icon = role.icon;
  return (
    <div className="mt-auto flex items-center gap-3 rounded-xl bg-white/60 p-3">
      <span className={clsx("edge grid size-10 place-items-center rounded-lg", role.tone)}>
        <Icon className="size-5" />
      </span>
      <div className="leading-tight">
        <p className="text-xs text-slate">Playing as</p>
        <p className="font-display font-bold">{role.label}</p>
      </div>
    </div>
  );
}
