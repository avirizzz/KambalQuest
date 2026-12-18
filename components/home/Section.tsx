import clsx from "clsx";
import type { ReactNode } from "react";

type Props = { title: string; children: ReactNode; className?: string };

export function Section({ title, children, className }: Props) {
  return (
    <section className={clsx("flex flex-col gap-3", className)}>
      <h2 className="font-mono text-xs tracking-widest text-slate uppercase">{title}</h2>
      {children}
    </section>
  );
}
