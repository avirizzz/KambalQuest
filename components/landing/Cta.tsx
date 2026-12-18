import Backdrop from "@/components/ui/Backdrop";
import LinkButton from "@/components/ui/LinkButton";
import { ArrowRight } from "lucide-react";

export default function Cta() {
  return (
    <section className="px-4 pb-16 lg:pb-24">
      <div className="edge pop relative isolate mx-auto max-w-6xl overflow-hidden rounded-4xl px-6 py-16 text-center sm:py-20">
        <Backdrop src="/images/sunrise.jpg" fade="from-mist/60 via-mist/50 to-mist/80" className="[&_img]:object-[50%_35%]" />
        <h2 className="mx-auto max-w-xl font-display text-4xl font-bold sm:text-5xl">
          Be the reason someone is warm tonight.
        </h2>
        <LinkButton href="/home" tone="amber" className="mt-8">
          Open Kambal Quest <ArrowRight size={18} />
        </LinkButton>
      </div>
    </section>
  );
}
