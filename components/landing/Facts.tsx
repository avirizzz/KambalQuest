"use client";

import { useEffect, useRef } from "react";
import { facts } from "@/lib/data";
import { calm, gsap, ScrollTrigger } from "@/lib/gsap";

function Counter({ to }: { to: number }) {
  const el = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node || calm()) return;
    const count = { v: 0 };
    node.textContent = "0";
    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 85%",
      once: true,
      onEnter: () =>
        gsap.to(count, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => void (node.textContent = String(Math.round(count.v))) }),
    });
    return () => trigger.kill();
  }, [to]);

  return (
    <b ref={el} className="block font-display text-[clamp(4.5rem,11vw,12rem)] leading-[.85] font-normal tracking-[-.05em] text-gold">
      {to}
    </b>
  );
}

export default function Facts() {
  return (
    <div className="mt-[12vh] grid gap-10 border-t border-fg/15 pt-12 md:grid-cols-3 md:gap-[4vw]">
      {facts.map((f) => (
        <div key={f.label}>
          <Counter to={f.to} />
          <small className="label mt-4 block max-w-[22ch] text-mute">{f.label}</small>
        </div>
      ))}
    </div>
  );
}
