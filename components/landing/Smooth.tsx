"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { calm, gsap, ScrollTrigger } from "@/lib/gsap";

/** Smooth scroll plus the page colour that follows each section's data-bg / data-fg. */
export default function Smooth() {
  useEffect(() => {
    const still = calm();
    const lenis = still ? null : new Lenis({ anchors: true });
    lenis?.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const triggers = gsap.utils.toArray<HTMLElement>("[data-bg]").map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: ({ isActive }) =>
          isActive &&
          gsap.to(document.documentElement, {
            "--bg": section.dataset.bg,
            "--fg": section.dataset.fg,
            duration: still ? 0 : 0.9,
            overwrite: "auto",
          }),
      }),
    );

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
