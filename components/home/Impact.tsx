import { impact } from "@/lib/data";

export function Impact() {
  return (
    <dl className="grid grid-cols-3 gap-4">
      {impact.map((i) => (
        <div key={i.label}>
          <dd className="font-display text-6xl leading-none tracking-tight text-gold">{i.value}</dd>
          <dt className="label mt-2 text-mute">{i.label}</dt>
        </div>
      ))}
    </dl>
  );
}
