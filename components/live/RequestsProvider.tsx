"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Kind, LiveEvent, Req } from "@/lib/requests/types";
import { useCan, useSession } from "@/components/session/SessionProvider";

type Ctx = {
  items: Req[];
  /** Fresh requests waiting in the accept popup, oldest first. */
  incoming: Req[];
  composer: Kind | null;
  openComposer: (kind: Kind | null) => void;
  create: (kind: Kind, area: string, note: string) => Promise<string | null>;
  accept: (id: string) => Promise<string | null>;
  complete: (id: string) => Promise<string | null>;
  /** Close the popup. The request stays open in Quests near you. */
  dismiss: (id: string) => void;
};

const Live = createContext<Ctx | null>(null);

async function call(url: string, method: string, body: unknown) {
  const res = await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return res.ok ? null : (await res.text()) || "Something went wrong";
}

export function RequestsProvider({ children }: { children: ReactNode }) {
  const me = useSession();
  const popups = useCan("request:accept");
  const [byId, setById] = useState<Record<string, Req>>({});
  const [incoming, setIncoming] = useState<string[]>([]);
  const [composer, openComposer] = useState<Kind | null>(null);

  useEffect(() => {
    const src = new EventSource("/api/requests/stream");
    src.onmessage = (msg) => {
      const e: LiveEvent = JSON.parse(msg.data);
      if (e.type === "snapshot") return setById(Object.fromEntries(e.items.map((r) => [r.id, r])));
      setById((cur) => ({ ...cur, [e.item.id]: e.item }));
      if (e.type === "created" && popups && e.item.by.id !== me.id) setIncoming((q) => [...q, e.item.id]);
    };
    return () => src.close();
  }, [me.id, popups]);

  const dismiss = useCallback((id: string) => setIncoming((q) => q.filter((x) => x !== id)), []);

  const value = useMemo<Ctx>(() => {
    const items = Object.values(byId).sort((a, b) => b.at - a.at);
    return {
      items,
      incoming: incoming.map((id) => byId[id]).filter(Boolean),
      composer,
      openComposer,
      dismiss,
      create: (kind, area, note) => call("/api/requests", "POST", { kind, area, note }),
      accept: (id) => call(`/api/requests/${id}`, "PATCH", { action: "accept" }),
      complete: (id) => call(`/api/requests/${id}`, "PATCH", { action: "complete" }),
    };
  }, [byId, incoming, composer, dismiss]);

  return <Live value={value}>{children}</Live>;
}

export function useLive() {
  const ctx = useContext(Live);
  if (!ctx) throw new Error("useLive needs RequestsProvider");
  return ctx;
}
