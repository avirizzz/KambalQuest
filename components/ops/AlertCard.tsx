"use client";

import { useState } from "react";
import { call } from "@/lib/call";
import { ngos } from "@/lib/ops/ngos";
import type { Alert } from "@/lib/ops/types";
import { useCan, useSession } from "@/components/session/SessionProvider";

type Props = { a: Alert; ago: string; onChange: () => void };

export function AlertCard({ a, ago, onChange }: Props) {
  const me = useSession();
  const canJoin = useCan("activity:join");
  const [error, setError] = useState("");
  const joined = a.joined.some((w) => w.id === me.id);
  const full = a.slots !== undefined && a.joined.length >= a.slots;

  async function toggle() {
    setError((await call(`/api/alerts/${a.id}`, "PATCH", { action: joined ? "leave" : "join" })) ?? "");
    onChange();
  }

  return (
    <li className="bg-night py-4">
      <p className="label text-mute">
        {a.city} · {a.ngoId ? ngos.find((n) => n.id === a.ngoId)?.name : "Everyone"} · {ago}
      </p>
      <h3 className="mt-1 font-display text-3xl leading-tight">{a.title}</h3>
      {a.body && <p className="mt-2 text-mute">{a.body}</p>}
      {a.slots !== undefined && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="label text-fg">
            {a.joined.length} / {a.slots} volunteers
          </p>
          {canJoin && (
            <button
              onClick={toggle}
              disabled={!joined && full}
              className="label border border-gold px-3 py-2 text-gold transition-colors duration-300 ease-snap hover:bg-gold hover:text-night disabled:opacity-40"
            >
              {joined ? "Leave" : full ? "Full" : "Join"}
            </button>
          )}
        </div>
      )}
      {error && <p className="label mt-2 text-flame">{error}</p>}
    </li>
  );
}
