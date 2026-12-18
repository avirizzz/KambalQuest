"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import clsx from "clsx";
import { Plus } from "lucide-react";
import { Actions } from "@/components/home/Actions";
import { useLive } from "@/components/live/RequestsProvider";
import type { Tab } from "@/lib/nav";
import { useTabs } from "./useTabs";

const snap = [0.76, 0, 0.24, 1] as const;

/** Phone nav: gold hex slides to the active tab, centre hex opens the role's actions. */
export function Dock() {
  const tabs = useTabs(true);
  const path = usePathname();
  const [sheet, setSheet] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120);
  });

  const mid = Math.ceil(tabs.length / 2);
  const item = (t: Tab) => <DockTab key={t.id} tab={t} active={path === t.href} />;

  return (
    <>
      <AnimatePresence>
        {sheet && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button aria-label="Close" onClick={() => setSheet(false)} className="absolute inset-0 bg-night/90" />
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1, transition: { duration: 0.45, ease: snap } }}
              exit={{ y: 40, opacity: 0, transition: { duration: 0.3, ease: snap } }}
              className="absolute inset-x-4 bottom-32"
              onClick={() => setSheet(false)}
            >
              <p className="label mb-3 text-gold">Do something</p>
              <Actions />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.nav
        aria-label="Main"
        animate={{ y: hidden && !sheet ? "110%" : 0 }}
        transition={{ duration: 0.4, ease: snap }}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-fg/15 bg-night pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <div className="flex items-end justify-around px-2 pt-1.5">
          {tabs.slice(0, mid).map(item)}
          <button
            aria-label={sheet ? "Close actions" : "Actions"}
            aria-expanded={sheet}
            onClick={() => setSheet((s) => !s)}
            className="relative -mt-7 mb-1 grid size-16 shrink-0 place-items-center text-night"
          >
            <span className="hex absolute inset-0 bg-fg" />
            <span className="hex absolute inset-0.5 bg-gold transition-colors duration-300 ease-snap" />
            <Plus
              className={clsx("relative size-7 transition-transform duration-500 ease-snap", sheet && "rotate-45")}
              strokeWidth={2.2}
            />
          </button>
          {tabs.slice(mid).map(item)}
        </div>
      </motion.nav>
    </>
  );
}

function DockTab({ tab, active }: { tab: Tab; active: boolean }) {
  const { items } = useLive();
  const Icon = tab.icon;
  const count = tab.id === "quests" ? items.filter((r) => r.status === "open").length : 0;

  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      className={clsx("flex w-16 flex-col items-center gap-0.5 pb-1", active ? "text-gold" : "text-mute")}
    >
      <span className="relative grid size-11 place-items-center">
        {active && (
          <motion.span
            layoutId="dock-hex"
            transition={{ duration: 0.45, ease: snap }}
            className="hex absolute inset-0 bg-gold"
          />
        )}
        <Icon className={clsx("relative size-5", active && "text-night")} strokeWidth={active ? 2.2 : 1.7} />
        {count > 0 && (
          <span className="label absolute -right-0.5 top-0 min-w-4 bg-flame px-1 text-center text-[10px] leading-4 text-night">
            {count}
          </span>
        )}
      </span>
      <span className="label text-[10px]">{tab.label}</span>
    </Link>
  );
}
