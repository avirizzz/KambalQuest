"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { call } from "@/lib/call";
import type { Draft, LiveEvent, NewReq, Req } from "@/lib/requests/types";
import { useCan, useSession } from "@/components/session/SessionProvider";

type Ctx = {
  items: Req[];
  /** Fresh requests waiting in the accept popup, oldest first. */
  incoming: Req[];
  draft: Draft | null;
  openComposer: (draft: Draft | null) => void;
  create: (req: NewReq) => Promise<string | null>;
  accept: (id: string) => Promise<string | null>;
  complete: (id: string) => Promise<string | null>;
  /** Confirm an unverified sleeping spot. No need to accept it first. */
  verify: (id: string) => Promise<string | null>;
  /** Give the quest back to the queue. */
  cancel: (id: string) => Promise<string | null>;
  /** Drop this quest and take another one. */
  reroute: (id: string, to: string) => Promise<string | null>;
  /** Hand a need's items to an NGO drop-off instead. */
  toNgo: (id: string, ngoId: string) => Promise<string | null>;
  /** Close the popup. The request stays open in Quests near you. */
  dismiss: (id: string) => void;
};

const Live = createContext<Ctx | null>(null);

export function RequestsProvider({ children }: { children: ReactNode }) {
  const me = useSession();
  const popups = useCan("request:accept");
  const [byId, setById] = useState<Record<string, Req>>({});
  const [incoming, setIncoming] = useState<string[]>([]);
  const [draft, openComposer] = useState<Draft | null>(null);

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
      draft,
      openComposer,
      dismiss,
      create: (req) => call("/api/requests", "POST", req),
      accept: (id) => call(`/api/requests/${id}`, "PATCH", { action: "accept" }),
      complete: (id) => call(`/api/requests/${id}`, "PATCH", { action: "complete" }),
      verify: (id) => call(`/api/requests/${id}`, "PATCH", { action: "verify" }),
      cancel: (id) => call(`/api/requests/${id}`, "PATCH", { action: "cancel" }),
      reroute: (id, to) => call(`/api/requests/${id}`, "PATCH", { action: "reroute", to }),
      toNgo: (id, ngoId) => call(`/api/requests/${id}`, "PATCH", { action: "toNgo", ngoId }),
    };
  }, [byId, incoming, draft, dismiss]);

  return <Live value={value}>{children}</Live>;
}

export function useLive() {
  const ctx = useContext(Live);
  if (!ctx) throw new Error("useLive needs RequestsProvider");
  return ctx;
}
