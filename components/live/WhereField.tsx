"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { LocateFixed } from "lucide-react";
import { areas, cities, inNcr, nearestArea, type City } from "@/lib/areas";

export type Pos = { lat: number; lng: number };
type Props = { area: string; pos: Pos | null; onArea: (name: string) => void; onPos: (p: Pos | null) => void; auto?: boolean };

const read = (ok: (p: Pos) => void, fail: () => void) =>
  navigator.geolocation
    ? navigator.geolocation.getCurrentPosition((p) => ok({ lat: p.coords.latitude, lng: p.coords.longitude }), fail, {
        enableHighAccuracy: true,
        timeout: 10_000,
      })
    : fail();

/** Pick a place by city, or take the device position. `auto` asks for the position on open. */
export function WhereField({ area, pos, onArea, onPos, auto }: Props) {
  const [city, setCity] = useState<City>(areas.find((a) => a.name === area)?.city ?? "Delhi");
  const [note, setNote] = useState("");

  const got = (p: Pos) => {
    if (!inNcr(p.lat, p.lng)) return setNote("You are outside Delhi NCR. Pick a place below.");
    onPos(p);
    onArea(nearestArea(p.lat, p.lng).name);
    setNote("");
  };
  const failed = () => setNote("Could not read your location. Pick a place below.");

  useEffect(() => {
    if (auto) read(got, failed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mt-5">
      <div className="flex items-center justify-between gap-3">
        <span className="label text-mute">Where</span>
        <button
          type="button"
          onClick={() => {
            setNote("Finding you…");
            read(got, failed);
          }}
          className="label flex items-center gap-1.5 border border-gold px-2.5 py-1.5 text-gold transition-colors duration-300 ease-snap hover:bg-gold hover:text-night"
        >
          <LocateFixed className="size-3.5" /> Use my location
        </button>
      </div>

      {pos && (
        <p className="label mt-3 border border-gold/50 p-3 text-gold">
          Located · {pos.lat.toFixed(4)}, {pos.lng.toFixed(4)} · near {area}
        </p>
      )}
      {note && <p className="label mt-3 text-mute">{note}</p>}

      <div className="mt-3 flex gap-px bg-fg/15">
        {cities.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCity(c)}
            aria-pressed={city === c}
            className={clsx("label flex-1 bg-night py-2.5 transition-colors duration-300 ease-snap", city === c ? "bg-fg! text-night" : "text-mute hover:text-fg")}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-px grid grid-cols-2 gap-px bg-fg/15 [&>:last-child:nth-child(odd)]:col-span-2">
        {areas
          .filter((a) => a.city === city)
          .map((a) => (
            <button
              key={a.name}
              type="button"
              onClick={() => {
                onArea(a.name);
                onPos(null);
              }}
              aria-pressed={!pos && area === a.name}
              className={clsx(
                "label bg-night p-3 text-left transition-colors duration-300 ease-snap",
                !pos && area === a.name ? "bg-gold! text-night" : "text-mute hover:text-gold",
              )}
            >
              {a.name}
            </button>
          ))}
      </div>
    </div>
  );
}
