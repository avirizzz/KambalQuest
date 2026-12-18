"use client";

import { motion, type MotionValue } from "motion/react";
import type { Tab } from "@/lib/nav";

export type Cover = { tab: Tab; dir: 1 | -1 };

/** The next blanket, dragged over the page. `dir` -1 enters from the right, 1 from the left. */
export function SwipeCover({
  cover,
  x,
}: {
  cover: Cover;
  x: MotionValue<number>;
}) {
  const { tab, dir } = cover;
  const Icon = tab.icon;
  return (
    <motion.div
      aria-hidden
      style={{ x, backgroundColor: tab.shade[0] }}
      className="weave-wool pointer-events-none fixed inset-0 z-[70] grid place-items-center text-cream"
    >
      <div
        className={`fringe-v absolute inset-y-0 ${dir < 0 ? "right-full -scale-x-100" : "left-full"}`}
      />
      <div className="flex flex-col items-center gap-4">
        <Icon className="size-10" strokeWidth={1.4} />
        <p className="font-display text-7xl leading-none">{tab.label}</p>
      </div>
    </motion.div>
  );
}
