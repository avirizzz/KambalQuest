"use client";

import clsx from "clsx";
import { kinds, type Req } from "@/lib/requests/types";
import { ago, useNow } from "@/lib/useNow";
import { useLive } from "@/components/live/RequestsProvider";
import { useSession } from "@/components/session/SessionProvider";

const steps = ["open", "accepted", "done"] as const;
const two = ["open", "done"] as const;

/** Live tracker for requests the signed-in user sent. */
export function MyRequests() {
  const me = useSession();
  const { items } = useLive();
  const now = useNow();
  const mine = items.filter((r) => r.by.id === me.id);

  if (!mine.length) return <p className="label border-t border-fg/15 py-6 text-mute">Nothing sent yet.</p>;
  return (
    <ul className="flex flex-col gap-px bg-fg/15">
      {mine.map((r) => (
        <li key={r.id} className="bg-night py-4 first:pt-0">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-2xl leading-tight">{r.title}</p>
            <p className="label shrink-0 text-mute">{ago(r.at, now)}</p>
          </div>
          <p className="label mt-1 text-mute">{r.area}{r.behalf ? " · for a seeker" : ""}</p>
          <Track r={r} />
        </li>
      ))}
    </ul>
  );
}

function Track({ r }: { r: Req }) {
  const spot = r.kind === "spot";
  const at = (spot ? two : steps).indexOf(r.status as never);
  const last = r.drop ? `Handed to ${r.drop.name}` : spot && r.helper ? `Verified by ${r.helper.name}` : kinds[r.kind].done;
  const names = spot ? ["Reported", last] : ["Sent", r.helper ? `Accepted by ${r.helper.name}` : "Accepted", last];
  return (
    <ol className={clsx("mt-3 grid gap-1", spot ? "grid-cols-2" : "grid-cols-3")}>
      {names.map((n, i) => (
        <li key={n} className="min-w-0">
          <span className={clsx("block h-1 transition-colors duration-500 ease-snap", i <= at ? "bg-gold" : "bg-fg/15")} />
          <span className={clsx("label mt-1.5 block truncate text-[10px]", i === at ? "text-gold" : "text-mute")}>{n}</span>
        </li>
      ))}
    </ol>
  );
}
