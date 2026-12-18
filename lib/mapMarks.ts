import type { Req } from "@/lib/requests/types";

type Shape = "circle" | "diamond" | "square" | "triangle" | "star" | "hex";
export type Mark = {
  id: string;
  label: string;
  shape: Shape;
  color: string;
  /** solid: filled. ring: cream fill, thick outline (someone is on it). hollow: dashed outline. */
  look: "solid" | "ring" | "hollow";
  /** Faded, for things that are finished. */
  dim?: boolean;
  check?: boolean;
};

const gold = "#ffb629";
const teal = "#3fd0c4";
const violet = "#d58cf0";

/** One symbol per kind of activity. Shape tells the kind, fill tells the state. */
export const marks: Mark[] = [
  { id: "need", label: "Needs help", shape: "circle", color: gold, look: "solid" },
  { id: "need-active", label: "Helper on the way", shape: "circle", color: gold, look: "ring" },
  { id: "need-done", label: "Delivered", shape: "circle", color: gold, look: "solid", dim: true, check: true },
  { id: "spot", label: "Sleeping spot, unverified", shape: "diamond", color: teal, look: "hollow" },
  { id: "spot-done", label: "Sleeping spot, verified", shape: "diamond", color: teal, look: "solid", check: true },
  { id: "donation", label: "Donation to collect", shape: "square", color: violet, look: "solid" },
  { id: "donation-active", label: "Collector on the way", shape: "square", color: violet, look: "ring" },
  { id: "donation-done", label: "Collected", shape: "square", color: violet, look: "solid", dim: true, check: true },
  { id: "alert", label: "Alert", shape: "triangle", color: "#ff5a36", look: "solid" },
  { id: "drive", label: "Drive", shape: "star", color: "#f2e7d3", look: "solid" },
  { id: "drop", label: "NGO drop-off", shape: "hex", color: "#e6eef5", look: "solid" },
];

/** The symbols the legend explains. Ring and faded variants are covered by its note. */
export const legendIds = ["need", "spot", "spot-done", "donation", "alert", "drive", "drop"];

const path: Record<Shape, string> = {
  circle: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z",
  diamond: "M12 2L22 12L12 22L2 12Z",
  square: "M4 4H20V20H4Z",
  triangle: "M12 3L22 21H2Z",
  hex: "M12 2L21 7V17L12 22L3 17V7Z",
  star: "M12 2L14.6 8.9L22 9.3L16.2 13.9L18.2 21L12 17L5.8 21L7.8 13.9L2 9.3L9.4 8.9Z",
};

const night = "#070b18";

export function markUrl(m: Mark) {
  const ring = m.look === "ring";
  const hollow = m.look === "hollow";
  const fill = ring ? "#f2e7d3" : hollow ? night : m.color;
  const stroke = ring || hollow ? m.color : night;
  const width = ring ? 3.4 : hollow ? 2.4 : 1.6;
  const dash = hollow ? ' stroke-dasharray="3.2 2.4"' : "";
  const tick = m.check ? `<path d="M8 12.5l3 3 5.2-6" fill="none" stroke="${night}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" opacity="${m.dim ? 0.55 : 1}"><path d="${path[m.shape]}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"${dash}/>${tick}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** The mark id for a request. */
export const markOf = (r: Req) =>
  r.kind === "spot" ? (r.status === "done" ? "spot-done" : "spot") : `${r.kind}${r.status === "open" ? "" : r.status === "accepted" ? "-active" : "-done"}`;
