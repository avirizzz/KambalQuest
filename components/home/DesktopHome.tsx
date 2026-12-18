import clsx from "clsx";
import ConditionsCard from "@/components/live/ConditionsCard";
import { LiveMap } from "@/components/live/LiveMap";
import { Actions } from "./Actions";
import { Impact } from "./Impact";
import { RoleSections } from "./RoleSections";
import { Section } from "./Section";
import { Zones } from "./Zones";

export function DesktopHome({ className }: { className?: string }) {
  return (
    <div className={clsx("grid grid-cols-[1fr_24rem] gap-8", className)}>
      <div className="flex flex-col gap-6">
        <ConditionsCard />
        <Section title="Need map">
          <LiveMap className="h-[26rem]" />
        </Section>
        <Section title="Hottest zones">
          <Zones count={5} />
        </Section>
      </div>
      <div className="flex flex-col gap-6">
        <Section title="Do something">
          <Actions />
        </Section>
        <RoleSections />
        <Section title="Impact so far">
          <Impact />
        </Section>
      </div>
    </div>
  );
}
