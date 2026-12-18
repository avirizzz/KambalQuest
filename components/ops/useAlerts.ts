"use client";

import useSWR from "swr";
import { getJson } from "@/lib/call";
import type { Alert } from "@/lib/ops/types";
import { useCan } from "@/components/session/SessionProvider";

/** Alerts and drives this user can see. Empty for roles without alert access. */
export function useAlerts() {
  const allowed = useCan("alert:view");
  const { data, mutate } = useSWR<Alert[]>(allowed ? "/api/alerts" : null, getJson, { refreshInterval: 4000 });
  return { alerts: data, mutate };
}
