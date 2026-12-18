"use client";

import { useEffect, useRef } from "react";
import LinkButton from "@/components/ui/LinkButton";
import { calm, gsap } from "@/lib/gsap";
import Magnetic from "./Magnetic";
import { FeelsLike, LiveLine } from "./LiveNow";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-word]", { yPercent: 105, duration: 1.5, ease: "expo.out", delay: 0.15 });
      gsap.from("[data-rise]", { opacity: 0, y: 20, duration: 0.9, stagger: 0.08, delay: 0.7, ease: "power2.out" });
      gsap.to("[data-word]", {
        "--by": "55%",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={root}
      id="top"
      data-bg="#070b18"
      data-fg="#e6eef5"
      className="flex min-h-svh flex-col justify-between gap-[2vh] px-[5vw] pt-22 pb-[3vh] md:px-[4vw] md:pt-26 md:pb-[4vh]"
    >
      <div data-rise className="label flex flex-col gap-1 text-mute md:flex-row md:justify-between">
        <span>Delhi NCR · Cold-wave drive</span>
        <LiveLine />
      </div>
      <h1 className="overflow-hidden">
        <span data-word className="wordmark">Kambal</span>
      </h1>
      <div className="grid items-end gap-6 md:grid-cols-[1fr_auto_auto] md:gap-[3vw]">
        <p data-rise className="max-w-[14em] font-display text-[clamp(1.7rem,2.9vw,3.2rem)] leading-[1.05] tracking-[-.015em] italic">
          One blanket, one walk, one warmer night.
        </p>
        <div data-rise className="flex flex-wrap items-center gap-5 md:gap-6">
          <Magnetic><LinkButton href="/home">Start a quest</LinkButton></Magnetic>
          <a href="#story" className="ghost">How it works</a>
        </div>
        <div data-rise><FeelsLike /></div>
      </div>
    </header>
  );
}
