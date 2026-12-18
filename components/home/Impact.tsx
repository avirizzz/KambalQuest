import { impact } from "@/lib/data";

export function Impact() {
  return (
    <dl className="glass grid grid-cols-3 divide-x divide-ink/15 p-4 text-center">
      {impact.map((i) => (
        <div key={i.label} className="px-2">
          <dd className="font-display text-2xl font-bold">{i.value}</dd>
          <dt className="text-xs text-slate">{i.label}</dt>
        </div>
      ))}
    </dl>
  );
}
