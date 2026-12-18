"use client";

import { useRole } from "./RoleProvider";

export function RoleBadge() {
  const { role } = useRole();
  const Icon = role.icon;
  return (
    <div className="mt-auto flex items-center gap-3 border border-fg/15 p-3">
      <Icon className="size-5 text-gold" />
      <div className="leading-tight">
        <p className="label text-mute">Playing as</p>
        <p className="font-display text-2xl">{role.label}</p>
      </div>
    </div>
  );
}
