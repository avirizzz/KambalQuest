"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { calm, gsap } from "@/lib/gsap";

export default function Rise({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.from(box.current, {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: box.current, start: "top 88%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return <div ref={box} className={className}>{children}</div>;
}
