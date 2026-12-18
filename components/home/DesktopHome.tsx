import clsx from "clsx";
import ConditionsCard from "@/components/live/ConditionsCard";
import { Actions } from "./Actions";
import { Feed } from "./Feed";
import { Impact } from "./Impact";
import { NeedMap } from "./NeedMap";
import { RoleSwitch } from "./RoleSwitch";
import { Section } from "./Section";
import { Zones } from "./Zones";

export function DesktopHome({ className }: { className?: string }) {
  return (
    <div className={clsx("grid grid-cols-[1fr_24rem] gap-8", className)}>
      <div className="flex flex-col gap-6">
        <ConditionsCard />
        <Section title="Need map">
          <NeedMap />
        </Section>
        <Section title="Hottest zones">
          <Zones count={5} />
        </Section>
      </div>
      <div className="flex flex-col gap-6">
        <Section title="Playing as">
          <RoleSwitch />
        </Section>
        <Section title="Do something">
          <Actions />
        </Section>
        <Section title="Quests near you">
          <Feed />
        </Section>
        <Section title="Impact so far">
          <Impact />
        </Section>
      </div>
    </div>
  );
}
