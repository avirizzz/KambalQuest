import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { steps } from "@/lib/data";

export default function Steps() {
  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 lg:py-24">
      <Heading eyebrow="How it works" title="Four moves, one warm night." />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <article className="glass pop h-full p-5">
              <span className="font-mono text-xs text-slate">0{i + 1}</span>
              <Icon className="mt-3" size={28} />
              <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
              <p className="mt-1 text-sm text-slate">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
