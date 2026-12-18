"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useLive } from "@/components/live/RequestsProvider";
import { MenuBand } from "./MenuBand";
import { MenuFooter } from "./MenuFooter";
import { useTabs } from "./useTabs";

const snap = [0.76, 0, 0.24, 1] as const;

const Mark = () => (
  <>
    <span className="size-2.5 bg-gold" />
    Kambal
  </>
);
const markClass =
  "flex items-center gap-2.5 font-display text-3xl leading-none tracking-tight";
const row =
  "mx-auto flex max-w-6xl items-center justify-between px-[5vw] py-5 lg:px-8 lg:py-8";

/** The "Kambal" wordmark. Tap it and a blanket of tabs drops over the screen. */
export function Menu() {
  const [open, setOpen] = useState(false);
  const tabs = useTabs();
  const path = usePathname();
  const { items } = useLive();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const quests = items.filter((r) => r.status === "open").length;

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    panel.current
      ?.querySelector<HTMLElement>("a[aria-current], a")
      ?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={markClass}
      >
        <Mark />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal
            aria-label="Menu"
            initial={{ y: "-100%" }}
            animate={{ y: 0, transition: { duration: 0.6, ease: snap } }}
            exit={{ y: "-100%", transition: { duration: 0.5, ease: snap } }}
            className="fixed inset-0 z-40 flex flex-col bg-night"
          >
            <div className="shrink-0">
              <div className={row}>
                <button
                  onClick={close}
                  aria-label="Close menu"
                  className={markClass}
                >
                  <Mark />
                </button>
                <Link
                  href="/"
                  className="label text-mute transition-colors duration-300 ease-snap hover:text-gold"
                >
                  Site
                </Link>
              </div>
            </div>
            <nav
              aria-label="Main"
              className="flex min-h-0 flex-1 flex-col lg:flex-row"
            >
              {tabs.map((t, i) => (
                <MenuBand
                  key={t.id}
                  tab={t}
                  index={i}
                  active={path === t.href}
                  badge={t.id === "quests" ? quests : 0}
                  onPick={() => setOpen(false)}
                />
              ))}
            </nav>
            <MenuFooter onDone={() => setOpen(false)} />
            <div aria-hidden className="fringe shrink-0" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
