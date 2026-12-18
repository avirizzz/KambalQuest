"use client";

import { useHexes } from "@/lib/weather";
import { zoneNames } from "@/lib/data";

export function Zones({ count = 4 }: { count?: number }) {
  const top = [...useHexes()].sort((a, b) => b.need - a.need).slice(0, count);
  return (
    <ol>
      {top.map((h, i) => (
        <li key={h.id} className="flex items-center gap-4 border-t border-fg/15 py-3 first:border-t-0">
          <span className="label text-mute">0{i + 1}</span>
          <span className="flex-1 font-display text-2xl leading-none">{zoneNames[i % zoneNames.length]}</span>
          <span className="h-1 w-20 bg-fg/15">
            <span className="block h-full bg-flame" style={{ width: `${Math.round(h.heat * 100)}%` }} />
          </span>
          <span className="label w-8 text-right">{h.need.toFixed(0)}</span>
        </li>
      ))}
    </ol>
  );
}
