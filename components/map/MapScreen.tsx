"use client";

import { useState } from "react";
import { LiveMap } from "@/components/live/LiveMap";
import { useLive } from "@/components/live/RequestsProvider";
import { useCan } from "@/components/session/SessionProvider";
import { etaMin, kmFromHub } from "@/lib/geo";
import { kinds } from "@/lib/requests/types";

export function MapScreen() {
  const { items, accept } = useLive();
  const canAccept = useCan("request:accept");
  const [picked, setPicked] = useState<string | null>(null);
  const r = items.find((x) => x.id === picked);
  const km = r ? kmFromHub(r.lat, r.lng) : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_22rem] lg:gap-8">
      <LiveMap interactive selected={picked} onPick={setPicked} className="h-[62dvh] lg:h-[calc(100dvh-13rem)]" />
      <aside className="border border-fg/15 p-5">
        {r ? (
          <>
            <p className="label text-gold">{kinds[r.kind].label} · {r.status}</p>
            <h2 className="mt-2 text-5xl leading-none">{r.title}</h2>
            <p className="label mt-3 text-mute">
              {r.area} · {km.toFixed(1)} km · {etaMin(km)} min · from {r.by.name}
            </p>
            {r.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={r.photo} alt="Spot" className="mt-3 h-28 border border-fg/20" />
            )}
            {r.note && <p className="mt-3 text-mute">{r.note}</p>}
            {r.status === "open" && canAccept && (
              <button
                onClick={() => accept(r.id)}
                className="cta mt-5 w-full justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg"
              >
                {kinds[r.kind].verb}
              </button>
            )}
            {r.helper && <p className="label mt-4 text-mute">Taken by {r.helper.name}</p>}
          </>
        ) : (
          <p className="label text-mute">Tap a pin. Gold pins are waiting for a helper.</p>
        )}
      </aside>
    </div>
  );
}
