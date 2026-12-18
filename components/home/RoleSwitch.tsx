"use client";

import clsx from "clsx";
import { roles } from "@/lib/data";
import { useRole } from "./RoleProvider";

export function RoleSwitch() {
  const { role, setRole } = useRole();
  return (
    <section aria-label="Choose role">
      <div className="no-bar -mx-[5vw] flex gap-2 overflow-x-auto px-[5vw] pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
        {roles.map((r) => {
          const Icon = r.icon;
          const on = r.id === role.id;
          return (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              aria-pressed={on}
              className={clsx(
                "label flex shrink-0 items-center gap-2 border px-4 py-3 transition-colors duration-300 ease-snap",
                on ? "border-gold bg-gold text-night" : "border-fg/20 text-mute hover:border-gold hover:text-gold",
              )}
            >
              <Icon className="size-4" />
              {r.label}
            </button>
          );
        })}
      </div>
      <p className="mt-4 max-w-[34ch] text-mute">{role.blurb}</p>
    </section>
  );
}
