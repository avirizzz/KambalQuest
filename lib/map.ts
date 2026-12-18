import type { Map as MapLibre, MapOptions } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const STYLE = "https://tiles.openfreemap.org/styles/positron";
const water = /water/;
export type PaintKey = Parameters<MapLibre["setPaintProperty"]>[1];

/** Recolour the stock light basemap to the night palette. */
export function darken(map: MapLibre) {
  map.getStyle().layers.forEach((l) => {
    const set = (prop: PaintKey, value: string) => {
      try {
        map.setPaintProperty(l.id, prop, value);
      } catch {}
    };
    if (/shield/.test(l.id)) map.setLayoutProperty(l.id, "visibility", "none");
    if (l.type === "background") set("background-color", "#0a1128");
    if (l.type === "fill") set("fill-color", water.test(l.id) ? "#050913" : "#0f1833");
    if (l.type === "line") set("line-color", water.test(l.id) ? "#050913" : "#1f2c52");
    if (l.type === "symbol") {
      set("text-color", "#7f8ea8");
      set("text-halo-color", "#070b18");
    }
  });
}

/** Night-styled map. Resolves once the style is loaded and recoloured. */
export async function createMap(container: HTMLElement, opts: Partial<MapOptions> = {}) {
  const { Map, setWorkerUrl } = await import("maplibre-gl");
  setWorkerUrl(`${location.origin}/maplibre/maplibre-gl-worker.mjs`);
  const map = new Map({ container, style: STYLE, attributionControl: { compact: true }, ...opts });
  await new Promise<void>((done) => map.once("load", () => done()));
  darken(map);
  return map;
}
