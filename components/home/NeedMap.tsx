"use client";

import { motion } from "motion/react";
import clsx from "clsx";
import { useHexes } from "@/lib/weather";

export function NeedMap({ className }: { className?: string }) {
  const hexes = useHexes();
  const hot = new Set([...hexes].sort((a, b) => b.heat - a.heat).slice(0, 3).map((h) => h.id));
  return (
    <div className={clsx("glass relative overflow-hidden p-3", className)}>
      <svg viewBox="0 0 300 300" role="img" aria-label="Need heatmap of Delhi NCR" className="mx-auto h-full w-full">
        {hexes.map((h) => (
          <motion.path
            key={h.id}
            d={h.path}
            stroke="#1f2530"
            strokeOpacity={0.25}
            strokeWidth={0.8}
            animate={{ fill: `color-mix(in oklab, #c5d5e0, #e0673f ${Math.round(h.heat * 100)}%)` }}
            {...(hot.has(h.id) && {
              style: { transformBox: "fill-box", transformOrigin: "center" },
              whileInView: { scale: [1, 1.12, 1] },
              transition: { repeat: Infinity, duration: 2.4 },
            })}
          />
        ))}
      </svg>
      <div className="absolute inset-x-4 bottom-3 flex items-center gap-2 text-[10px] font-semibold text-slate">
        <span>Calm</span>
        <span className="h-1.5 flex-1 rounded-full bg-linear-to-r from-sky to-flame" />
        <span>Critical</span>
      </div>
    </div>
  );
}
