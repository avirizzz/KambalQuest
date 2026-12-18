"use client";

import { Check } from "lucide-react";
import clsx from "clsx";
import { etaMin, kmFromHub } from "@/lib/geo";
import { kinds, type Req } from "@/lib/requests/types";
import { ago, useNow } from "@/lib/useNow";
import { useLive } from "@/components/live/RequestsProvider";
import { useCan, useSession } from "@/components/session/SessionProvider";

/** Open requests nearest first. Ones still in the accept popup show up here once it closes. */
export function Feed() {
  const me = useSession();
  const { items, incoming } = useLive();
  const canAccept = useCan("request:accept");
  const now = useNow();
  const queued = new Set(incoming.map((r) => r.id));
  const mine = items.filter((r) => r.status === "accepted" && r.helper?.id === me.id);
  const near = items
    .filter((r) => r.status === "open" && !queued.has(r.id))
    .sort((a, b) => kmFromHub(a.lat, a.lng) - kmFromHub(b.lat, b.lng));

  return (
    <div className="flex flex-col gap-6">
      {mine.length > 0 && (
        <div>
          <p className="label mb-2 text-gold">Your quest</p>
          <ul className="border border-gold">
            {mine.map((r) => (
              <Row key={r.id} r={r} now={now} mine />
            ))}
          </ul>
        </div>
      )}
      <ul>
        {near.map((r) => (
          <Row key={r.id} r={r} now={now} accept={canAccept} />
        ))}
        {near.length === 0 && <li className="label border-t border-fg/15 py-6 text-mute">Nothing open. All warm for now.</li>}
      </ul>
    </div>
  );
}

function Row({ r, now, accept, mine }: { r: Req; now: number; accept?: boolean; mine?: boolean }) {
  const { accept: take, complete } = useLive();
  const km = kmFromHub(r.lat, r.lng);
  const act = () => (mine ? complete(r.id) : take(r.id));

  return (
    <li className={clsx("flex items-center gap-4 py-4", mine ? "px-4" : "border-t border-fg/15 first:border-t-0")}>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-2xl leading-tight">{r.title}</p>
        <p className="label truncate text-mute">
          {r.area}{r.gender ? ` · ${r.gender} ${r.size}` : ""} · {km.toFixed(1)} km · {etaMin(km)} min · {ago(r.at, now)}
        </p>
      </div>
      {(accept || mine) && (
        <button
          onClick={act}
          className="label flex items-center gap-1.5 border border-gold px-3 py-2 text-gold transition-colors duration-300 ease-snap hover:bg-gold hover:text-night"
        >
          {mine ? (
            <>
              <Check className="size-3.5" /> {kinds[r.kind].done}
            </>
          ) : (
            kinds[r.kind].verb
          )}
        </button>
      )}
    </li>
  );
}
