"use client";

import { useState } from "react";
import clsx from "clsx";
import { kmBetween } from "@/lib/geo";
import type { Req } from "@/lib/requests/types";
import { useLive } from "@/components/live/RequestsProvider";
import { useNgos } from "@/components/ops/useNgos";

type Way = "reroute" | "ngo" | "cancel";

/** For a helper on a quest whose person is gone: pick another quest, give the items to an NGO, or cancel. */
export function NotThere({ r }: { r: Req }) {
  const { items, reroute, toNgo, cancel } = useLive();
  const ngos = useNgos();
  const [open, setOpen] = useState(false);
  const [way, setWay] = useState<Way>("reroute");
  const [error, setError] = useState("");

  const ways: [Way, string][] = [["reroute", "Another quest"], ...(r.kind === "need" ? [["ngo", "Give to NGO"] as [Way, string]] : []), ["cancel", "Cancel"]];
  const from = (p: { lat: number; lng: number }) => kmBetween(r, p);
  const others = items
    .filter((x) => x.status === "open" && x.kind !== "spot" && x.id !== r.id)
    .sort((a, b) => from(a) - from(b))
    .slice(0, 4);
  const drops = ngos.filter((n) => n.drop.takes.includes(r.item)).sort((a, b) => from(a.drop) - from(b.drop));

  const run = async (job: Promise<string | null>) => setError((await job) ?? "");

  return (
    <div className="mt-3 w-full">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="label text-mute underline underline-offset-4 hover:text-gold"
      >
        {r.kind === "need" ? "Not there anymore?" : "Cannot collect?"}
      </button>
      {open && (
        <div className="mt-3">
          <div className="flex w-fit gap-px bg-fg/15">
            {ways.map(([id, label]) => (
              <button
                key={id}
                onClick={() => setWay(id)}
                aria-pressed={way === id}
                className={clsx("label bg-night px-3 py-2 transition-colors duration-300 ease-snap", way === id ? "bg-fg! text-night" : "text-mute hover:text-fg")}
              >
                {label}
              </button>
            ))}
          </div>

          {way === "reroute" && (
            <ul className="mt-3">
              {others.map((o) => (
                <Pick key={o.id} title={o.title} line={`${o.area} · ${from(o).toFixed(1)} km away`} on={() => run(reroute(r.id, o.id))} />
              ))}
              {!others.length && <li className="label py-2 text-mute">No other open quest right now.</li>}
            </ul>
          )}
          {way === "ngo" && (
            <ul className="mt-3">
              {drops.map((n) => (
                <Pick key={n.id} title={n.name} line={`${n.drop.place} · ${from(n.drop).toFixed(1)} km away`} on={() => run(toNgo(r.id, n.id))} />
              ))}
              {!drops.length && <li className="label py-2 text-mute">No NGO takes {r.item}.</li>}
            </ul>
          )}
          {way === "cancel" && (
            <div className="mt-3">
              <p className="text-mute">The request goes back to the queue for another helper.</p>
              <button onClick={() => run(cancel(r.id))} className="cta mt-3 border-flame text-flame hover:bg-flame hover:text-night">
                Cancel quest
              </button>
            </div>
          )}
          {error && <p className="label mt-3 text-flame">{error}</p>}
        </div>
      )}
    </div>
  );
}

function Pick({ title, line, on }: { title: string; line: string; on: () => void }) {
  return (
    <li className="border-t border-fg/15 first:border-t-0">
      <button onClick={on} className="group flex w-full items-baseline justify-between gap-3 py-3 text-left">
        <span className="min-w-0">
          <span className="block truncate font-display text-xl leading-tight group-hover:text-gold">{title}</span>
          <span className="label block truncate text-mute">{line}</span>
        </span>
        <span className="label shrink-0 text-gold">Pick</span>
      </button>
    </li>
  );
}
