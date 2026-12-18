"use client";

import useSWR from "swr";
import { getJson } from "@/lib/call";
import type { Ngo } from "@/lib/ops/types";

/** Every NGO with its drop-off point. */
export function useNgos() {
  const { data } = useSWR<{ ngos: Ngo[] }>("/api/ngo", getJson, { refreshInterval: 15000 });
  return data?.ngos ?? [];
}
