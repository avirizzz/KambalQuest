import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps } from "react";

const tones = {
  amber: "bg-amber",
  ink: "bg-ink text-mist",
  light: "bg-white/70 backdrop-blur",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  tone?: keyof typeof tones;
  className?: string;
};

export default function LinkButton({ tone = "amber", className, ...rest }: Props) {
  return (
    <Link
      {...rest}
      className={clsx("edge pop press inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold", tones[tone], className)}
    />
  );
}
