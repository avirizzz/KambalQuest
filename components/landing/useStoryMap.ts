import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { GeoJSONSource, Map as MapLibre } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { cameraAt, hexes, phasesAt, pins, routeLine } from "@/lib/story";

const STYLE = "https://tiles.openfreemap.org/styles/positron";
const water = /water/;
type PaintKey = Parameters<MapLibre["setPaintProperty"]>[1];

/** Recolour the stock light basemap to the night palette. */
function darken(map: MapLibre) {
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

function addLayers(map: MapLibre) {
  const firstLabel = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
  const hub = [77.2167, 28.6315];
  map.addSource("hex", { type: "geojson", data: hexes });
  map.addSource("route", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [hub, hub] } } });
  map.addSource("pins", { type: "geojson", data: pins });

  const fill = (id: string, color: unknown) =>
    map.addLayer({ id, type: "fill", source: "hex", paint: { "fill-color": color as string, "fill-opacity": 0 } }, firstLabel);
  fill("cold", ["interpolate", ["linear"], ["get", "n"], 0, "#1d4ed8", 1, "#60a5fa"]);
  fill("hot", "#ff5a36");
  fill("warm", "#ffb629");
  map.addLayer({ id: "edge", type: "line", source: "hex", paint: { "line-color": "#e6eef5", "line-opacity": 0.1, "line-width": 0.6 } });
  const line = { "line-cap": "round", "line-join": "round" } as const;
  map.addLayer({ id: "halo", type: "line", source: "route", layout: line, paint: { "line-color": "#070b18", "line-width": 7, "line-opacity": 0 } });
  map.addLayer({ id: "path", type: "line", source: "route", layout: line, paint: { "line-color": "#fff", "line-width": 2.5, "line-opacity": 0 } });
  map.addLayer({
    id: "pin",
    type: "circle",
    source: "pins",
    paint: {
      "circle-radius": 5,
      "circle-color": "#ffb629",
      "circle-stroke-color": "#fff",
      "circle-stroke-width": 1.5,
      "circle-opacity": 0,
      "circle-stroke-opacity": 0,
    },
  });
}

/** Mounts the map into `el` and returns paint(progress), safe to call before the map is ready. */
export function useStoryMap(el: RefObject<HTMLDivElement | null>) {
  const map = useRef<MapLibre | null>(null);
  const ready = useRef(false);
  const last = useRef(0);
  const key = useRef("");

  const paint = useCallback((p: number) => {
    last.current = p;
    const m = map.current;
    if (!m) return;
    m.jumpTo(cameraAt(p));
    if (!ready.current) return;

    const { pin, cold, heat, route, warm } = phasesAt(p);
    const stamp = [pin, cold, heat, route, warm].map((x) => x.toFixed(2)).join();
    if (stamp === key.current) return;
    key.current = stamp;

    const fade = pin * (1 - warm * 0.85);
    m.setPaintProperty("cold", "fill-opacity", ["*", ["get", "n"], 0.7 * cold]);
    m.setPaintProperty("hot", "fill-opacity", ["case", [">", ["get", "n"], 0.5], ["*", ["get", "n"], 0.85 * heat * (1 - warm)], 0]);
    m.setPaintProperty("warm", "fill-opacity", ["case", [">", ["get", "n"], 0.5], 0.6 * warm, 0]);
    m.setPaintProperty("halo", "line-opacity", route > 0 ? 0.6 : 0);
    m.setPaintProperty("path", "line-opacity", route > 0 ? 1 - warm * 0.7 : 0);
    m.setPaintProperty("pin", "circle-opacity", fade);
    m.setPaintProperty("pin", "circle-stroke-opacity", fade);
    (m.getSource("route") as GeoJSONSource).setData({
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates: routeLine(route) },
    });
  }, []);

  useEffect(() => {
    let gone = false;
    let instance: MapLibre | undefined;
    import("maplibre-gl").then(({ Map, setWorkerUrl }) => {
      if (gone || !el.current) return;
      setWorkerUrl(`${location.origin}/maplibre/maplibre-gl-worker.mjs`);
      instance = new Map({ container: el.current, style: STYLE, interactive: false, attributionControl: { compact: true }, ...cameraAt(last.current) });
      map.current = instance;
      instance.on("load", () => {
        if (!instance) return;
        darken(instance);
        addLayers(instance);
        ready.current = true;
        paint(last.current);
      });
    });
    return () => {
      gone = true;
      instance?.remove();
      map.current = null;
      ready.current = false;
      key.current = "";
    };
  }, [el, paint]);

  return paint;
}
