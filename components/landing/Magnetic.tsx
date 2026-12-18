"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

export default function Magnetic({ children }: { children: ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = box.current;
    if (!node || !matchMedia("(hover:hover)").matches) return;
    const x = gsap.quickTo(node, "x", { duration: 0.4 });
    const y = gsap.quickTo(node, "y", { duration: 0.4 });
    const move = (e: MouseEvent) => {
      const r = node.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.25);
    };
    const leave = () => (x(0), y(0));
    node.addEventListener("mousemove", move);
    node.addEventListener("mouseleave", leave);
    return () => {
      node.removeEventListener("mousemove", move);
      node.removeEventListener("mouseleave", leave);
    };
  }, []);

  return <span ref={box} className="inline-block">{children}</span>;
}
