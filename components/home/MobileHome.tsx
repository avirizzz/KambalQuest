import clsx from "clsx";
import ConditionsCard from "@/components/live/ConditionsCard";
import { Actions } from "./Actions";
import { Feed } from "./Feed";
import { Impact } from "./Impact";
import { NeedMap } from "./NeedMap";
import { RoleSwitch } from "./RoleSwitch";
import { Section } from "./Section";

export function MobileHome({ className }: { className?: string }) {
  return (
    <div className={clsx("grid grid-cols-1 gap-6 md:grid-cols-2", className)}>
      <ConditionsCard className="md:col-span-2" />
      <Section title="Playing as" className="md:col-span-2">
        <RoleSwitch />
      </Section>
      <Section title="Need map">
        <NeedMap />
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
  );
}
