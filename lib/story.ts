import { cellToBoundary, cellToLatLng, gridDisk, latLngToCell } from "h3-js";

type Pt = [number, number];

export const spots = [
  { name: "Nizamuddin", lat: 28.593, lng: 77.2507, weight: 1 },
  { name: "Kashmere Gate", lat: 28.6675, lng: 77.229, weight: 1 },
  { name: "Sarai Kale Khan", lat: 28.589, lng: 77.259, weight: 0.8 },
  { name: "Old Delhi Station", lat: 28.6612, lng: 77.2275, weight: 1 },
  { name: "Anand Vihar", lat: 28.6469, lng: 77.316, weight: 0.9 },
  { name: "Yamuna Pushta", lat: 28.67, lng: 77.25, weight: 0.8 },
  { name: "AIIMS", lat: 28.5672, lng: 77.21, weight: 0.7 },
  { name: "Connaught Place", lat: 28.6315, lng: 77.2167, weight: 0.6 },
];

const HUB: Pt = [77.2167, 28.6315];
const km = (a: Pt, b: Pt) => Math.hypot((a[0] - b[0]) * 97.7, (a[1] - b[1]) * 111);
const noise = (id: string) => (parseInt(id.slice(-5), 16) % 1000) / 1000;
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export const hexes = {
  type: "FeatureCollection" as const,
  features: gridDisk(latLngToCell(28.6139, 77.209, 8), 13).map((id) => {
    const [lat, lng] = cellToLatLng(id);
    const raw = spots.reduce((sum, s) => sum + s.weight * Math.exp(-(km([lng, lat], [s.lng, s.lat]) ** 2) / (2 * 1.7 ** 2)), 0);
    const ring = cellToBoundary(id, true);
    ring.push(ring[0]);
    return {
      type: "Feature" as const,
      properties: { n: +Math.min(1, raw * 0.9 + noise(id) * 0.18).toFixed(2) },
      geometry: { type: "Polygon" as const, coordinates: [ring] },
    };
  }),
};

export const pins = {
  type: "FeatureCollection" as const,
  features: spots.map((s) => ({
    type: "Feature" as const,
    properties: { name: s.name },
    geometry: { type: "Point" as const, coordinates: [s.lng, s.lat] },
  })),
};

const tour = (() => {
  const left: Pt[] = spots.filter((s) => s.name !== "Connaught Place").map((s) => [s.lng, s.lat]);
  const path: Pt[] = [HUB];
  while (left.length) {
    const from = path[path.length - 1];
    left.sort((a, b) => km(from, a) - km(from, b));
    path.push(left.shift()!);
  }
  return [...path, HUB];
})();

/** First share `t` (0..1) of the tour, cut mid-segment. */
export function routeLine(t: number): Pt[] {
  const legs = tour.slice(1).map((p, i) => km(tour[i], p));
  const goal = t * legs.reduce((a, b) => a + b);
  const out: Pt[] = [tour[0]];
  let walked = 0;
  for (let i = 0; i < legs.length; i++) {
    if (walked + legs[i] <= goal) {
      out.push(tour[i + 1]);
      walked += legs[i];
      continue;
    }
    const f = (goal - walked) / legs[i];
    out.push([tour[i][0] + (tour[i + 1][0] - tour[i][0]) * f, tour[i][1] + (tour[i + 1][1] - tour[i][1]) * f]);
    break;
  }
  return out.length < 2 ? [tour[0], tour[0]] : out;
}

// progress, zoom, lng, lat, pitch, bearing
const keys = [
  [0, 10.3, 77.23, 28.62, 0, 0],
  [0.25, 10.7, 77.23, 28.62, 0, 0],
  [0.5, 11, 77.25, 28.63, 35, -10],
  [0.75, 11.3, 77.24, 28.63, 45, -14],
  [1, 10.6, 77.22, 28.62, 0, 0],
];

export function cameraAt(p: number) {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
  const [a, b] = [keys[i], keys[i + 1]];
  const t = clamp((p - a[0]) / (b[0] - a[0]));
  const e = t * t * (3 - 2 * t);
  const v = (k: number) => a[k] + (b[k] - a[k]) * e;
  return { zoom: v(1), center: [v(2), v(3)] as Pt, pitch: v(4), bearing: v(5) };
}

export function phasesAt(p: number) {
  return {
    pin: clamp(p * 10),
    cold: clamp((p - 0.2) * 10),
    heat: clamp((p - 0.3) * 6),
    route: clamp((p - 0.5) * 4),
    warm: clamp((p - 0.76) * 5),
  };
}
