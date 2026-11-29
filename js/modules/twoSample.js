// Two-sample analysis (port of server_two_sample.R / ui_two_sample.R).
// Compares two groups of numbers from one file, either two numeric columns or
// one column split by a column of categories (e.g. Division = D1 / D2): data
// points, histograms / violin / box plot, empirical CDFs, summaries and
// Welch's two-sample t-test.

import { el, well, actionButton, placeholder, numericInput, selectInput, radioButtons } from '../lib/ui.js';
import { dataSource, columnPicker, dataPreview, rowNumbers, groupPicker, splitByGroup, analysisColumns } from '../lib/dataUpload.js';
import { mean, sd, median, round, ecdfPoints, beeswarmOffsets } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig, dataBins } from '../lib/plots.js';
import { pt, dt, qt } from '../vendor/stdlib.js';

const ALTERNATIVES = [
  { value: 'two.sided', label: 'Two-sided (≠)' },
  { value: 'greater', label: 'One-sided (>)' },
  { value: 'less', label: 'One-sided (<)' },
];
const FILL = [COLORS.steelblue, COLORS.coral];
const P_RED = '#b2182b'; // p-value shading on the null distribution
const T_MAX = 12;        // widest t axis drawn; larger statistics are marked at the edge
const fmtP = (p) => (!Number.isFinite(p) ? 'NA' : p < 0.0001 ? '< 0.0001' : round(p));

// Welch's two-sample t-test of H0: mean1 − mean2 = d0 (as R's t.test)
export function welch(a, b, d0, alt) {
  const v1 = sd(a) ** 2 / a.length, v2 = sd(b) ** 2 / b.length;
  const se = Math.sqrt(v1 + v2);
  const t = (mean(a) - mean(b) - d0) / se;
  const df = (v1 + v2) ** 2 / (v1 ** 2 / (a.length - 1) + v2 ** 2 / (b.length - 1));
  const p = alt === 'two.sided' ? 2 * pt(-Math.abs(t), df) : alt === 'greater' ? 1 - pt(t, df) : pt(t, df);
  return { t, df, p, est: mean(a) - mean(b), se };
}

// Confidence interval for μ1 − μ2 at level 1 − α that matches the test:
// two-sided for ≠, a lower bound for >, an upper bound for <
export function diffInterval({ est, se, df }, alpha, alt) {
  if (alt === 'two.sided') {
    const q = qt(1 - alpha / 2, df);
    return [est - q * se, est + q * se];
  }
  const q = qt(1 - alpha, df);
  return alt === 'greater' ? [est - q * se, Infinity] : [-Infinity, est + q * se];
}

// Values of a column, plus how many entries are missing. Blank cells after the
// column's last value don't count: they just mean this column is shorter than
// others in the file (e.g. two groups of different sizes side by side).
function columnData(col) {
  const nums = rowNumbers(col);
  let last = nums.length - 1;
  while (last >= 0 && !Number.isFinite(nums[last])) last--;
  const values = nums.filter(Number.isFinite);
  return { name: col.name, values, missing: last + 1 - values.length };
}

export function mountTwoSample(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const mode = radioButtons('Compare:', [
    { value: 'columns', label: 'Two columns' },
    { value: 'groups', label: 'One column split by a group column' },
  ], 'columns');
  const colOne = columnPicker('Select Column 1:');
  const colTwo = columnPicker('Select Column 2:');
  const columnsBox = el('div', {}, colOne.node, colTwo.node);
  const groups = groupPicker({ onChange: () => analyzed && analyze() });
  const groupsBox = groups.node;
  const showMode = () => {
    const g = mode.get() === 'groups';
    columnsBox.hidden = g;
    groupsBox.hidden = !g;
    pairedNote.hidden = g;
  };
  const source = dataSource({ tool: 'twoSample', onLoad: (data) => {
    const numeric = analysisColumns(data);
    const d = data?.defaults.twoSample || {};
    colOne.update(data, d.one ?? numeric[0]);
    colTwo.update(data, d.two ?? numeric[1]);
    groups.update(data, d);
    // Start in the example's mode; for other files, split by groups when the
    // file has a column of categories
    if (data) mode.set(d.mode ?? (groups.hasGroups() ? 'groups' : 'columns'));
    showMode();
    preview.replaceChildren(data ? dataPreview(data) : placeholder('Choose a CSV file to see its first rows.'));
    if (analyzed) analyze();
  } });
  const plotType = radioButtons('Plot Type:', [
    { value: 'histogram', label: 'Two Histograms' },
    { value: 'violin', label: 'Violin Plot' },
    { value: 'boxplot', label: 'Box-and-Whisker' },
  ], 'histogram');
  const h0Note = el('p', { class: 'small text-muted', style: 'margin-bottom:0.5rem' }, 'H₀: mean of Column 1 − mean of Column 2 = the difference below.');
  const analyzeBtn = actionButton('Analyze!', () => { analyzed = true; analyze(); });
  const h0 = numericInput('Difference H<sub>0</sub>:', 0, { step: 0.1 });
  const alt = selectInput('Form of H<sub>A</sub>:', ALTERNATIVES, 'two.sided');
  const alpha = numericInput('Significance Level:', 0.05, { min: 0.001, max: 0.5, step: 0.01 });

  const side = well('Data Upload', null, source.node, mode.node, columnsBox, groupsBox, plotType.node, analyzeBtn,
    el('hr'), el('h5', {}, 'Comparison of Means'),
    h0Note,
    h0.node, alt.node, alpha.node);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const swarmPlot = el('div', { style: 'height:320px' });
  const diffPlot = el('div', { style: 'height:170px' });
  const diffCaption = el('div', { class: 'null-caption' });
  const diffHead = el('h5', { class: 'diff-head' }, 'Difference of Means Confidence Interval');
  const mainPlot = el('div', { style: 'height:450px' });
  const ecdfPlot = el('div', { style: 'height:320px' });
  const plots = [swarmPlot, mainPlot, ecdfPlot];
  plots.forEach((p) => p.append(placeholder('Choose two columns, then press “Analyze!”.')));
  const stats1 = el('div'), stats2 = el('div'), testTable = el('div');
  const pairedNote = el('p', { class: 'small text-muted', style: 'margin-top:0.5rem' },
    'This test treats the two columns as independent groups. If both columns measure the same rows ' +
    '(e.g. each team’s kill % and error %, or before-and-after scores), the data are paired.');
  const head1 = el('h5', { style: 'text-align:center; font-weight:bold' }, 'Column 1');
  const head2 = el('h5', { style: 'text-align:center; font-weight:bold' }, 'Column 2');
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' }, placeholder('Choose a CSV file to see its first rows.'));
  const nullPlot = el('div', { style: 'height:320px' }, placeholder('Choose two groups, then press “Analyze!”.'));
  const nullCaption = el('div', { class: 'null-caption' });
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Data Points', null, swarmPlot, diffHead, diffPlot, diffCaption),
    well('Visualization', null, mainPlot),
    well('Empirical CDF', null, ecdfPlot),
    well('Summary Statistics', null, el('div', { class: 'grid' },
      el('div', { class: 'g-col-12 g-col-md-4' }, head1, stats1),
      el('div', { class: 'g-col-12 g-col-md-4' }, head2, stats2),
      el('div', { class: 'g-col-12 g-col-md-4' }, el('h5', { style: 'text-align:center; font-weight:bold' }, 'Two-Sample t-Test'), testTable, pairedNote))),
    well('Null Hypothesis Distribution', null, nullPlot, nullCaption),
    well('Data Preview (first 10 rows)', null, preview));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));
  showMode();

  // Results appear after the first "Analyze!", then follow the inputs
  let analyzed = false;
  [colOne.input, colTwo.input].forEach((i) => i.addEventListener('change', () => analyzed && analyze()));
  plotType.onChange(() => analyzed && analyze());
  mode.onChange(() => { showMode(); if (analyzed) analyze(); });
  h0.input.addEventListener('input', () => analyzed && test());
  // α sets the confidence level of every interval, so redraw everything
  alpha.input.addEventListener('input', () => analyzed && analyze());
  alt.input.addEventListener('change', () => analyzed && test());

  let samples = null;
  // Significance level for the intervals (0.05 if the box isn't a valid α)
  const level = () => { const a = alpha.get(); return a > 0 && a < 1 ? a : 0.05; };
  const pct = (a) => `${+((1 - a) * 100).toFixed(1)}%`;
  const table = (rows) => el('table', { class: 'lab-table', style: 'width:100%' },
    el('thead', {}, el('tr', {}, el('th', {}, 'Statistic'), el('th', {}, 'Value'))),
    el('tbody', {}, ...rows.map(([a, b]) => el('tr', {}, el('td', { html: a }), el('td', {}, b)))));

  function test() {
    if (!samples) return;
    const [a, b] = samples;
    if (a.values.length < 2 || b.values.length < 2) {
      testTable.replaceChildren(el('p', { class: 'text-muted' }, 'Each column needs at least 2 values.'));
      return;
    }
    const d0 = h0.get();
    const w = welch(a.values, b.values, Number.isFinite(d0) ? d0 : NaN, alt.get());
    const { t, df, p } = w;
    const a0 = alpha.get();
    const rows = [['t-statistic', round(t)], ['Degrees of Freedom', round(df, 2)], ['p-value', fmtP(p)]];
    if (Number.isFinite(p) && a0 > 0 && a0 < 1) {
      rows.push([`Decision at α = ${a0}`, p < a0 ? 'Reject H₀' : 'Do not reject H₀']);
    }
    testTable.replaceChildren(table(rows));
    drawNull({ t, df, p, d0, alt: alt.get(), names: [a.name, b.name] });
    drawDiff(w, d0, [a.name, b.name]);
  }

  // Number line centered at the H0 difference: x̄1 − x̄2 with its interval
  async function drawDiff(w, d0, [n1, n2]) {
    if (!Number.isFinite(w.est) || !Number.isFinite(w.se) || !Number.isFinite(w.df) || !Number.isFinite(d0)) {
      window.Plotly?.purge(diffPlot);
      diffPlot.replaceChildren(placeholder('The interval can’t be computed for these data.'));
      diffCaption.replaceChildren();
      return;
    }
    const a = level(), side = alt.get();
    const [lo, hi] = diffInterval(w, a, side);
    const far = Math.max(Math.abs(w.est - d0), ...[lo, hi].filter(Number.isFinite).map((v) => Math.abs(v - d0))) || 4 * w.se || 1;
    const half = far * 1.2;
    const L = d0 - half, R = d0 + half;
    const x0 = Number.isFinite(lo) ? lo : L, x1 = Number.isFinite(hi) ? hi : R;
    await loadPlotly();
    if (!diffPlot.classList.contains('js-plotly-plot')) diffPlot.replaceChildren();
    const ink = '#333';
    const traces = [
      { type: 'scatter', mode: 'lines', x: [x0, x1], y: [0, 0], line: { color: ink, width: 4 }, hoverinfo: 'skip', showlegend: false },
      // Open-ended side of a one-sided bound: an arrowhead at the edge
      ...[[!Number.isFinite(lo), L, 'triangle-left'], [!Number.isFinite(hi), R, 'triangle-right']]
        .filter(([open]) => open).map(([, x, symbol]) => ({
          type: 'scatter', mode: 'markers', x: [x], y: [0], marker: { symbol, size: 14, color: ink }, cliponaxis: false, hoverinfo: 'skip', showlegend: false,
        })),
      // End caps on finite ends
      { type: 'scatter', mode: 'markers', x: [lo, hi].filter(Number.isFinite), y: [lo, hi].filter(Number.isFinite).map(() => 0),
        marker: { symbol: 'line-ns', size: 16, line: { width: 3, color: ink } }, hovertemplate: 'bound %{x:.4f}<extra></extra>', showlegend: false },
      { type: 'scatter', mode: 'markers', x: [w.est], y: [0], marker: { size: 11, color: '#111' },
        hovertemplate: `x̄₁ − x̄₂ = %{x:.4f}<extra></extra>`, showlegend: false },
    ];
    window.Plotly.react(diffPlot, traces, baseLayout({
      margin: { l: 25, r: 25, t: 30, b: 45 },
      xaxis: axisStyle({ title: { text: `difference of means (${n1} − ${n2})` }, range: [L, R], zeroline: false }),
      yaxis: { visible: false, range: [-1, 1.3], fixedrange: true },
      shapes: [{ type: 'line', x0: d0, x1: d0, y0: -0.9, y1: 1.0, line: { color: P_RED, width: 2, dash: 'dash' } }],
      annotations: [
        { x: d0, y: 1.0, text: `H₀: ${round(d0)}`, showarrow: false, yanchor: 'bottom', font: { size: 12, color: P_RED } },
        { x: w.est, y: 0.25, text: `x̄₁ − x̄₂ = ${round(w.est)}`, showarrow: false, yanchor: 'bottom', font: { size: 12 } },
      ],
    }), plotConfig);

    const lvl = pct(a);
    const interval = side === 'two.sided' ? `the ${lvl} confidence interval for μ₁ − μ₂ is (${round(lo)}, ${round(hi)})`
      : side === 'greater' ? `the ${lvl} one-sided confidence bound is μ₁ − μ₂ > ${round(lo)}`
        : `the ${lvl} one-sided confidence bound is μ₁ − μ₂ < ${round(hi)}`;
    const inside = d0 >= lo && d0 <= hi;
    diffCaption.replaceChildren(el('p', {},
      `Here μ₁ is the mean of ${n1} and μ₂ the mean of ${n2}. The dot is the observed difference x̄₁ − x̄₂ = ${round(w.est)}, ` +
      `and ${interval}, using Welch’s method for unpaired samples. The red dashed line is the H₀ value, ${round(d0)}, which lies ` +
      `${inside ? 'inside' : 'outside'} the interval: ` +
      `${inside ? 'a plausible value, so the test does not reject H₀' : 'not a plausible value, so the test rejects H₀'} at α = ${a}.`));
  }

  // The t distribution the test statistic follows if H0 is true, with the
  // observed t marked and the p-value region shaded
  async function drawNull({ t, df, p, d0, alt: side, names: [n1, n2] }) {
    if (!Number.isFinite(t) || !Number.isFinite(df)) {
      window.Plotly?.purge(nullPlot);
      nullPlot.replaceChildren(placeholder('The test statistic can’t be computed for these data (e.g. both groups have no spread).'));
      nullCaption.replaceChildren();
      return;
    }
    await loadPlotly();
    if (!nullPlot.classList.contains('js-plotly-plot')) nullPlot.replaceChildren();
    const lim = Math.min(T_MAX, Math.max(4, Math.abs(t) + 1));
    const N = 401;
    const xs = Array.from({ length: N }, (_, i) => -lim + (2 * lim * i) / (N - 1));
    const curve = xs.map((x) => dt(x, df));
    // Tail regions: beyond t on the side(s) named by HA
    const at = Math.abs(t);
    const tails = side === 'greater' ? [[t, lim]] : side === 'less' ? [[-lim, t]]
      : [[-lim, -at], [at, lim]];
    const shade = tails.filter(([a, b]) => b > a).map(([a, b], k) => {
      const seg = xs.filter((x) => x > a && x < b);
      const x = [a, ...seg, b];
      return {
        type: 'scatter', mode: 'lines', x, y: x.map((v) => dt(v, df)), fill: 'tozeroy',
        fillcolor: 'rgba(178,24,43,0.55)', line: { color: P_RED, width: 1 },
        hoverinfo: 'skip', showlegend: k === 0, name: 'p-value area',
      };
    });
    const peak = dt(0, df);
    const tShown = Math.max(-lim, Math.min(lim, t));
    const offScale = tShown !== t;
    const traces = [
      {
        type: 'scatter', mode: 'lines', x: xs, y: curve, name: `t distribution, df = ${round(df, 2)}`,
        line: { color: COLORS.steelblue, width: 2.5 },
        hovertemplate: 't = %{x:.3f}<br>density %{y:.3f}<extra></extra>',
      },
      ...shade,
    ];
    const tLabel = `observed t = ${round(t, 3)}${offScale ? (t > 0 ? ' →' : ' ←') : ''}`;
    window.Plotly.react(nullPlot, traces, baseLayout({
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
        x: tShown, y: peak * 1.08, text: tLabel, showarrow: false, yanchor: 'bottom',
        xanchor: tShown > lim * 0.6 ? 'right' : tShown < -lim * 0.6 ? 'left' : 'center', font: { size: 12 },
      }],
    }), plotConfig);

    // What the plot shows, in words
    const diff = Number.isFinite(d0) ? d0 : 0;
    const dir = side === 'greater' ? `at or above ${round(t, 3)}` : side === 'less' ? `at or below ${round(t, 3)}`
      : `at least ${round(at, 3)} away from 0 in either direction`;
    const pText = !Number.isFinite(p) ? 'NA' : p < 0.0001 ? 'less than 0.0001' : `${round(p)}`;
    const tiny = Number.isFinite(p) && p < 0.001
      ? ' Here it is too small to see: the observed t is far out in the tail.' : '';
    nullCaption.replaceChildren(
      el('p', {}, `If H₀ is true (mean of ${n1} − mean of ${n2} = ${diff}), the test statistic follows ` +
        `(approximately) a t distribution with ${round(df, 2)} degrees of freedom: the blue curve. ` +
        `The dashed line marks the observed t = ${round(t, 3)}` +
        `${offScale ? ', which is off the scale shown' : ''}.`),
      el('p', {}, `The red area is the p-value, ${pText}: the probability, if H₀ is true, of a t-statistic ${dir}.${tiny}`));
  }

  const clear = (msg) => {
    samples = null;
    plots.forEach((p) => { window.Plotly?.purge(p); p.replaceChildren(placeholder(msg)); });
    [stats1, stats2, testTable, nullCaption].forEach((t) => t.replaceChildren());
    [nullPlot, diffPlot].forEach((p) => { window.Plotly?.purge(p); p.replaceChildren(placeholder(msg)); });
    diffCaption.replaceChildren();
  };

  let valueLabel = 'Value';
  async function analyze() {
    const data = source.get();
    if (!data) { clear('Choose a CSV file first.'); return; }
    let names;
    if (mode.get() === 'groups') {
      const g = groups.get();
      if (!g.value || !g.group || !g.g1 || !g.g2) { clear('Choose a value column, a group column and two groups.'); return; }
      samples = [g.g1, g.g2].map((lvl) => ({ name: lvl, ...splitByGroup(data, g.value, g.group, lvl) }));
      names = [`${g.group} = ${g.g1}`, `${g.group} = ${g.g2}`];
      if (g.g1 === g.g2) names = names.map((n, k) => `${n} (${k + 1})`);
      head1.textContent = `Group 1: ${g.g1}`;
      head2.textContent = `Group 2: ${g.g2}`;
      h0Note.textContent = `H₀: mean of ${g.g1} − mean of ${g.g2} = the difference below.`;
      valueLabel = g.value;
    } else {
      const c1 = data.columns.find((c) => c.name === colOne.get());
      const c2 = data.columns.find((c) => c.name === colTwo.get());
      if (!c1 || !c2) { clear('Choose two numeric columns.'); return; }
      samples = [columnData(c1), columnData(c2)];
      // The same column twice still works; label them so the legend stays clear
      names = c1.name === c2.name ? [`${c1.name} (1)`, `${c2.name} (2)`] : [c1.name, c2.name];
      head1.textContent = `Column 1: ${c1.name}`;
      head2.textContent = `Column 2: ${c2.name}`;
      h0Note.textContent = 'H₀: mean of Column 1 − mean of Column 2 = the difference below.';
      valueLabel = 'Value';
    }
    if (!samples[0].values.length || !samples[1].values.length) { clear('One of the groups has no numeric values.'); return; }

    const summary = (g) => table([
      ['n', g.values.length], ['Missing', g.missing], ['Mean', round(mean(g.values))],
      ['Median', round(median(g.values))], ['SD', g.values.length > 1 ? round(sd(g.values)) : 'NA'],
    ]);
    stats1.replaceChildren(summary(samples[0]));
    stats2.replaceChildren(summary(samples[1]));
    test();

    await loadPlotly();
    const P = window.Plotly;
    plots.forEach((p) => { if (!p.classList.contains('js-plotly-plot')) p.replaceChildren(); });
    const all = [...samples[0].values, ...samples[1].values];
    let lo = Infinity, hi = -Infinity;
    for (const x of all) { if (x < lo) lo = x; if (x > hi) hi = x; }
    const range = lo === hi ? [lo - 1, hi + 1] : [lo, hi];

    // Data points: one row per column, same x scale
    const swarm = samples.map((g, k) => {
      const off = beeswarmOffsets(g.values, range);
      const m = Math.max(1, ...Array.from(off, Math.abs));
      const scale = Math.min(0.42 / m, 0.06);
      return {
        type: 'scatter', mode: 'markers', name: names[k], x: g.values,
        y: Array.from(off, (o) => 1 - k + o * scale),
        marker: { color: FILL[k], opacity: 0.7, size: 6 },
        hovertemplate: `${names[k]}: %{x}<extra></extra>`,
      };
    });
    // Below the dots: each sample's mean with its (1 − α) confidence interval
    const a = level();
    const ciY = [-0.85, -1.2];
    const ciLabels = [];
    samples.forEach((g, k) => {
      const n = g.values.length;
      if (n < 2) return;
      const m = mean(g.values), h = qt(1 - a / 2, n - 1) * sd(g.values) / Math.sqrt(n);
      swarm.push({
        type: 'scatter', mode: 'markers', x: [m], y: [ciY[k]], showlegend: false,
        marker: { color: FILL[k], size: 10, symbol: 'diamond', line: { color: '#333', width: 1 } },
        error_x: { type: 'data', array: [h], arrayminus: [h], color: FILL[k], thickness: 3, width: 6 },
        hovertemplate: `${names[k]}<br>mean ${round(m)}<br>${pct(a)} CI (${round(m - h)}, ${round(m + h)})<extra></extra>`,
      });
      ciLabels.push({ x: 1, xref: 'paper', xanchor: 'right', y: ciY[k], yanchor: 'middle', showarrow: false,
        text: `${samples[k].name}: mean ± ${pct(a)} CI`, font: { size: 11, color: '#555' } });
    });
    P.react(swarmPlot, swarm, baseLayout({
      margin: { l: 20, r: 20, t: 30, b: 45 },
      showlegend: true, legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.1 },
      xaxis: axisStyle({ title: { text: valueLabel } }),
      yaxis: { visible: false, range: [-1.45, 1.55], fixedrange: true },
      shapes: [{ type: 'line', xref: 'paper', x0: 0, x1: 1, y0: -0.6, y1: -0.6, line: { color: '#ccc', width: 1 } }],
      annotations: ciLabels,
    }), plotConfig);

    // Main plot
    const type = plotType.get();
    let traces, layout;
    if (type === 'histogram') {
      // Two histograms stacked, same bins and x scale, each with its own y scale
      const xbins = dataBins(all);
      traces = samples.map((g, k) => ({
        type: 'histogram', x: g.values, xbins, name: names[k],
        xaxis: k ? 'x2' : 'x', yaxis: k ? 'y2' : 'y',
        marker: { color: FILL[k], opacity: 0.7, line: { color: 'white', width: 1 } },
        hovertemplate: `${names[k]}<br>%{x}<br>frequency %{y}<extra></extra>`,
      }));
      layout = baseLayout({
        title: { text: 'Histograms', font: { size: 14 } },
        margin: { l: 55, r: 20, t: 40, b: 45 }, showlegend: false,
        xaxis: axisStyle({ anchor: 'y', showticklabels: true, matches: 'x2' }),
        yaxis: axisStyle({ domain: [0.56, 1], title: { text: 'Frequency' } }),
        xaxis2: axisStyle({ anchor: 'y2', title: { text: valueLabel } }),
        yaxis2: axisStyle({ domain: [0, 0.44], title: { text: 'Frequency' } }),
        annotations: names.map((n, k) => ({
          text: `<b>${n}</b>`, showarrow: false, xref: 'paper', yref: 'paper',
          x: 0.5, xanchor: 'center', y: k ? 0.44 : 1, yanchor: 'bottom', font: { size: 12 },
        })),
      });
    } else {
      traces = samples.map((g, k) => (type === 'violin' ? {
        type: 'violin', y: g.values, x0: names[k], name: names[k],
        fillcolor: FILL[k], opacity: 0.7, line: { color: '#444', width: 1 },
        points: false, spanmode: 'soft',
        box: { visible: true, width: 0.12, fillcolor: 'white', line: { color: '#444' } },
        meanline: { visible: false }, hoveron: 'violins+kde',
      } : {
        type: 'box', y: g.values, name: names[k],
        fillcolor: FILL[k], opacity: 0.7, line: { color: '#444', width: 1 },
        marker: { color: FILL[k] }, boxpoints: 'outliers',
      }));
      layout = baseLayout({
        title: { text: type === 'violin' ? 'Violin Plot' : 'Box-and-Whisker Plot', font: { size: 14 } },
        margin: { l: 60, r: 20, t: 40, b: 45 }, showlegend: false,
        xaxis: axisStyle({}), yaxis: axisStyle({ title: { text: valueLabel } }),
      });
    }
    // Switching plot types changes the axes, so start the plot fresh
    if (mainPlot.dataset.type !== type) { P.purge(mainPlot); mainPlot.replaceChildren(); mainPlot.dataset.type = type; }
    P.react(mainPlot, traces, layout, plotConfig);

    // Empirical CDFs
    P.react(ecdfPlot, samples.map((g, k) => ({
      ...ecdfPoints(g.values), type: 'scatter', mode: 'lines', name: names[k],
      line: { shape: 'hv', color: FILL[k], width: 2 },
      hovertemplate: `${names[k]}: %{x}<br>F: %{y:.3f}<extra></extra>`,
    })), baseLayout({
      title: { text: valueLabel === 'Value' ? 'Empirical CDF' : `Empirical CDF of ${valueLabel}`, font: { size: 14 } },
      margin: { l: 60, r: 20, t: 40, b: 45 },
      // The upper left of a CDF plot is empty, so the legend goes there
      showlegend: true, legend: { x: 0.02, y: 0.98, xanchor: 'left', yanchor: 'top', bgcolor: 'rgba(255,255,255,0.7)' },
      xaxis: axisStyle({ title: { text: valueLabel } }),
      yaxis: axisStyle({ title: { text: 'Cumulative Probability' }, range: [-0.02, 1.02] }),
    }), plotConfig);
  }
}
