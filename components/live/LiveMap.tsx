"use client";

import { useEffect, useRef, useState } from "react";
import type { ExpressionSpecification, GeoJSONSource, Map as MapLibre } from "maplibre-gl";
import clsx from "clsx";
import { createMap } from "@/lib/map";
import { useNeedGeo } from "@/lib/weather";
import { useLive } from "./RequestsProvider";

type Props = { className?: string; interactive?: boolean; selected?: string | null; onPick?: (id: string) => void };

const empty = { type: "FeatureCollection" as const, features: [] };
const ring = { "circle-stroke-color": "#070b18", "circle-stroke-width": 2 };

function addLayers(map: MapLibre) {
  const label = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
  map.addSource("need", { type: "geojson", data: empty });
  map.addSource("reqs", { type: "geojson", data: empty });

  const heat: ExpressionSpecification = ["get", "heat"];
  map.addLayer(
    {
      id: "need-fill",
      type: "fill",
      source: "need",
      paint: {
        "fill-color": ["interpolate", ["linear"], heat, 0, "#14224f", 1, "#ff5a36"],
        "fill-opacity": ["interpolate", ["linear"], heat, 0, 0.2, 1, 0.7],
      },
    },
    label,
  );
  map.addLayer({ id: "need-edge", type: "line", source: "need", paint: { "line-color": "#e6eef5", "line-opacity": 0.1, "line-width": 0.6 } }, label);

  const open = ["==", ["get", "status"], "open"] as const;
  map.addLayer({ id: "halo", type: "circle", source: "reqs", filter: open as never, paint: { "circle-radius": 10, "circle-color": "#ffb629", "circle-opacity": 0.4 } });
  map.addLayer({
    id: "req",
    type: "circle",
    source: "reqs",
    paint: { ...ring, "circle-radius": 6, "circle-color": ["match", ["get", "status"], "open", "#ffb629", "#f2e7d3"] },
  });
  map.addLayer({
    id: "sel",
    type: "circle",
    source: "reqs",
    filter: ["==", ["get", "id"], ""],
    paint: { "circle-radius": 13, "circle-color": "#ffb629", "circle-opacity": 0, "circle-stroke-color": "#e6eef5", "circle-stroke-width": 2 },
  });
}

export function LiveMap({ className, interactive = false, selected, onPick }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const pick = useRef(onPick);
  const [map, setMap] = useState<MapLibre | null>(null);
  const geo = useNeedGeo();
  const { items } = useLive();
  const open = items.filter((r) => r.status === "open").length;

  useEffect(() => {
    pick.current = onPick;
  });

  useEffect(() => {
    if (!box.current) return;
    let gone = false;
    let made: MapLibre | undefined;
    createMap(box.current, { interactive, center: [77.225, 28.625], zoom: 10.4 }).then((m) => {
      if (gone) return m.remove();
      made = m;
      addLayers(m);
      m.on("click", "req", (e) => {
        const id = e.features?.[0]?.properties?.id;
        if (id) pick.current?.(id);
      });
      m.on("mouseenter", "req", () => (m.getCanvas().style.cursor = "pointer"));
      m.on("mouseleave", "req", () => (m.getCanvas().style.cursor = ""));
      setMap(m);
    });
    return () => {
      gone = true;
      made?.remove();
    };
  }, [interactive]);

  useEffect(() => {
    (map?.getSource("need") as GeoJSONSource | undefined)?.setData(geo);
  }, [map, geo]);

  useEffect(() => {
    (map?.getSource("reqs") as GeoJSONSource | undefined)?.setData({
      type: "FeatureCollection",
      features: items
        .filter((r) => r.status !== "done")
        .map((r) => ({
          type: "Feature" as const,
          properties: { id: r.id, status: r.status },
          geometry: { type: "Point" as const, coordinates: [r.lng, r.lat] },
        })),
    });
  }, [map, items]);

  useEffect(() => {
    if (!map) return;
    map.setFilter("sel", ["==", ["get", "id"], selected ?? ""]);
    const r = items.find((x) => x.id === selected);
    if (r) map.easeTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), 12), duration: 700 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, selected]);

  useEffect(() => {
    if (!map || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    const tick = (t: number) => {
      frame = requestAnimationFrame(tick);
      if (t - last < 40) return;
      last = t;
      const p = (t % 1800) / 1800;
      map.setPaintProperty("halo", "circle-radius", 8 + p * 18);
      map.setPaintProperty("halo", "circle-opacity", 0.5 * (1 - p));
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [map]);

  return (
    <div className={clsx("relative overflow-hidden border border-fg/15 bg-deep", className)}>
      <div className="absolute inset-0">
        <div ref={box} className="size-full" />
      </div>
      <p className="label pointer-events-none absolute left-3 top-3 flex items-center gap-2 bg-night px-2.5 py-1.5 text-gold">
        <span className="size-1.5 bg-gold" /> {open} open
      </p>
      <div className="label pointer-events-none absolute inset-x-3 bottom-7 flex items-center gap-2 text-[10px] text-mute">
        <span className="bg-night/80 px-1.5 py-0.5">Calm</span>
        <span className="h-px flex-1 bg-linear-to-r from-[#14224f] to-flame" />
        <span className="bg-night/80 px-1.5 py-0.5">Critical</span>
      </div>
    </div>
  );
}
