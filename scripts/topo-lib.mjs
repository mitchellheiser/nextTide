// Pure helpers for generate-topo.mjs (no network, no dependencies).

/** Web Mercator: lon/lat -> global pixel coords at zoom z (256px tiles). */
export function lonLatToPixel(lon, lat, z) {
  const scale = 256 * 2 ** z;
  const x = ((lon + 180) / 360) * scale;
  const s = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * scale;
  return [x, y];
}

/** Mapzen/AWS Terrarium PNG encoding -> metres. Negative = below sea level. */
export function terrariumToMetres(r, g, b) {
  return r * 256 + g + b / 256 - 32768;
}

/** Separable box blur, in place-safe (returns a new array). Smooths blocky DEM steps. */
export function boxBlur(values, w, h, radius = 1, passes = 2) {
  let src = Float64Array.from(values);
  let dst = new Float64Array(src.length);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0, n = 0;
        for (let k = -radius; k <= radius; k++) {
          const xx = x + k;
          if (xx >= 0 && xx < w) { sum += src[y * w + xx]; n++; }
        }
        dst[y * w + x] = sum / n;
      }
    }
    [src, dst] = [dst, src];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0, n = 0;
        for (let k = -radius; k <= radius; k++) {
          const yy = y + k;
          if (yy >= 0 && yy < h) { sum += src[yy * w + x]; n++; }
        }
        dst[y * w + x] = sum / n;
      }
    }
    [src, dst] = [dst, src];
  }
  return src;
}

/**
 * Contour rings close along the edge of the grid. For stroked lines we only
 * want the real isoline, so drop segments that run along the frame and return
 * the remaining open polylines.
 */
export function splitRingAtBorder(ring, w, h, eps = 0.6) {
  const onBorder = ([x, y]) => x <= eps || y <= eps || x >= w - eps || y >= h - eps;
  const n = ring.length - 1; // d3 rings repeat the first point at the end
  if (n < 2) return [];
  const keep = [];
  for (let i = 0; i < n; i++) keep.push(!(onBorder(ring[i]) && onBorder(ring[i + 1])));
  if (keep.every(Boolean)) return [ring];

  // Start walking just after a dropped segment so runs don't wrap.
  const start = keep.indexOf(false) + 1;
  const lines = [];
  let current = null;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    if (keep[i]) {
      if (!current) current = [ring[i]];
      current.push(ring[(i + 1) % n]);
    } else if (current) {
      lines.push(current);
      current = null;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** Ramer–Douglas–Peucker simplification. */
export function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const sq = tolerance * tolerance;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const dx = bx - ax, dy = by - ay;
    const len = dx * dx + dy * dy;
    let maxD = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = points[i];
      let t = len ? ((px - ax) * dx + (py - ay) * dy) / len : 0;
      t = Math.max(0, Math.min(1, t));
      const ex = ax + t * dx - px, ey = ay + t * dy - py;
      const d = ex * ex + ey * ey;
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (maxD > sq && idx > -1) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

export function polylineLength(points) {
  let L = 0;
  for (let i = 1; i < points.length; i++) {
    L += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }
  return L;
}

export function toPathD(points, closed = false) {
  const f = (v) => (Math.round(v * 10) / 10).toString();
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 1; i < points.length; i++) d += `L${f(points[i][0])} ${f(points[i][1])}`;
  return closed ? d + "Z" : d;
}

/** Small deterministic PRNG so soundings land in the same place every run. */
export function mulberry32(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
