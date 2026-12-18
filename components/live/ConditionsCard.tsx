"use client";

import clsx from "clsx";
import { useConditions } from "@/lib/weather";

export default function ConditionsCard({ className }: { className?: string }) {
  const { live, temp, wind, vis, aqi, feels } = useConditions();
  const stats = [
    ["Feels like", `${Math.round(feels)}°`],
    ["Wind", `${Math.round(wind)} km/h`],
    ["AQI", `${Math.round(aqi)}`],
    ["Visibility", vis >= 1000 ? `${(vis / 1000).toFixed(1)} km` : `${Math.round(vis)} m`],
  ];

  return (
    <div className={clsx("border border-fg/15 p-5", className)}>
      <div className="label flex items-center justify-between text-mute">
        <span>Delhi NCR · now</span>
        <span className="flex items-center gap-2">
          <i className={clsx("size-1.5 rounded-full bg-gold", live && "animate-pulse")} />
          {live ? "live" : "sample"}
        </span>
      </div>
      <p className="mt-2 font-display text-8xl leading-none tracking-tight">{Math.round(temp)}°C</p>
      <dl className="mt-5 grid grid-cols-2 gap-px bg-fg/15">
        {stats.map(([label, value]) => (
          <div key={label} className="bg-night px-3 py-2.5">
            <dt className="label text-mute">{label}</dt>
            <dd className="font-display text-2xl leading-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
