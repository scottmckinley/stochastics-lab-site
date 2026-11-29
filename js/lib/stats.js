// Basic descriptive statistics used across modules.

export const finite = (v) => Array.from(v).filter(Number.isFinite);

export function mean(v) {
  let s = 0;
  for (const x of v) s += x;
  return s / v.length;
}

// Sample standard deviation (n − 1 denominator, like R's sd)
export function sd(v) {
  const n = v.length;
  if (n < 2) return NaN;
  const m = mean(v);
  let ss = 0;
  for (const x of v) ss += (x - m) ** 2;
  return Math.sqrt(ss / (n - 1));
}

export function median(v) {
  const s = Float64Array.from(v).sort();
  const n = s.length;
  if (!n) return NaN;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

export function extent(v) {
  let lo = Infinity, hi = -Infinity;
  for (const x of v) { if (x < lo) lo = x; if (x > hi) hi = x; }
  return [lo, hi];
}

export const round = (x, d = 4) => (Number.isFinite(x) ? +x.toFixed(d) : 'NA');

// Points for an empirical-CDF step plot (use Plotly line shape 'hv')
export function ecdfPoints(values) {
  const s = Float64Array.from(finite(values)).sort();
  const n = s.length;
  const x = [], y = [];
  if (!n) return { x, y };
  const pad = (s[n - 1] - s[0]) * 0.04 || 1;
  x.push(s[0] - pad); y.push(0);
  for (let i = 0; i < n; i++) { x.push(s[i]); y.push((i + 1) / n); }
  x.push(s[n - 1] + pad); y.push(1);
  return { x, y };
}

// Beeswarm layout: vertical offsets (in units of one dot diameter) so that
// dots of diameter `dotFrac` × (axis width) don't overlap.
export function beeswarmOffsets(values, [lo, hi], dotFrac = 0.008) {
  const d = (hi - lo) * dotFrac || 1;
  // Large inputs: stack dots in bins of one diameter (fast, looks the same)
  if (values.length > 1500) {
    // Fill each stack in random order so overlaid groups mix
    const counts = new Map();
    const out = new Float64Array(values.length);
    const order = Array.from(values.keys());
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    for (const i of order) {
      const b = Math.floor((values[i] - lo) / d);
      const k = counts.get(b) || 0;
      counts.set(b, k + 1);
      out[i] = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.87;
    }
    return out;
  }
  // Sort by value, breaking ties at random so overlaid groups mix in the stacks
  const jitter = Float64Array.from(values, () => Math.random());
  const order = Array.from(values.keys()).sort((a, b) => values[a] - values[b] || jitter[a] - jitter[b]);
  const y = new Float64Array(values.length);
  const placed = []; // {x, y} of recent points (sorted by x)
  const step = 0.87; // vertical spacing in diameters
  for (const i of order) {
    const xi = values[i];
    while (placed.length && placed[0].x < xi - d) placed.shift();
    let k = 0, yi = 0;
    for (;;) {
      yi = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step;
      const clash = placed.some((p) => Math.abs(p.y - yi) < step * 0.999 && Math.hypot((p.x - xi) / d, p.y - yi) < 1);
      if (!clash) break;
      k++;
    }
    y[i] = yi;
    placed.push({ x: xi, y: yi });
  }
  return y;
}

// Quantile with linear interpolation (R's default, type 7)
export function quantile(values, prob) {
  const s = Float64Array.from(values).sort();
  const n = s.length;
  if (!n) return NaN;
  const h = (n - 1) * prob;
  const lo = Math.floor(h), hi = Math.ceil(h);
  return s[lo] + (h - lo) * (s[hi] - s[lo]);
}

// Saves rows (array of arrays, first row = header) as a CSV download
export function downloadCSV(filename, rows) {
  const text = rows.map((r) => r.join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
