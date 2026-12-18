"use client";

import { useHexes } from "@/lib/weather";
import { zoneNames } from "@/lib/data";

export function Zones({ count = 4 }: { count?: number }) {
  const top = [...useHexes()].sort((a, b) => b.need - a.need).slice(0, count);
  return (
    <ol className="flex flex-col gap-2">
      {top.map((h, i) => (
        <li key={h.id} className="flex items-center gap-3 text-sm">
          <span className="font-mono text-xs text-slate">0{i + 1}</span>
          <span className="flex-1 font-semibold">{zoneNames[i % zoneNames.length]}</span>
          <span className="h-2 w-20 overflow-hidden rounded-full bg-ink/10">
            <span className="block h-full rounded-full bg-flame" style={{ width: `${Math.round(h.heat * 100)}%` }} />
          </span>
          <span className="w-10 text-right font-mono text-xs">{h.need.toFixed(0)}</span>
        </li>
      ))}
    </ol>
  );
}
