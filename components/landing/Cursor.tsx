"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import { gsap } from "@/lib/gsap";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const hot = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = dot.current;
    const ring = hot.current;
    if (!node || !ring || !matchMedia("(hover:hover)").matches) return;
    node.hidden = false;
    const x = gsap.quickTo(node, "x", { duration: 0.25 });
    const y = gsap.quickTo(node, "y", { duration: 0.25 });
    const move = (e: MouseEvent) => (x(e.clientX), y(e.clientY));
    const over = (e: MouseEvent) =>
      ring.classList.toggle("scale-[3.4]", Boolean((e.target as Element).closest("a,button,[data-hot]")));
    addEventListener("mousemove", move);
    addEventListener("mouseover", over);
    return () => {
      removeEventListener("mousemove", move);
      removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div ref={dot} hidden aria-hidden className="pointer-events-none fixed top-0 left-0 z-[99] -mt-1.5 -ml-1.5 size-3 mix-blend-difference">
      <i ref={hot} className={clsx("block size-full rounded-full bg-white transition-transform duration-300 ease-snap")} />
    </div>
  );
}
