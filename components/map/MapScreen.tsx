"use client";

import { useState } from "react";
import { LiveMap } from "@/components/live/LiveMap";
import { useLive } from "@/components/live/RequestsProvider";
import { useAlerts } from "@/components/ops/useAlerts";
import { useNgos } from "@/components/ops/useNgos";
import { Select } from "@/components/ui/Field";
import { itemNames } from "@/lib/catalog";
import { kmFromHub } from "@/lib/geo";
import { Legend } from "./Legend";
import { AlertPanel, DropPanel, RequestPanel } from "./Panels";

const ALL = "Everything";

export function MapScreen() {
  const { items } = useLive();
  const { alerts } = useAlerts();
  const ngos = useNgos();
  const [picked, setPicked] = useState<string | null>(null);
  const [holding, setHolding] = useState(ALL);
  const item = holding === ALL ? undefined : holding;

  const [kind, key] = (picked ?? "").split(":");
  const req = picked ? items.find((x) => x.id === picked) : undefined;
  const drop = kind === "drop" ? ngos.find((n) => n.id === key) : undefined;
  const alert = kind === "alert" ? alerts?.find((a) => a.id === key) : undefined;

  const near = item ? ngos.filter((n) => n.drop.takes.includes(item)).sort((a, b) => kmFromHub(a.drop.lat, a.drop.lng) - kmFromHub(b.drop.lat, b.drop.lng)) : [];
  const waiting = item ? items.filter((r) => r.kind === "need" && r.item === item && r.status !== "done").length : 0;

  return (
    <div className="flex flex-col gap-4">
      <Select label="What do you have to give?" value={holding} options={[ALL, ...itemNames]} onChange={setHolding} className="max-w-xs" />
      <div className="grid gap-4 lg:grid-cols-[1fr_22rem] lg:gap-8">
        <LiveMap interactive item={item} selected={picked} onPick={setPicked} className="h-[62dvh] lg:h-[calc(100dvh-17rem)]" />
        <aside className="flex flex-col gap-6 border border-fg/15 p-5">
          {req ? (
            <RequestPanel r={req} />
          ) : drop ? (
            <DropPanel n={drop} />
          ) : alert ? (
            <AlertPanel a={alert} />
          ) : item ? (
            <div>
              <p className="label text-gold">{item}</p>
              <p className="mt-2 text-mute">{waiting} {waiting === 1 ? "person needs" : "people need"} it. Or leave it at a drop-off.</p>
              <ul className="mt-3">
                {near.map((n) => (
                  <li key={n.id} className="border-t border-fg/15 first:border-t-0">
                    <button onClick={() => setPicked(`drop:${n.id}`)} className="group w-full py-3 text-left">
                      <span className="block font-display text-2xl leading-tight group-hover:text-gold">{n.name}</span>
                      <span className="label block text-mute">{n.drop.place}</span>
                    </button>
                  </li>
                ))}
                {!near.length && <li className="label py-3 text-mute">No NGO takes {item}.</li>}
              </ul>
            </div>
          ) : (
            <p className="label text-mute">Tap a symbol. Pick what you carry to see who needs it and where to leave it.</p>
          )}
          <div className="mt-auto border-t border-fg/15 pt-4">
            <Legend />
          </div>
        </aside>
      </div>
    </div>
  );
}
