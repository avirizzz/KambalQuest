import clsx from "clsx";

type Props = { eyebrow: string; title: string; dark?: boolean };

export default function Heading({ eyebrow, title, dark }: Props) {
  return (
    <div className="max-w-2xl">
      <p className={clsx("font-mono text-xs uppercase tracking-widest", dark ? "text-amber" : "text-slate")}>{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}
