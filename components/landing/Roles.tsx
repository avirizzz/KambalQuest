import { roles } from "@/lib/data";
import Rise from "./Rise";

export default function Roles() {
  return (
    <section id="roles" data-bg="#150e12" data-fg="#e6eef5" className="px-[5vw] pt-[6vh] pb-[20vh] md:px-[4vw]">
      <span className="label mb-12 block text-mute">Pick a role</span>
      {roles.map((r) => (
        <Rise key={r.id}>
          <div className="group grid items-baseline gap-1 border-t border-fg/15 py-7 md:grid-cols-2 md:gap-8">
            <h3 className="text-[clamp(2.6rem,6vw,6.4rem)] leading-[.95] tracking-[-.035em] transition-transform duration-500 ease-snap group-hover:translate-x-6">
              {r.label}
            </h3>
            <p className="max-w-[30ch] text-mute transition-transform duration-500 ease-snap group-hover:translate-x-6">{r.line}</p>
          </div>
        </Rise>
      ))}
    </section>
  );
}
