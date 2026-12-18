"use client";

import { UserPlus } from "lucide-react";
import { ago, useNow } from "@/lib/useNow";
import { Section } from "@/components/home/Section";
import { useLive } from "@/components/live/RequestsProvider";
import { useCan } from "@/components/session/SessionProvider";
import { useAlerts } from "./useAlerts";
import { AlertCard } from "./AlertCard";
import { AlertForm } from "./AlertForm";

export function AlertsScreen() {
  const send = useCan("alert:send");
  const behalf = useCan("request:behalf");
  const { openComposer } = useLive();
  const { alerts: data, mutate } = useAlerts();
  const now = useNow();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <h1 className="text-5xl leading-none lg:hidden">Alerts</h1>
      {behalf && (
        <button
          onClick={() => openComposer({ kind: "need", behalf: true })}
          className="cta w-full justify-center border-gold text-gold hover:bg-gold hover:text-night"
        >
          <UserPlus className="size-4" /> Raise a request for a seeker
        </button>
      )}
      {send && (
        <Section title="Post an alert or drive">
          <AlertForm onPosted={() => mutate()} />
        </Section>
      )}
      <Section title="Drives and alerts">
        <ul className="flex flex-col gap-px bg-fg/15">
          {data?.map((a) => <AlertCard key={a.id} a={a} ago={ago(a.at, now)} onChange={() => mutate()} />)}
          {data?.length === 0 && <li className="label bg-night py-6 text-mute">Nothing posted yet.</li>}
        </ul>
      </Section>
    </div>
  );
}
