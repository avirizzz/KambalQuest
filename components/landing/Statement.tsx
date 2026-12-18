"use client";

import { useEffect, useRef } from "react";
import { calm, gsap } from "@/lib/gsap";

const text =
  "Tonight, someone sleeps outside at 3°C. The cold is uneven. We score every hex of the city, so the next blanket lands where it matters.";

export default function Statement() {
  const box = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = box.current?.querySelectorAll("span");
    if (!words) return;
    if (calm()) return void gsap.set(words, { opacity: 1 });
    const tween = gsap.to(words, {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: box.current, start: "top 80%", end: "bottom 45%", scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section data-bg="#070b18" data-fg="#e6eef5" className="px-[5vw] py-[18vh] md:px-[4vw] md:py-[26vh]">
      <p ref={box} className="max-w-[17em] font-display text-[clamp(2.1rem,5.4vw,6rem)] leading-none tracking-[-.025em] text-balance">
        {text.split(" ").map((word, i) => (
          <span key={i} className="opacity-[.16]">{word} </span>
        ))}
      </p>
    </section>
  );
}
