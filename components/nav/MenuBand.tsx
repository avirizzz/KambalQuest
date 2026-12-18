"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import clsx from "clsx";
import type { Tab } from "@/lib/nav";

type Props = {
  tab: Tab;
  index: number;
  active: boolean;
  badge: number;
  onPick: () => void;
};

/** One strip of the blanket. Hover, focus or press lifts it to a lighter dye and coarser weave. */
export function MenuBand({ tab, index, active, badge, onPick }: Props) {
  const Icon = tab.icon;
  return (
    <Link
      href={tab.href}
      onClick={onPick}
      aria-current={active ? "page" : undefined}
      style={
        { "--rest": tab.shade[0], "--lift": tab.shade[1] } as CSSProperties
      }
      className="weave hover:weave-wool group relative flex flex-1 items-center justify-between gap-4 bg-(--rest) px-[5vw] text-cream outline-none transition-colors duration-500 ease-snap hover:bg-(--lift) focus-visible:bg-(--lift) active:bg-(--lift) lg:flex-col lg:items-stretch lg:px-6 lg:py-8"
    >
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute inset-2 border border-dashed transition-colors duration-500 ease-snap",
          active
            ? "border-cream/70"
            : "border-cream/0 group-hover:border-cream/40 group-focus-visible:border-cream/40",
        )}
      />
      <span className="relative flex items-baseline gap-4 lg:order-2 lg:flex-col lg:gap-2">
        <span className="label text-cream/60">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-display text-5xl leading-none">{tab.label}</span>
      </span>
      <span className="relative flex items-center gap-3 lg:order-1 lg:justify-between">
        {badge > 0 && (
          <span className="label bg-flame px-1.5 text-night">{badge}</span>
        )}
        <Icon className="size-6" strokeWidth={1.6} />
      </span>
    </Link>
  );
}
