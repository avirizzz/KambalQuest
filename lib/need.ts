import { cellToBoundary, gridDisk, latLngToCell } from "h3-js";

export type Env = { chill: number; aqi: number; fog: number };
export type Hex = { id: string; path: string; need: number; heat: number; cx: number; cy: number };

const CENTER = { lat: 28.6315, lng: 77.2167 };

/** City centres the need grid is built around, so Gurugram, Noida and Ghaziabad are covered too. */
const hubs = [
  { ...CENTER, rings: 12 },
  { lat: 28.4595, lng: 77.0266, rings: 9 },
  { lat: 28.5708, lng: 77.326, rings: 7 },
  { lat: 28.6692, lng: 77.4538, rings: 7 },
];
const ncrCells = [...new Set(hubs.flatMap((h) => gridDisk(latLngToCell(h.lat, h.lng, 8), h.rings)))];

export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

export const windChill = (temp: number, kmh: number) => {
  if (temp > 10 || kmh <= 4.8) return temp;
  const v = kmh ** 0.16;
  return 13.12 + 0.6215 * temp - 11.37 * v + 0.3965 * temp * v;
};

const rand = (id: string, salt: number) => {
  let h = salt;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761);
  return ((h >>> 0) % 10000) / 10000;
};

const needOf = (id: string, env: Env) => {
  const pop = 0.15 + 0.85 * rand(id, 1) ** 2;
  return pop * (clamp((15 - env.chill) / 20) * 0.5 + clamp(env.aqi / 400) * 0.2 + env.fog * 0.1 + rand(id, 2) * 0.2);
};

/** Same need score as buildHexes, as GeoJSON for the real map. `heat` is 0..1 against the hottest hex. */
export function needGeo(env: Env) {
  const cells = ncrCells;
  const needs = cells.map((id) => needOf(id, env));
  const peak = Math.max(...needs);
  return {
    type: "FeatureCollection" as const,
    features: cells.map((id, i) => {
      const ring = cellToBoundary(id, true);
      ring.push(ring[0]);
      return {
        type: "Feature" as const,
        properties: { heat: +(needs[i] / peak).toFixed(2) },
        geometry: { type: "Polygon" as const, coordinates: [ring] },
      };
    }),
  };
}

export function buildHexes(env: Env, rings = 5, size = 300): Hex[] {
  const cells = gridDisk(latLngToCell(CENTER.lat, CENTER.lng, 8), rings);
  const k = Math.cos((CENTER.lat * Math.PI) / 180);
  const shapes = cells.map((id) => cellToBoundary(id).map(([lat, lng]) => [lng * k, -lat]));

  const xs = shapes.flat().map((p) => p[0]);
  const ys = shapes.flat().map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const scale = (size - 8) / Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0);
  const place = ([x, y]: number[]) => [(x - x0) * scale + 4, (y - y0) * scale + 4];

  const rows = cells.map((id, i) => {
    const pts = shapes[i].map(place);
    return {
      id,
      need: needOf(id, env),
      path: `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join("L")}Z`,
      cx: pts.reduce((s, p) => s + p[0], 0) / pts.length,
      cy: pts.reduce((s, p) => s + p[1], 0) / pts.length,
    };
  });

  const peak = Math.max(...rows.map((r) => r.need));
  return rows.map((r) => ({ ...r, heat: r.need / peak }));
}
