"use client";

import useSWR from "swr";
import { getJson } from "@/lib/call";
import type { Alert } from "@/lib/ops/types";
import { ago, useNow } from "@/lib/useNow";
import { Section } from "@/components/home/Section";
import { useCan } from "@/components/session/SessionProvider";
import { AlertCard } from "./AlertCard";
import { AlertForm } from "./AlertForm";

export function AlertsScreen() {
  const send = useCan("alert:send");
  const { data, mutate } = useSWR<Alert[]>("/api/alerts", getJson, { refreshInterval: 4000 });
  const now = useNow();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <h1 className="text-5xl leading-none lg:hidden">Alerts</h1>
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
