import clsx from "clsx";
import type { ReactNode } from "react";

type Props = { title: string; children: ReactNode; className?: string };

export function Section({ title, children, className }: Props) {
  return (
    <section className={clsx("flex flex-col gap-4", className)}>
      <h2 className="label border-t border-fg/15 pt-3 text-mute">{title}</h2>
      {children}
    </section>
  );
}
