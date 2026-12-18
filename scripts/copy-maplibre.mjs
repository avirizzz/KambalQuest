// MapLibre loads its worker by URL; serve it from /public so bundlers cannot break the path.
import { cpSync, mkdirSync } from "node:fs";

const from = "node_modules/maplibre-gl/dist";
const to = "public/maplibre";
mkdirSync(to, { recursive: true });
for (const f of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"]) cpSync(`${from}/${f}`, `${to}/${f}`);
