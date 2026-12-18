import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps } from "react";

const tones = {
  gold: "border-gold bg-gold text-night hover:border-fg hover:bg-fg hover:text-page",
  line: "border-fg/30 hover:border-gold hover:text-gold",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  tone?: keyof typeof tones;
  arrow?: boolean;
  className?: string;
};

export default function LinkButton({ tone = "gold", arrow = true, className, children, ...rest }: Props) {
  return (
    <Link {...rest} className={clsx("cta group", tones[tone], className)}>
      {children}
      {arrow && <span className="transition-transform duration-300 ease-snap group-hover:translate-x-1">→</span>}
    </Link>
  );
}
