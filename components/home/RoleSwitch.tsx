"use client";

import clsx from "clsx";
import { roles } from "@/lib/data";
import { useRole } from "./RoleProvider";

export function RoleSwitch() {
  const { role, setRole } = useRole();
  return (
    <section aria-label="Choose role">
      <div className="no-bar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
        {roles.map((r) => {
          const Icon = r.icon;
          const on = r.id === role.id;
          return (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              aria-pressed={on}
              className={clsx(
                "edge flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all",
                on ? ["pop", r.tone] : "bg-white/60 text-slate",
              )}
            >
              <Icon className="size-4" />
              {r.label}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-slate">{role.blurb}</p>
    </section>
  );
}
