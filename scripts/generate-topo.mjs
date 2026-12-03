// Generates real Gold Coast topography + bathymetry contours for the hero.
//
//   npm run topo
//
// Downloads elevation tiles (AWS Terrain Tiles, Terrarium format: SRTM on land,
// ETOPO/GEBCO-derived depths offshore), traces contours with d3-contour and
// writes src/content/gold-coast-topo.json. Run once; commit the JSON.
// Tweak the CONFIG below and re-run to reframe the map.

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { contours } from "d3-contour";
import { PNG } from "pngjs";
import {
  lonLatToPixel, terrariumToMetres, boxBlur, splitRingAtBorder,
  simplify, polylineLength, toPathD, mulberry32,
} from "./topo-lib.mjs";

const CONFIG = {
  // West: Tamborine / Springbrook hinterland. East: past the continental shelf.
  bbox: { west: 152.95, east: 153.75, north: -27.8, south: -28.2 },
  zoom: Number(process.env.TOPO_ZOOM ?? 11), // 12 = more detail, bigger file
  outputWidth: 1300, // SVG viewBox width
  landLevels: [0, 25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100],
  seaLevels: [-10, -20, -30, -40, -50, -75, -100, -150, -200],
  marker: { name: "Surfers Paradise", lon: 153.43, lat: -28.0027 },
  simplifyTolerance: 0.6, // in viewBox units
  minLineLength: 14, // drop tiny contour fragments (viewBox units)
  soundingCount: 16,
};

const TILE_URL = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const OUT = fileURLToPath(new URL("../src/content/gold-coast-topo.json", import.meta.url));

async function fetchTile(z, x, y) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(TILE_URL(z, x, y));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return PNG.sync.read(Buffer.from(await res.arrayBuffer()));
    } catch (err) {
      if (attempt === 3) throw new Error(`Tile ${z}/${x}/${y} failed: ${err.message}`);
    }
  }
}

async function main() {
  const { bbox, zoom: z } = CONFIG;
  const [px0, py0] = lonLatToPixel(bbox.west, bbox.north, z);
  const [px1, py1] = lonLatToPixel(bbox.east, bbox.south, z);
  const tx0 = Math.floor(px0 / 256), tx1 = Math.floor(px1 / 256);
  const ty0 = Math.floor(py0 / 256), ty1 = Math.floor(py1 / 256);
  const cols = tx1 - tx0 + 1, rows = ty1 - ty0 + 1;
  console.log(`Fetching ${cols * rows} tiles at zoom ${z}…`);

  // Mosaic all tiles into one elevation grid
  const MW = cols * 256, MH = rows * 256;
  const mosaic = new Float64Array(MW * MH);
  const jobs = [];
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) jobs.push([tx, ty]);
  const queue = [...jobs];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (queue.length) {
        const [tx, ty] = queue.shift();
        const png = await fetchTile(z, tx, ty);
        const ox = (tx - tx0) * 256, oy = (ty - ty0) * 256;
        for (let y = 0; y < 256; y++) {
          for (let x = 0; x < 256; x++) {
            const i = (y * 256 + x) * 4;
            mosaic[(oy + y) * MW + ox + x] = terrariumToMetres(png.data[i], png.data[i + 1], png.data[i + 2]);
          }
        }
      }
    }),
  );

  // Crop to the exact bbox
  const cx = Math.floor(px0) - tx0 * 256, cy = Math.floor(py0) - ty0 * 256;
  const w = Math.ceil(px1 - px0), h = Math.ceil(py1 - py0);
  let grid = new Float64Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) grid[y * w + x] = mosaic[(cy + y) * MW + cx + x];
  grid = boxBlur(grid, w, h, 1, 2);

  const s = CONFIG.outputWidth / w;
  const outW = CONFIG.outputWidth, outH = Math.round(h * s);
  const scale = (pts) => pts.map(([x, y]) => [x * s, y * s]);
  const gen = contours().size([w, h]).smooth(true);

  // Stroked isolines, with frame-edge segments removed
  const linesFor = (value) => {
    const [geom] = gen.thresholds([value])(grid);
    const parts = [];
    for (const polygon of geom.coordinates) {
      for (const ring of polygon) {
        for (const line of splitRingAtBorder(ring, w, h)) {
          const pts = simplify(scale(line), CONFIG.simplifyTolerance);
          if (pts.length > 2 && polylineLength(pts) >= CONFIG.minLineLength) parts.push(toPathD(pts));
        }
      }
    }
    // One string per line, so each draws in fully with pathLength="1"
    return parts;
  };

  // Filled areas (land, shoal water), closed along the frame
  const fillFor = (value) => {
    const [geom] = gen.thresholds([value])(grid);
    const parts = [];
    for (const polygon of geom.coordinates) {
      for (const ring of polygon) {
        const pts = simplify(scale(ring), CONFIG.simplifyTolerance);
        if (pts.length > 3 && polylineLength(pts) >= CONFIG.minLineLength) parts.push(toPathD(pts, true));
      }
    }
    return parts.join("");
  };

  // Draw order radiates out from the coastline: up the hills and out to sea
  const levels = [
    ...CONFIG.landLevels.map((value, i) => ({ value, order: i })),
    ...CONFIG.seaLevels.map((value, i) => ({ value, order: i + 1 })),
  ]
    .map((l) => ({ ...l, paths: linesFor(l.value) }))
    .filter((l) => l.paths.length);

  // Marker
  const [mx, my] = lonLatToPixel(CONFIG.marker.lon, CONFIG.marker.lat, z);
  const marker = { x: +((mx - px0) * s).toFixed(1), y: +((my - py0) * s).toFixed(1) };

  // Depth soundings: one jittered sample per cell, water only, clear of the label
  const rand = mulberry32(28);
  const soundings = [];
  const colsS = 6, rowsS = Math.ceil(CONFIG.soundingCount / 3);
  for (let r = 0; r < rowsS; r++) {
    for (let c = 0; c < colsS; c++) {
      const gx = Math.floor(((c + 0.15 + rand() * 0.7) / colsS) * w);
      const gy = Math.floor(((r + 0.15 + rand() * 0.7) / rowsS) * h);
      const depth = grid[gy * w + gx];
      if (depth > -5) continue;
      const x = gx * s, y = gy * s;
      const nearLabel = x > marker.x - 20 && x < marker.x + 360 && y > marker.y - 190 && y < marker.y + 20;
      if (nearLabel) continue;
      soundings.push({ x: Math.round(x), y: Math.round(y), v: String(Math.round(-depth)) });
    }
  }

  const data = {
    source: "AWS Terrain Tiles (Terrarium): SRTM, ETOPO1/GEBCO and others",
    bbox,
    zoom: z,
    width: outW,
    height: outH,
    land: fillFor(0),
    shoal: fillFor(-20),
    levels,
    soundings: soundings.slice(0, CONFIG.soundingCount),
    marker,
  };

  const json = JSON.stringify(data);
  await writeFile(OUT, json);
  console.log(`Wrote ${OUT} (${(json.length / 1024).toFixed(0)} KB, ${levels.length} contour levels, ${data.soundings.length} soundings)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
