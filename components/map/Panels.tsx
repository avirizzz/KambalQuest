"use client";

import Link from "next/link";
import { Navigation } from "lucide-react";
import { areas } from "@/lib/areas";
import { etaMin, kmFromHub } from "@/lib/geo";
import type { Alert, Ngo } from "@/lib/ops/types";
import { kinds, stateOf, type Req } from "@/lib/requests/types";
import { useLive } from "@/components/live/RequestsProvider";
import { useCan, useSession } from "@/components/session/SessionProvider";
import { NotThere } from "@/components/quest/NotThere";

const maps = (lat: number, lng: number) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
const go = "cta mt-5 w-full justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg";

export function RequestPanel({ r }: { r: Req }) {
  const me = useSession();
  const { accept, verify } = useLive();
  const canAccept = useCan("request:accept");
  const canVerify = useCan("spot:verify");
  const km = kmFromHub(r.lat, r.lng);
  const spot = r.kind === "spot";
  const mine = r.status === "accepted" && r.helper?.id === me.id;

  return (
    <>
      <p className="label text-gold">{kinds[r.kind].label} · {stateOf(r)}</p>
      <h2 className="mt-2 text-5xl leading-none">{r.title}</h2>
      <p className="label mt-3 text-mute">
        {r.area} · {km.toFixed(1)} km · {etaMin(km)} min · from {r.by.name}
      </p>
      {r.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={r.photo} alt="Spot" className="mt-3 h-28 border border-fg/20" />
      )}
      {r.note && <p className="mt-3 text-mute">{r.note}</p>}
      {r.status === "open" && (spot ? canVerify && r.by.id !== me.id : canAccept) && (
        <button onClick={() => (spot ? verify(r.id) : accept(r.id))} className={go}>
          {kinds[r.kind].verb}
        </button>
      )}
      {r.helper && (
        <p className="label mt-4 text-mute">
          {spot ? "Verified by" : r.drop ? `Handed to ${r.drop.name} by` : "Taken by"} {r.helper.name}
        </p>
      )}
      {mine && <NotThere r={r} />}
    </>
  );
}

export function DropPanel({ n }: { n: Ngo }) {
  return (
    <>
      <p className="label text-gold">NGO drop-off · {n.city}</p>
      <h2 className="mt-2 text-5xl leading-none">{n.name}</h2>
      <p className="label mt-3 text-mute">{n.drop.place}</p>
      <p className="label mt-4 text-fg">Takes</p>
      <p className="mt-1 text-mute">{n.drop.takes.join(", ")}</p>
      <a href={maps(n.drop.lat, n.drop.lng)} target="_blank" rel="noopener" className={go}>
        <Navigation className="size-4" /> Navigate
      </a>
    </>
  );
}

export function AlertPanel({ a }: { a: Alert }) {
  const area = areas.find((x) => x.name === a.area);
  return (
    <>
      <p className="label text-gold">{a.slots === undefined ? "Alert" : "Drive"} · {a.area ?? a.city}</p>
      <h2 className="mt-2 text-5xl leading-none">{a.title}</h2>
      {a.body && <p className="mt-3 text-mute">{a.body}</p>}
      {a.slots !== undefined && <p className="label mt-3 text-fg">{a.joined.length} / {a.slots} volunteers</p>}
      <Link href="/alerts" className={go}>Open alerts</Link>
      {area && <a href={maps(area.lat, area.lng)} target="_blank" rel="noopener" className="label mt-3 block text-mute underline underline-offset-4 hover:text-gold">Navigate there</a>}
    </>
  );
}
