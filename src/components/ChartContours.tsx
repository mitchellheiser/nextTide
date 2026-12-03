// Hero background drawn like a nautical chart.
//
// Uses real Gold Coast topography and bathymetry from
// src/content/gold-coast-topo.json (generate it with `npm run topo`).
// If that file is still the placeholder, it falls back to generated contours.

import topoData from "@/content/gold-coast-topo.json";
import { site } from "@/content/site";

type Topo = {
  width: number;
  height: number;
  land: string;
  shoal: string;
  levels: { value: number; order: number; paths: string[] }[];
  soundings: { x: number; y: number; v: string }[];
  marker: { x: number; y: number };
};

const topo = topoData as unknown as Topo;

// Monochrome chart: white linework on black so the contours read clearly.
const LINE = "#ffffff";
const TINT = "#1a1a1a";
// Brighter magenta so the annotation stays legible on the dark chart
const NOTE = "#f062ad";

function Annotation({ x, y }: { x: number; y: number }) {
  // Magenta chart note with a leader line, the way a navigator marks a position.
  const lx = x + 70;
  const ly = y - 80;
  return (
    <g color={NOTE} fill="currentColor">
      <circle cx={x} cy={y} r="4" />
      <circle cx={x} cy={y} r="9" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d={`M${x + 6} ${y - 7} L${lx} ${ly} H${lx + 40}`} fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text x={lx + 48} y={ly - 4} fontSize="15" fontStyle="italic" fontFamily="var(--font-sans)">
        {site.location}
      </text>
      <text x={lx + 48} y={ly + 16} fontSize="15" fontStyle="italic" fontFamily="var(--font-sans)">
        {site.coords}
      </text>
    </g>
  );
}

function Soundings({ items }: { items: Topo["soundings"] }) {
  return (
    <g fill={LINE} fillOpacity="0.55" fontStyle="italic" fontSize="14" fontFamily="var(--font-sans)">
      {items.map((s) => (
        <text key={`${s.x}-${s.y}`} x={s.x} y={s.y}>
          {s.v}
        </text>
      ))}
    </g>
  );
}

function RealChart() {
  const { width: w, height: h } = topo;
  const isIndex = (v: number) => v === 0 || v % 500 === 0 || v === -50 || v === -100;

  return (
    <svg
      // Inset by 2 units so any edge artefacts sit just outside the frame
      viewBox={`2 2 ${w - 4} ${h - 4}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {topo.shoal && <path d={topo.shoal} fill={TINT} fillRule="evenodd" className="topo-fill" />}

      <defs>
        {/* Soft-edged band that sweeps across the chart; it masks the shine layer below */}
        <linearGradient id="shine-band" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="shine-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
          <g transform={`rotate(18 ${w / 2} ${h / 2})`}>
            <rect className="shine-band" x={-w * 0.4} y={-h} width={w * 0.3} height={h * 3} fill="url(#shine-band)" />
          </g>
        </mask>
      </defs>

      {topo.levels.map((level) => {
        const coast = level.value === 0;
        return (
          <g
            key={level.value}
            fill="none"
            stroke={LINE}
            strokeOpacity={coast ? 0.7 : 0.45}
            strokeWidth={coast ? 1.1 : isIndex(level.value) ? 1.2 : 0.9}
            strokeLinejoin="round"
          >
            {level.paths.map((d, i) => (
              <path
                key={i}
                d={d}
                pathLength={1}
                className="contour"
                style={{ animationDelay: `${150 + level.order * 120}ms` }}
              />
            ))}
          </g>
        );
      })}

      {/* Shine: a darker, heavier copy of the linework, revealed only where the band passes */}
      <g
        mask="url(#shine-mask)"
        className="contour-shine"
        fill="none"
        stroke={LINE}
        strokeLinejoin="round"
      >
        {topo.levels.map((level) => (
          <g key={level.value} strokeWidth={isIndex(level.value) ? 1.8 : 1.5}>
            {level.paths.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        ))}
      </g>

      <Soundings items={topo.soundings} />
      <Annotation x={topo.marker.x} y={topo.marker.y} />
    </svg>
  );
}

/* ---------- Fallback: generated contours ---------- */

type Pt = [number, number];

function blob(cx: number, cy: number, r: number, seed: number, stretch = 1.6): string {
  const pts: Pt[] = [];
  const n = 72;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const wobble =
      1 + 0.09 * Math.sin(3 * t + seed) + 0.05 * Math.sin(5 * t + seed * 1.7) + 0.03 * Math.sin(9 * t + seed * 0.6);
    pts.push([cx + Math.cos(t) * r * stretch * wobble, cy + Math.sin(t) * r * wobble]);
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

const fallbackSoundings = [
  { x: 120, y: 90, v: "4" }, { x: 260, y: 150, v: "7" }, { x: 410, y: 70, v: "6" },
  { x: 980, y: 120, v: "12" }, { x: 1120, y: 210, v: "15" }, { x: 1060, y: 470, v: "18" },
  { x: 1180, y: 560, v: "21" }, { x: 880, y: 600, v: "16" }, { x: 640, y: 640, v: "11" },
  { x: 300, y: 600, v: "8" }, { x: 160, y: 470, v: "5" }, { x: 1250, y: 380, v: "24" },
];

function FallbackChart() {
  const cx = 900, cy = 330;
  const rings = [40, 78, 120, 165, 214, 268, 326];
  return (
    <svg viewBox="0 0 1300 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <path d={blob(cx, cy, 120, 2.1)} fill={TINT} />
      {rings.map((r, i) => (
        <path
          key={r}
          d={blob(cx, cy, r, 2.1 + i * 0.18)}
          fill="none"
          stroke={LINE}
          strokeOpacity={0.7}
          strokeWidth={i % 3 === 0 ? 1.4 : 0.8}
          pathLength={1}
          className="contour"
          style={{ animationDelay: `${i * 140}ms` }}
        />
      ))}
      <Soundings items={fallbackSoundings} />
      <Annotation x={1000} y={180} />
    </svg>
  );
}

export default function ChartContours() {
  return topo.levels.length > 0 ? <RealChart /> : <FallbackChart />;
}
