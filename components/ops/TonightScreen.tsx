"use client";

import { useState } from "react";
import clsx from "clsx";
import useSWR from "swr";
import { getJson } from "@/lib/call";
import { kmFromHub } from "@/lib/geo";
import type { Msg } from "@/lib/ops/types";
import { stateOf, type Req } from "@/lib/requests/types";
import { ago, useNow } from "@/lib/useNow";
import { Section } from "@/components/home/Section";
import { useLive } from "@/components/live/RequestsProvider";

type Ngo = { mine: string | null; members?: { id: string; name: string }[] };
const scopes = ["All", "My NGO"] as const;

export function TonightScreen() {
  const { items } = useLive();
  const now = useNow();
  const [scope, setScope] = useState<(typeof scopes)[number]>("All");
  const { data: ngo } = useSWR<Ngo>("/api/ngo", getJson, { refreshInterval: 5000 });
  const { data: msgs } = useSWR<Msg[]>("/api/messages", getJson, { refreshInterval: 4000 });

  const crew = new Set(ngo?.members?.map((m) => m.id));
  const inScope = (r: Req) => scope === "All" || (r.helper ? crew.has(r.helper.id) : false) || crew.has(r.by.id);
  const live = items.filter(inScope);
  const active = live.filter((r) => r.status === "accepted");
  const waiting = live.filter((r) => r.status === "open" && r.kind !== "spot");
  const spots = items.filter((r) => r.kind === "spot").slice(0, 8);
  const busy = new Set(active.map((r) => r.helper?.id));

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <div>
        <h1 className="text-5xl leading-none lg:hidden">Run tonight</h1>
        <p className="label mt-3 text-mute">
          {active.length} active · {waiting.length} waiting · {spots.length} recent spots
        </p>
        <div className="mt-4 flex w-fit gap-px bg-fg/15">
          {scopes.map((s) => (
            <button
              key={s}
              onClick={() => setScope(s)}
              aria-pressed={scope === s}
              className={clsx("label bg-night px-4 py-2.5 transition-colors duration-300 ease-snap", scope === s ? "bg-fg! text-night" : "text-mute hover:text-fg")}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Section title="Active jobs">
        <List rows={active} now={now} empty="No one is out on a job right now." show="helper" />
      </Section>
      <Section title="Waiting for a helper">
        <List rows={waiting} now={now} empty="Every request has a helper." />
      </Section>
      <Section title="Recently spotted">
        <List rows={spots} now={now} empty="No spots reported yet." />
      </Section>

      <Section title="Your volunteers">
        <ul className="flex flex-wrap gap-px bg-fg/15">
          {ngo?.members?.map((m) => (
            <li key={m.id} className="label flex items-center gap-2 bg-night px-3 py-2">
              <span className={clsx("size-2", busy.has(m.id) ? "bg-flame" : "bg-gold")} />
              {m.name} · {busy.has(m.id) ? "on a job" : "free"}
            </li>
          ))}
          {!ngo?.members?.length && <li className="label bg-night px-3 py-2 text-mute">No volunteers have joined your NGO yet.</li>}
        </ul>
      </Section>

      <Section title="Messages from seekers">
        <ul className="flex flex-col">
          {msgs?.map((m) => (
            <li key={m.id} className="border-t border-fg/15 py-3 first:border-t-0">
              <p>{m.text}</p>
              <p className="label mt-1 text-mute">{m.by.name} · {ago(m.at, now)}</p>
            </li>
          ))}
          {msgs?.length === 0 && <li className="label py-3 text-mute">No messages.</li>}
        </ul>
      </Section>
    </div>
  );
}

function List({ rows, now, empty, show }: { rows: Req[]; now: number; empty: string; show?: "helper" }) {
  if (!rows.length) return <p className="label text-mute">{empty}</p>;
  return (
    <ul className="flex flex-col">
      {rows.map((r) => (
        <li key={r.id} className="flex items-start gap-3 border-t border-fg/15 py-4 first:border-t-0">
          {r.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.photo} alt="Spot" className="size-16 shrink-0 border border-fg/20 object-cover" />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl leading-tight">{r.title}</p>
            <p className="label mt-1 text-mute">
              {r.area} · {kmFromHub(r.lat, r.lng).toFixed(1)} km · {ago(r.at, now)}
              {r.behalf ? " · raised for a seeker" : ""}
              {r.kind === "spot" ? ` · ${stateOf(r)}${r.helper ? ` by ${r.helper.name}` : ""}` : ""}
            </p>
            {show === "helper" && r.helper && (
              <p className="label mt-1 text-gold">
                {r.helper.name} · {r.helper.ngo ?? "Independent"} · accepted {ago(r.acceptedAt ?? r.at, now)}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
