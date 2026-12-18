import Backdrop from "@/components/ui/Backdrop";
import LinkButton from "@/components/ui/LinkButton";
import ConditionsCard from "@/components/live/ConditionsCard";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-16 pt-28 lg:pb-24 lg:pt-36">
      <Backdrop src="/images/hero-fog.jpg" priority />
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="edge inline-block rounded-full bg-white/70 px-3 py-1 font-mono text-xs uppercase tracking-widest backdrop-blur">
            Delhi NCR · cold wave mode
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Nobody sleeps{" "}
            <span className="underline decoration-amber decoration-8 underline-offset-4">cold</span>{" "}
            tonight.
          </h1>
          <p className="mt-5 max-w-md text-lg text-slate">
            Spot people braving the cold, score the need with live weather, and send volunteers
            with the right blankets on the shortest route.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/home" tone="amber">
              Start a quest <ArrowRight size={18} />
            </LinkButton>
            <LinkButton href="#how" tone="light">
              See how it works
            </LinkButton>
          </div>
        </div>
        <ConditionsCard className="lg:ml-auto lg:w-full lg:max-w-sm" />
      </div>
    </section>
  );
}
