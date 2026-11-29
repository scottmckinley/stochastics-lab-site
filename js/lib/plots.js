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
