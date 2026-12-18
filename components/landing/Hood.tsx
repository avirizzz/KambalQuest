import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { awsChips, formulas, solverChips } from "@/lib/data";

function Chip({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-xs text-mist/90">
      {text}
    </span>
  );
}

export default function Hood() {
  return (
    <section id="hood" className="scroll-mt-24 px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl rounded-4xl bg-ink p-6 text-mist sm:p-10 lg:p-14">
        <Heading eyebrow="Under the hood" title="Real maths, not vibes." dark />
        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {formulas.map((formula, i) => (
            <Reveal key={formula} delay={i * 0.08}>
              <code className="block h-full rounded-xl border border-white/15 bg-white/5 p-4 font-mono text-sm leading-relaxed">
                {formula}
              </code>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {solverChips.map((chip) => (
            <Chip key={chip} text={chip} />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {awsChips.map((chip) => (
            <span key={chip} className="rounded-full bg-amber px-3 py-1 font-mono text-xs text-ink">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
