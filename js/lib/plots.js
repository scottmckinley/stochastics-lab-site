// Plotly loader and shared plot styling.

let plotlyPromise = null;

// Loads the vendored Plotly bundle once; resolves to window.Plotly.
export function loadPlotly() {
  if (window.Plotly) return Promise.resolve(window.Plotly);
  if (!plotlyPromise) {
    plotlyPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = new URL('../vendor/plotly-cartesian.min.js', import.meta.url).href;
      s.onload = () => resolve(window.Plotly);
      s.onerror = () => reject(new Error('Could not load Plotly'));
      document.head.append(s);
    });
  }
  return plotlyPromise;
}

// Colors used in the original app
export const COLORS = {
  steelblue: '#4682b4',
  coral: '#ff7f50',
  seagreen: '#3cb371',
  goldenrod: '#cd9b1d',
  red: '#ff0000',
};

export const baseLayout = (extra = {}) => ({
  font: { family: '"Helvetica Neue", Helvetica, Arial, sans-serif', size: 12, color: '#333' },
  paper_bgcolor: 'rgba(0,0,0,0)',
  plot_bgcolor: 'rgba(0,0,0,0)',
  margin: { l: 55, r: 20, t: 40, b: 45 },
  showlegend: false,
  ...extra,
});

export const axisStyle = (extra = {}) => ({
  gridcolor: '#e5e5e5',
  zeroline: false,
  linecolor: '#ccc',
  ...extra,
});

export const plotConfig = { responsive: true, displaylogo: false, modeBarButtonsToRemove: ['lasso2d', 'select2d'] };

// Histogram bins: unit-width bins centered on integers for integer data,
// otherwise `nbins` equal bins over [lo, hi].
export function binsFor(values, [lo, hi], nbins) {
  const isInt = values.every((v) => v === Math.floor(v));
  if (isInt) return { start: lo - 0.5, end: hi + 0.5, size: 1 };
  const size = (hi - lo) / nbins || 1;
  return { start: lo, end: hi + size * 1e-9, size };
}

// Histogram bins for data analysis (One-sample, Two-sample): one bin per value
// for whole numbers over a narrow range; otherwise 10–30 equal bins (edges
// between whole numbers for integer data). Returns Plotly xbins.
export function dataBins(values) {
  let lo = Infinity, hi = -Infinity;
  for (const x of values) { if (x < lo) lo = x; if (x > hi) hi = x; }
  const isInt = values.every((x) => x === Math.floor(x));
  const nb = Math.min(30, Math.max(10, values.length / 10));
  return isInt && hi - lo <= 50 ? { start: lo - 0.5, end: hi + 0.5, size: 1 }
    : isInt ? { start: lo - 0.5, end: hi + 0.5, size: Math.ceil((hi - lo + 1) / nb) }
    : { start: lo, end: hi + (hi - lo) * 1e-9, size: (hi - lo) / nb || 1 };
}
