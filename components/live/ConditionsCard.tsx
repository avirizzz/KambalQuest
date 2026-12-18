"use client";

import clsx from "clsx";
import { useConditions } from "@/lib/weather";

export default function ConditionsCard({ className }: { className?: string }) {
  const { live, temp, wind, vis, aqi, chill } = useConditions();
  const stats = [
    ["Feels like", `${Math.round(chill)}°`],
    ["Wind", `${Math.round(wind)} km/h`],
    ["AQI", `${Math.round(aqi)}`],
    ["Visibility", vis >= 1000 ? `${(vis / 1000).toFixed(1)} km` : `${Math.round(vis)} m`],
  ];

  return (
    <div className={clsx("glass pop p-5", className)}>
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-slate">
        <span>Delhi · now</span>
        <span className="flex items-center gap-1.5">
          <span className={clsx("size-2 rounded-full", live ? "animate-pulse bg-moss" : "bg-amber")} />
          {live ? "live" : "sample"}
        </span>
      </div>
      <p className="mt-2 font-display text-6xl font-bold tracking-tight">{Math.round(temp)}°C</p>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white/60 px-3 py-2">
            <dt className="text-xs text-slate">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
