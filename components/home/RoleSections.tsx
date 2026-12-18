"use client";

import { Section } from "./Section";
import { Feed } from "./Feed";
import { MyRequests } from "./MyRequests";
import { useCan } from "@/components/session/SessionProvider";

/** Live lists a role is allowed to see. */
export function RoleSections() {
  const quests = useCan("quest:view");
  const sends = useCan("request:create");
  const reports = useCan("spot:report");
  return (
    <>
      {quests && (
        <Section title="Quests near you">
          <Feed />
        </Section>
      )}
      {(sends || reports) && (
        <Section title="Your requests">
          <MyRequests />
        </Section>
      )}
    </>
  );
}
