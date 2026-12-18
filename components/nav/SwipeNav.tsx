"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { animate, useMotionValue } from "motion/react";
import type { Tab } from "@/lib/nav";
import { SwipeCover, type Cover } from "./SwipeCover";
import { useTabs } from "./useTabs";

const ease = [0.76, 0, 0.24, 1] as const;
const skip = "input,textarea,select,[role=dialog],[data-no-swipe]";

/** True inside forms, dialogs, the map or anything that scrolls sideways. */
function blocked(el: Element | null) {
  if (el?.closest(skip)) return true;
  for (
    let n = el as HTMLElement | null;
    n && n !== document.body;
    n = n.parentElement
  ) {
    if (
      n.scrollWidth > n.clientWidth + 2 &&
      /auto|scroll/.test(getComputedStyle(n).overflowX)
    )
      return true;
  }
  return false;
}

/**
 * Swipe left or right, or press an arrow key, to pull the next or previous tab over the page
 * like another blanket. Release past a third of the screen (or flick) to go; otherwise it slides back.
 */
export function SwipeNav() {
  const tabs = useTabs();
  const path = usePathname();
  const router = useRouter();
  const x = useMotionValue(0);
  const [cover, setCover] = useState<Cover | null>(null);
  const live = useRef<Cover | null>(null);
  const goal = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const near = useCallback(
    (dir: 1 | -1): Tab | undefined => {
      const i = tabs.findIndex((t) => t.href === path);
      return i < 0 ? undefined : tabs[i - dir];
    },
    [tabs, path],
  );

  const show = (c: Cover) => {
    live.current = c;
    setCover(c);
  };
  const hide = useCallback(() => {
    clearTimeout(timer.current);
    live.current = goal.current = null;
    setCover(null);
  }, []);
  const leave = useCallback(() => {
    const c = live.current;
    if (!c) return;
    clearTimeout(timer.current);
    goal.current = null;
    animate(x, c.dir * innerWidth, { duration: 0.45, ease }).then(hide);
  }, [x, hide]);
  const cancel = useCallback(
    (c: Cover) =>
      animate(x, -c.dir * innerWidth, { duration: 0.35, ease }).then(hide),
    [x, hide],
  );
  const commit = useCallback(
    async (c: Cover) => {
      goal.current = c.tab.href;
      await animate(x, 0, { duration: 0.4, ease });
      router.push(c.tab.href);
      timer.current = setTimeout(leave, 2500);
    },
    [x, router, leave],
  );

  // Lift the cover once the new page is in.
  useEffect(() => {
    if (goal.current && path === goal.current) leave();
  }, [path, leave]);

  useEffect(() => {
    [near(1), near(-1)].forEach((t) => t && router.prefetch(t.href));
  }, [near, router]);

  useEffect(() => {
    let s: { x: number; y: number; t: number; dir: 0 | 1 | -1 } | null = null;

    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      s =
        e.touches.length === 1 && !live.current && !blocked(e.target as Element)
          ? { x: t.clientX, y: t.clientY, t: Date.now(), dir: 0 }
          : null;
    };
    const move = (e: TouchEvent) => {
      if (!s) return;
      const dx = e.touches[0].clientX - s.x;
      const dy = e.touches[0].clientY - s.y;
      if (!s.dir) {
        if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx))
          return void (s = null);
        if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        const dir = dx < 0 ? -1 : 1;
        const tab = near(dir);
        if (!tab) return void (s = null);
        s.dir = dir;
        x.set(-dir * innerWidth + dx);
        show({ tab, dir });
      }
      const from = -s.dir * innerWidth;
      x.set(
        Math.min(Math.max(from + dx, Math.min(0, from)), Math.max(0, from)),
      );
    };
    const end = (e: TouchEvent) => {
      const c = live.current;
      if (!s || !s.dir || !c) return void (s = null);
      const dx = e.changedTouches[0].clientX - s.x;
      const flick =
        Math.abs(dx) / (Date.now() - s.t) > 0.5 && Math.abs(dx) > 40;
      const right = Math.sign(dx) === s.dir;
      s = null;
      if (right && (Math.abs(dx) > innerWidth * 0.3 || flick)) commit(c);
      else cancel(c);
    };
    const key = (e: KeyboardEvent) => {
      if (
        live.current ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        blocked(e.target as Element)
      )
        return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const dir = e.key === "ArrowLeft" ? 1 : -1;
      const tab = near(dir);
      if (!tab) return;
      x.set(-dir * innerWidth);
      show({ tab, dir });
      commit({ tab, dir });
    };

    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", end);
    window.addEventListener("touchcancel", end);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", end);
      window.removeEventListener("touchcancel", end);
      window.removeEventListener("keydown", key);
    };
  }, [near, x, commit, cancel]);

  return cover && <SwipeCover cover={cover} x={x} />;
}
