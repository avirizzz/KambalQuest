"use client";

import { roles } from "@/lib/data";
import { useSession } from "@/components/session/SessionProvider";

export function RoleBadge() {
  const me = useSession();
  const role = roles.find((r) => r.id === me.role)!;
  const Icon = role.icon;
  return (
    <div className="mt-auto flex flex-col gap-3 border border-fg/15 p-3">
      <div className="flex items-center gap-3">
        <Icon className="size-5 text-gold" />
        <div className="min-w-0 leading-tight">
          <p className="label truncate text-mute">{me.name}</p>
          <p className="font-display text-2xl">{role.label}</p>
        </div>
      </div>
      <form action="/api/auth/signout" method="post">
        <button className="label w-full border border-fg/15 py-2 text-mute transition-colors duration-300 ease-snap hover:border-gold hover:text-gold">
          Sign out
        </button>
      </form>
    </div>
  );
}
