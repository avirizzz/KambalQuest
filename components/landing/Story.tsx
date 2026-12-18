"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { steps } from "@/lib/data";
import { ScrollTrigger } from "@/lib/gsap";
import { useStoryMap } from "./useStoryMap";

const mapLabels = ["Spots", "Need score", "Routes", "Warmed"];
const pad = (n: number) => String(n).padStart(2, "0");

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const paint = useStoryMap(mapEl);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress }) => {
        setStep(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
        bar.current?.style.setProperty("--f", progress.toFixed(3));
        paint(progress);
      },
    });
    return () => trigger.kill();
  }, [paint]);

  return (
    <section ref={root} id="story" data-bg="#0b1330" data-fg="#e6eef5" className="relative h-[420vh]">
      <div className="sticky top-0 grid h-svh grid-rows-[46svh_1fr] gap-5 px-[5vw] pt-[10vh] pb-[3vh] md:grid-cols-[5fr_7fr] md:grid-rows-none md:gap-[4vw] md:px-[4vw] md:pt-[12vh] md:pb-[6vh]">
        <div className="flex flex-col gap-5 md:justify-center md:gap-10">
          <div className="relative h-46 md:h-88">
            {steps.map((s, i) => (
              <div
                key={s.title}
                aria-hidden={i !== step}
                className={clsx(
                  "absolute top-0 left-0 transition-[opacity,transform] duration-700 ease-snap",
                  i === step ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0",
                )}
              >
                <span className="label text-gold">{pad(i + 1)} / {pad(steps.length)}</span>
                <h3 className="my-[.2em] mb-[.25em] text-[clamp(3.4rem,7vw,7.6rem)] leading-[.9] tracking-[-.04em]">{s.title}</h3>
                <p className="max-w-[28ch] text-mute">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="h-px bg-fg/15">
            <i ref={bar} className="block h-px origin-left bg-gold" style={{ transform: "scaleX(var(--f,0))" }} />
          </div>
        </div>
        <div className="relative order-first min-h-0 overflow-hidden border border-fg/15 md:order-none">
          <div className="absolute inset-0">
            <div ref={mapEl} className="size-full" />
          </div>
          <div className="label absolute top-3.5 left-3.5 z-10 border border-fg/15 bg-night px-3.5 py-2.5">
            Delhi NCR · <em className="text-gold not-italic">{mapLabels[step]}</em>
          </div>
        </div>
      </div>
    </section>
  );
}
