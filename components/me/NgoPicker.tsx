"use client";

import clsx from "clsx";
import useSWR from "swr";
import { call, getJson } from "@/lib/call";
import type { Ngo } from "@/lib/ops/types";
import { useCan } from "@/components/session/SessionProvider";

type Data = { ngos: Ngo[]; mine: string | null; members?: { id: string; name: string }[] };

/** Volunteers join an NGO or work alone. Coordinators see the NGO they run. */
export function NgoPicker() {
  const joins = useCan("ngo:join");
  const { data, mutate } = useSWR<Data>("/api/ngo", getJson, { refreshInterval: 5000 });
  if (!data) return <p className="label text-mute">Loading…</p>;

  if (!joins) {
    const own = data.ngos.find((n) => n.id === data.mine);
    return (
      <div>
        <p className="font-display text-3xl">{own?.name ?? "No NGO yet"}</p>
        {data.members && (
          <ul className="mt-3 flex flex-wrap gap-px bg-fg/15">
            {data.members.map((m) => (
              <li key={m.id} className="label bg-night px-3 py-2">{m.name}</li>
            ))}
            {!data.members.length && <li className="label bg-night px-3 py-2 text-mute">No volunteers have joined yet</li>}
          </ul>
        )}
      </div>
    );
  }

  const pick = async (ngoId: string | null) => {
    await call("/api/ngo", "POST", { ngoId });
    mutate();
  };
  const options = [{ id: null, name: "Work independently", city: "No NGO" }, ...data.ngos];

  return (
    <ul className="flex flex-col gap-px bg-fg/15">
      {options.map((n) => {
        const on = data.mine === n.id;
        return (
          <li key={n.id ?? "solo"}>
            <button
              onClick={() => pick(n.id)}
              aria-pressed={on}
              className={clsx(
                "flex w-full items-center justify-between gap-3 bg-night p-4 text-left transition-colors duration-300 ease-snap",
                on ? "bg-gold! text-night" : "hover:text-gold",
              )}
            >
              <span className="font-display text-2xl leading-none">{n.name}</span>
              <span className="label">{on ? "Joined" : n.city}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
