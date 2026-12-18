import { Feed } from "@/components/home/Feed";
import { Section } from "@/components/home/Section";
import { Guard } from "@/components/session/Guard";

export default function QuestsPage() {
  return (
    <Guard perm="quest:view">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-5xl leading-none lg:hidden">Quests</h1>
        <Section title="Quests near you">
          <Feed />
        </Section>
      </div>
    </Guard>
  );
}
