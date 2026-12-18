"use client";

import { useEffect, useRef, useState } from "react";
import type { ExpressionSpecification, GeoJSONSource, Map as MapLibre } from "maplibre-gl";
import clsx from "clsx";
import { areas } from "@/lib/areas";
import { createMap } from "@/lib/map";
import { markOf, markUrl, marks } from "@/lib/mapMarks";
import { useNeedGeo } from "@/lib/weather";
import { useAlerts } from "@/components/ops/useAlerts";
import { useNgos } from "@/components/ops/useNgos";
import { useLive } from "./RequestsProvider";

type Props = {
  className?: string;
  interactive?: boolean;
  selected?: string | null;
  onPick?: (id: string) => void;
  /** Show only what relates to this item: needs for it and the drop-offs that take it. */
  item?: string;
};

const empty = { type: "FeatureCollection" as const, features: [] };
type Pos = [number, number];

async function loadMarks(map: MapLibre) {
  await Promise.all(
    marks.map(async (m) => {
      const img = new Image(48, 48);
      img.src = markUrl(m);
      await img.decode();
      map.addImage(m.id, img, { pixelRatio: 2 });
    }),
  );
}

async function addLayers(map: MapLibre) {
  const label = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
  map.addSource("need", { type: "geojson", data: empty });
  map.addSource("reqs", { type: "geojson", data: empty });
  await loadMarks(map);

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

  map.addLayer({
    id: "halo",
    type: "circle",
    source: "reqs",
    filter: ["in", ["get", "icon"], ["literal", ["need", "donation"]]],
    paint: { "circle-radius": 10, "circle-color": "#ffb629", "circle-opacity": 0.4 },
  });
  map.addLayer({
    id: "marks",
    type: "symbol",
    source: "reqs",
    layout: {
      "icon-image": ["get", "icon"],
      "icon-size": ["interpolate", ["linear"], ["zoom"], 8, 0.6, 13, 1],
      "icon-allow-overlap": true,
      "icon-ignore-placement": true,
      "symbol-sort-key": ["get", "z"],
    },
  });
  map.addLayer({
    id: "sel",
    type: "circle",
    source: "reqs",
    filter: ["==", ["get", "id"], ""],
    paint: { "circle-radius": 15, "circle-color": "#ffb629", "circle-opacity": 0, "circle-stroke-color": "#e6eef5", "circle-stroke-width": 2 },
  });
}

const where = (name?: string, city?: string): Pos => {
  const a = areas.find((x) => x.name === name) ?? areas.find((x) => x.city === city) ?? areas[0];
  return [a.lng, a.lat];
};

export function LiveMap({ className, interactive = false, selected, onPick, item }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const pick = useRef(onPick);
  const spots = useRef(new Map<string, Pos>());
  const [map, setMap] = useState<MapLibre | null>(null);
  const geo = useNeedGeo();
  const { items } = useLive();
  const { alerts } = useAlerts();
  const ngos = useNgos();
  const open = items.filter((r) => r.status === "open" && r.kind !== "spot").length;

  useEffect(() => {
    pick.current = onPick;
  });

  useEffect(() => {
    if (!box.current) return;
    let gone = false;
    let made: MapLibre | undefined;
    createMap(box.current, { interactive, center: [77.2, 28.58], zoom: 9.4 }).then(async (m) => {
      made = m;
      await addLayers(m);
      if (gone) return m.remove();
      m.on("click", "marks", (e) => {
        const id = e.features?.[0]?.properties?.id;
        if (id) pick.current?.(id);
      });
      m.on("mouseenter", "marks", () => (m.getCanvas().style.cursor = "pointer"));
      m.on("mouseleave", "marks", () => (m.getCanvas().style.cursor = ""));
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
    const at = new Map<string, Pos>();
    const point = (id: string, icon: string, pos: Pos, z: number) => {
      at.set(id, pos);
      return { type: "Feature" as const, properties: { id, icon, z }, geometry: { type: "Point" as const, coordinates: pos } };
    };
    const live = items.filter((r) => r.status !== "done");
    const done = items.filter((r) => r.status === "done").slice(0, 30);
    const reqs = item ? live.filter((r) => r.kind === "need" && r.item === item) : [...live, ...done];
    const features = [
      ...reqs.map((r) => point(r.id, markOf(r), [r.lng, r.lat], r.status === "done" ? 0 : 1)),
      ...(item ? [] : (alerts ?? []).map((a) => point(`alert:${a.id}`, a.slots === undefined ? "alert" : "drive", where(a.area, a.city), 2))),
      ...ngos.filter((n) => !item || n.drop.takes.includes(item)).map((n) => point(`drop:${n.id}`, "drop", [n.drop.lng, n.drop.lat], 3)),
    ];
    spots.current = at;
    (map?.getSource("reqs") as GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features });
  }, [map, items, alerts, ngos, item]);

  useEffect(() => {
    if (!map) return;
    map.setFilter("sel", ["==", ["get", "id"], selected ?? ""]);
    const at = selected ? spots.current.get(selected) : undefined;
    if (at) map.easeTo({ center: at, zoom: Math.max(map.getZoom(), 12), duration: 700 });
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
    <div data-no-swipe className={clsx("relative overflow-hidden border border-fg/15 bg-deep", className)}>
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
