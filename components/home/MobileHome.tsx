import clsx from "clsx";
import ConditionsCard from "@/components/live/ConditionsCard";
import { LiveMap } from "@/components/live/LiveMap";
import { Actions } from "./Actions";
import { Impact } from "./Impact";
import { RoleSections } from "./RoleSections";
import { Section } from "./Section";

export function MobileHome({ className }: { className?: string }) {
  return (
    <div className={clsx("grid grid-cols-1 gap-6 md:grid-cols-2", className)}>
      <ConditionsCard className="md:col-span-2" />
      <Section title="Need map" className="md:col-span-2">
        <LiveMap className="h-72" />
      </Section>
      <Section title="Do something">
        <Actions />
      </Section>
      <RoleSections />
      <Section title="Impact so far">
        <Impact />
      </Section>
    </div>
  );
}
