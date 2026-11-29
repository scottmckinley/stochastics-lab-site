// Shared t-test pieces for the Analysis tools (One-sample, Two-sample):
// p-values, confidence intervals that match the alternative, the null
// hypothesis distribution plot and the confidence-interval number line.

import { el, placeholder } from './ui.js';
import { round } from './stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig } from './plots.js';
import { pt, dt, qt } from '../vendor/stdlib.js';

export const P_RED = '#b2182b'; // p-value shading and the H0 marker
const T_MAX = 12;               // widest t axis drawn; larger statistics are marked at the edge

export const ALTERNATIVES = [
  { value: 'two.sided', label: 'Two-sided (≠)' },
  { value: 'greater', label: 'One-sided (>)' },
  { value: 'less', label: 'One-sided (<)' },
];

export const fmtP = (p) => (!Number.isFinite(p) ? 'NA' : p < 0.0001 ? '< 0.0001' : round(p));
export const pct = (a) => `${+((1 - a) * 100).toFixed(1)}%`;

// p-value of a t statistic for the alternative 'two.sided' | 'greater' | 'less'
export const tPValue = (t, df, alt) =>
  alt === 'two.sided' ? 2 * pt(-Math.abs(t), df) : alt === 'greater' ? 1 - pt(t, df) : pt(t, df);

// Confidence interval at level 1 − α that matches the test: two-sided for ≠,
// a lower bound for >, an upper bound for <. Returns [lo, hi] (±Infinity for
// the open end of a bound).
export function tInterval(est, se, df, alpha, alt) {
  if (alt === 'two.sided') {
    const q = qt(1 - alpha / 2, df);
    return [est - q * se, est + q * se];
  }
  const q = qt(1 - alpha, df);
  return alt === 'greater' ? [est - q * se, Infinity] : [-Infinity, est + q * se];
}

// "the 95% confidence interval for μ is (a, b)" / "the 95% one-sided confidence bound is μ > a"
export function intervalPhrase(alpha, alt, [lo, hi], param) {
  const lvl = pct(alpha);
  return alt === 'two.sided' ? `the ${lvl} confidence interval for ${param} is (${round(lo)}, ${round(hi)})`
    : alt === 'greater' ? `the ${lvl} one-sided confidence bound is ${param} > ${round(lo)}`
      : `the ${lvl} one-sided confidence bound is ${param} < ${round(hi)}`;
}

const reset = (plot, caption, msg) => {
  window.Plotly?.purge(plot);
  plot.replaceChildren(placeholder(msg));
  caption?.replaceChildren();
};

// The t distribution the test statistic follows if H0 is true, with the
// observed t marked and the p-value region shaded, plus a two-sentence caption.
//   h0Text: e.g. "μ = 0.2" or "mean of D1 − mean of D2 = 0"
//   approximate: true for Welch's test, whose t distribution is approximate
export async function drawNullDistribution(plot, caption, { t, df, p, alt, h0Text, approximate = false }) {
  if (!Number.isFinite(t) || !Number.isFinite(df)) {
    reset(plot, caption, 'The test statistic can’t be computed for these data (e.g. the values have no spread).');
    return;
  }
  await loadPlotly();
  if (!plot.classList.contains('js-plotly-plot')) plot.replaceChildren();
  const lim = Math.min(T_MAX, Math.max(4, Math.abs(t) + 1));
  const N = 401;
  const xs = Array.from({ length: N }, (_, i) => -lim + (2 * lim * i) / (N - 1));
  // Tail regions: beyond t on the side(s) named by HA
  const at = Math.abs(t);
  const tails = alt === 'greater' ? [[t, lim]] : alt === 'less' ? [[-lim, t]] : [[-lim, -at], [at, lim]];
  const shade = tails.filter(([a, b]) => b > a).map(([a, b], k) => {
    const x = [a, ...xs.filter((v) => v > a && v < b), b];
    return {
      type: 'scatter', mode: 'lines', x, y: x.map((v) => dt(v, df)), fill: 'tozeroy',
      fillcolor: 'rgba(178,24,43,0.55)', line: { color: P_RED, width: 1 },
      hoverinfo: 'skip', showlegend: k === 0, name: 'p-value area',
    };
  });
  const peak = dt(0, df);
  const tShown = Math.max(-lim, Math.min(lim, t));
  const offScale = tShown !== t;
  window.Plotly.react(plot, [
    {
      type: 'scatter', mode: 'lines', x: xs, y: xs.map((x) => dt(x, df)), name: `t distribution, df = ${round(df, 2)}`,
      line: { color: COLORS.steelblue, width: 2.5 },
      hovertemplate: 't = %{x:.3f}<br>density %{y:.3f}<extra></extra>',
    },
    ...shade,
  ], baseLayout({
    margin: { l: 55, r: 20, t: 30, b: 45 },
    // Legend on the side away from the observed t, so the label never covers it
    showlegend: true,
    legend: t >= 0
      ? { x: 0.01, y: 0.98, xanchor: 'left', yanchor: 'top', bgcolor: 'rgba(255,255,255,0.7)' }
      : { x: 0.99, y: 0.98, xanchor: 'right', yanchor: 'top', bgcolor: 'rgba(255,255,255,0.7)' },
    xaxis: axisStyle({ title: { text: 't' }, range: [-lim, lim], zeroline: false }),
    yaxis: axisStyle({ title: { text: 'Density' }, range: [0, peak * 1.25] }),
    shapes: [{ type: 'line', x0: tShown, x1: tShown, y0: 0, y1: peak * 1.08, line: { color: '#222', width: 2, dash: 'dash' } }],
    annotations: [{
      x: tShown, y: peak * 1.08, text: `observed t = ${round(t, 3)}${offScale ? (t > 0 ? ' →' : ' ←') : ''}`,
      showarrow: false, yanchor: 'bottom',
      xanchor: tShown > lim * 0.6 ? 'right' : tShown < -lim * 0.6 ? 'left' : 'center', font: { size: 12 },
    }],
  }), plotConfig);

  const dir = alt === 'greater' ? `at or above ${round(t, 3)}` : alt === 'less' ? `at or below ${round(t, 3)}`
    : `at least ${round(at, 3)} away from 0 in either direction`;
  const pText = !Number.isFinite(p) ? 'NA' : p < 0.0001 ? 'less than 0.0001' : `${round(p)}`;
  const tiny = Number.isFinite(p) && p < 0.001 ? ' Here it is too small to see: the observed t is far out in the tail.' : '';
  caption.replaceChildren(
    el('p', {}, `If H₀ is true (${h0Text}), the test statistic follows ${approximate ? '(approximately) ' : ''}` +
      `a t distribution with ${round(df, 2)} degrees of freedom: the blue curve. ` +
      `The dashed line marks the observed t = ${round(t, 3)}${offScale ? ', which is off the scale shown' : ''}.`),
    el('p', {}, `The red area is the p-value, ${pText}: the probability, if H₀ is true, of a t-statistic ${dir}.${tiny}`));
}

// Number line centered at the H0 value: the estimate as a dot, its interval
// [lo, hi] as a bar (an arrow for an open end), H0 as a red dashed line.
export async function drawIntervalLine(plot, { est, lo, hi, h0, se, axisTitle, estLabel }) {
  if (![est, h0].every(Number.isFinite) || Number.isNaN(lo) || Number.isNaN(hi)) {
    reset(plot, null, 'The interval can’t be computed for these data.');
    return;
  }
  const far = Math.max(Math.abs(est - h0), ...[lo, hi].filter(Number.isFinite).map((v) => Math.abs(v - h0)))
    || 4 * (se || 0) || 1;
  const half = far * 1.2;
  const L = h0 - half, R = h0 + half;
  await loadPlotly();
  if (!plot.classList.contains('js-plotly-plot')) plot.replaceChildren();
  const ink = '#333';
  const ends = [lo, hi].filter(Number.isFinite);
  window.Plotly.react(plot, [
    { type: 'scatter', mode: 'lines', x: [Number.isFinite(lo) ? lo : L, Number.isFinite(hi) ? hi : R], y: [0, 0],
      line: { color: ink, width: 4 }, hoverinfo: 'skip', showlegend: false },
    // Open end of a one-sided bound: an arrowhead at the edge
    ...[[!Number.isFinite(lo), L, 'triangle-left'], [!Number.isFinite(hi), R, 'triangle-right']]
      .filter(([open]) => open).map(([, x, symbol]) => ({
        type: 'scatter', mode: 'markers', x: [x], y: [0], marker: { symbol, size: 14, color: ink },
        cliponaxis: false, hoverinfo: 'skip', showlegend: false,
      })),
    { type: 'scatter', mode: 'markers', x: ends, y: ends.map(() => 0),
      marker: { symbol: 'line-ns', size: 16, line: { width: 3, color: ink } },
      hovertemplate: 'bound %{x:.4f}<extra></extra>', showlegend: false },
    { type: 'scatter', mode: 'markers', x: [est], y: [0], marker: { size: 11, color: '#111' },
      hovertemplate: `${estLabel} = %{x:.4f}<extra></extra>`, showlegend: false },
  ], baseLayout({
    margin: { l: 25, r: 25, t: 30, b: 45 },
    xaxis: axisStyle({ title: { text: axisTitle }, range: [L, R], zeroline: false }),
    yaxis: { visible: false, range: [-1, 1.3], fixedrange: true },
    shapes: [{ type: 'line', x0: h0, x1: h0, y0: -0.9, y1: 1.0, line: { color: P_RED, width: 2, dash: 'dash' } }],
    annotations: [
      { x: h0, y: 1.0, text: `H₀: ${round(h0)}`, showarrow: false, yanchor: 'bottom', font: { size: 12, color: P_RED } },
      { x: est, y: 0.25, text: `${estLabel} = ${round(est)}`, showarrow: false, yanchor: 'bottom', font: { size: 12 } },
    ],
  }), plotConfig);
}

// "… which lies inside the interval: a plausible value, so the test does not reject H0 at α = 0.05."
export function verdictPhrase(h0, [lo, hi], alpha) {
  const inside = h0 >= lo && h0 <= hi;
  return `The red dashed line is the H₀ value, ${round(h0)}, which lies ${inside ? 'inside' : 'outside'} the interval: ` +
    `${inside ? 'a plausible value, so the test does not reject H₀' : 'not a plausible value, so the test rejects H₀'} at α = ${alpha}.`;
}
