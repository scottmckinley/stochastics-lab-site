// Random Relabeling (port of server_random_relabeling.R / ui_random_relabeling.R).
// A permutation test for a difference of means: pool the two samples, shuffle
// the group labels many times, and see where the observed difference falls
// among the shuffled ones.

import { el, well, actionButton, placeholder, numericInput, selectInput, confirmLargeRun } from '../lib/ui.js';
import { dataSource, dataPreview, comparisonPicker } from '../lib/dataUpload.js';
import { mean, sd, round, beeswarmOffsets, downloadCSV } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig } from '../lib/plots.js';
import { ALTERNATIVES, P_RED, fmtP, tPValue } from '../lib/inference.js';

const FILL = [COLORS.steelblue, COLORS.coral];
const N_EXAMPLES = 5;
const MAX_PERMS = 100_000;

// Random relabelings of the pooled values. Returns the difference of means
// (group 1 − group 2) for each, and the group-1 membership of the first few.
export function relabel(pooled, n1, nPerms, nKeep = N_EXAMPLES, rand = Math.random) {
  const n = pooled.length;
  const idx = Int32Array.from({ length: n }, (_, i) => i);
  let total = 0;
  for (const v of pooled) total += v;
  const diffs = new Float64Array(nPerms);
  const kept = [];
  for (let r = 0; r < nPerms; r++) {
    // Partial Fisher–Yates: a uniformly random group 1 of size n1
    for (let i = 0; i < n1; i++) {
      const j = i + Math.floor(rand() * (n - i));
      const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    let s1 = 0;
    for (let i = 0; i < n1; i++) s1 += pooled[idx[i]];
    diffs[r] = s1 / n1 - (total - s1) / (n - n1);
    if (r < nKeep) {
      const inGroup1 = new Uint8Array(n);
      for (let i = 0; i < n1; i++) inGroup1[idx[i]] = 1;
      kept.push(inGroup1);
    }
  }
  return { diffs, kept };
}

// Relabelings at least as extreme as the observed difference, in the
// direction(s) named by HA. A tiny tolerance keeps exact ties counted.
export function isExtreme(d, observed, alt) {
  const tol = 1e-12 * Math.max(1, Math.abs(observed));
  return alt === 'greater' ? d >= observed - tol
    : alt === 'less' ? d <= observed + tol
      : Math.abs(d) >= Math.abs(observed) - tol;
}

export function mountRelabel(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const picker = comparisonPicker({ onChange: () => refresh() });
  const source = dataSource({ tool: 'relabel', onLoad: (data) => {
    const d = data?.defaults || {};
    picker.update(data, d.relabel ?? d.twoSample);
    preview.replaceChildren(data ? dataPreview(data) : placeholder('Choose a CSV file to see its first rows.'));
    refresh();
  } });
  const nPerms = numericInput('Number of Relabelings:', 1000, { min: 100, max: MAX_PERMS, step: 100 });
  const alt = selectInput('Form of H<sub>A</sub>:', ALTERNATIVES, 'two.sided');
  const runBtn = actionButton('Randomize Labels!', () => run());
  const side = well('Data Upload', null, source.node, picker.node,
    el('hr'), el('h5', {}, 'Relabeling Settings'), nPerms.node, alt.node, runBtn,
    el('hr'),
    el('p', { class: 'small text-muted' }, 'This tool shows the idea behind a permutation test. If the group labels don’t matter (H₀), ' +
      'then shuffling them at random should produce differences of means like the one observed.'),
    el('p', { class: 'small text-muted' }, 'The histogram shows the differences of means from many random relabelings; ' +
      'the red line marks the observed difference.'));

  // ── Main panel ─────────────────────────────────────────────────────────────
  const origPlot = el('div', { style: 'height:260px' }, placeholder('Choose two groups to see the data.'));
  const exampleBox = el('div', {}, placeholder('Press “Randomize Labels!” to see the first relabelings.'));
  const histPlot = el('div', { style: 'height:420px' }, placeholder('Press “Randomize Labels!” to build the relabeling distribution.'));
  const results = el('div', { class: 'relabel-results' });
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' }, placeholder('Choose a CSV file to see its first rows.'));
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Original Data', null, origPlot),
    well('Example Relabelings', null,
      el('p', { class: 'small', html: 'The first five random relabelings. Every value stays where it is; only its group label (color) ' +
        'is shuffled. <b>Solid lines</b> show the means of the <b>relabeled</b> groups; <b>dashed lines</b> show the means of the <b>original</b> groups.' }),
      exampleBox),
    well('Relabeling Distribution', null, histPlot, results),
    well('Data Preview (first 10 rows)', null, preview));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  let cur = null;   // current samples: { samples, names, valueLabel, pooled, n1, observed, offsets }
  let res = null;   // last run: { diffs, kept, nPerms } for `cur`
  alt.input.addEventListener('change', () => { if (res) showDistribution(); });

  // New data or new choices: redraw the original data and clear old results
  async function refresh() {
    res = null;
    exampleBox.replaceChildren(placeholder('Press “Randomize Labels!” to see the first relabelings.'));
    window.Plotly?.purge(histPlot);
    histPlot.replaceChildren(placeholder('Press “Randomize Labels!” to build the relabeling distribution.'));
    results.replaceChildren();
    const got = picker.get(source.get());
    if (got.error || got.samples.some((s) => s.values.length < 2)) {
      cur = null;
      window.Plotly?.purge(origPlot);
      origPlot.replaceChildren(placeholder(got.error || 'Each group needs at least 2 values.'));
      return;
    }
    const [a, b] = got.samples;
    const pooled = Float64Array.from([...a.values, ...b.values]);
    let lo = Infinity, hi = -Infinity;
    for (const v of pooled) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const range = lo === hi ? [lo - 1, hi + 1] : [lo, hi];
    cur = {
      ...got, pooled, n1: a.values.length, range,
      means: [mean(a.values), mean(b.values)],
      observed: mean(a.values) - mean(b.values),
      // One swarm layout of the pooled values, reused by every relabeling
      offsets: beeswarmOffsets(pooled, range),
    };
    await loadPlotly();
    drawOriginal();
  }

  const meanLine = (x, color, dash, width = 2) => ({
    type: 'line', x0: x, x1: x, yref: 'paper', y0: 0, y1: 1, line: { color, width, dash },
  });

  function drawOriginal() {
    const { samples, names, valueLabel, means, observed, range } = cur;
    if (!origPlot.classList.contains('js-plotly-plot')) origPlot.replaceChildren();
    const traces = samples.map((g, k) => {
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
    window.Plotly.react(origPlot, traces, baseLayout({
      title: { text: `Observed difference of means: x̄₁ − x̄₂ = ${round(observed)}`, font: { size: 14 } },
      margin: { l: 20, r: 20, t: 70, b: 45 },
      showlegend: true, legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.04, yanchor: 'bottom' },
      xaxis: axisStyle({ title: { text: valueLabel } }),
      yaxis: { visible: false, range: [-0.55, 1.55], fixedrange: true },
      shapes: means.map((m, k) => meanLine(m, FILL[k], 'dash')),
    }), plotConfig);
  }

  async function run() {
    if (!cur) return;
    let n = Math.round(nPerms.get());
    if (!Number.isFinite(n) || n < 1) { n = 1000; nPerms.set(n); }
    if (n > MAX_PERMS) { n = MAX_PERMS; nPerms.set(n); }
    const draws = n * cur.n1;
    if (!(await confirmLargeRun(exampleBox, draws, `${n.toLocaleString('en-US')} relabelings of ${cur.pooled.length} values`))) {
      exampleBox.replaceChildren(placeholder('Run canceled.'));
      return;
    }
    const { diffs, kept } = relabel(cur.pooled, cur.n1, n);
    res = { diffs, kept, nPerms: n };
    await loadPlotly();
    drawExamples();
    showDistribution();
  }

  function drawExamples() {
    const { pooled, offsets, names, means, valueLabel, range } = cur;
    const m = Math.max(1, ...Array.from(offsets, Math.abs));
    const scale = Math.min(0.45 / m, 0.08);
    const pad = (range[1] - range[0]) * 0.03;
    exampleBox.replaceChildren();
    res.kept.forEach((inGroup1, r) => {
      const div = el('div', { style: 'height:130px' });
      exampleBox.append(div);
      const parts = [[], []];
      pooled.forEach((v, i) => parts[inGroup1[i] ? 0 : 1].push(i));
      const pm = parts.map((ids) => ids.reduce((s, i) => s + pooled[i], 0) / ids.length);
      window.Plotly.newPlot(div, parts.map((ids, k) => ({
        type: 'scatter', mode: 'markers', name: names[k], x: ids.map((i) => pooled[i]), y: ids.map((i) => offsets[i] * scale),
        marker: { color: FILL[k], opacity: 0.75, size: 5 },
        hovertemplate: `relabeled as ${names[k]}: %{x}<extra></extra>`,
      })), baseLayout({
        title: { text: `Relabeling ${r + 1}: difference = ${round(res.diffs[r])}`, font: { size: 12 }, x: 0.01, xanchor: 'left' },
        margin: { l: 15, r: 15, t: 28, b: r === res.kept.length - 1 ? 40 : 22 },
        showlegend: false,
        xaxis: axisStyle({ range: [range[0] - pad, range[1] + pad], title: r === res.kept.length - 1 ? { text: valueLabel } : undefined }),
        yaxis: { visible: false, range: [-0.6, 0.6], fixedrange: true },
        shapes: [...pm.map((x, k) => meanLine(x, FILL[k], 'solid', 2.5)), ...means.map((x, k) => meanLine(x, FILL[k], 'dash', 1.5))],
      }), { ...plotConfig, displayModeBar: false });
    });
  }

  function showDistribution() {
    const { diffs, nPerms: n } = res;
    const { observed, names, samples } = cur;
    const side = alt.get();
    const ext = [], not = [];
    let count = 0;
    for (const d of diffs) {
      if (isExtreme(d, observed, side)) { ext.push(d); count++; } else not.push(d);
    }
    const p = count / n;

    // Shared bins, wide enough to include the observed difference
    let lo = observed, hi = observed;
    for (const d of diffs) { if (d < lo) lo = d; if (d > hi) hi = d; }
    if (side === 'two.sided') { lo = Math.min(lo, -Math.abs(observed)); hi = Math.max(hi, Math.abs(observed)); }
    const nb = Math.min(50, Math.max(20, n / 20));
    const size = (hi - lo) / nb || 1;
    const xbins = { start: lo - size / 2, end: hi + size / 2, size };
    if (!histPlot.classList.contains('js-plotly-plot')) histPlot.replaceChildren();
    const lines = [{ type: 'line', x0: observed, x1: observed, yref: 'paper', y0: 0, y1: 1, line: { color: P_RED, width: 3 } }];
    if (side === 'two.sided' && observed !== 0) {
      lines.push({ type: 'line', x0: -observed, x1: -observed, yref: 'paper', y0: 0, y1: 1, line: { color: P_RED, width: 2, dash: 'dash' } });
    }
    const label = side === 'two.sided' ? 'As extreme or more (either direction)' : side === 'greater' ? 'At or above observed' : 'At or below observed';
    window.Plotly.react(histPlot, [
      { type: 'histogram', x: not, xbins, name: 'Less extreme', marker: { color: COLORS.steelblue, opacity: 0.75, line: { color: 'white', width: 1 } },
        hovertemplate: 'difference %{x}<br>count %{y}<extra></extra>' },
      { type: 'histogram', x: ext, xbins, name: label, marker: { color: P_RED, opacity: 0.8, line: { color: 'white', width: 1 } },
        hovertemplate: 'difference %{x}<br>count %{y}<extra></extra>' },
    ], baseLayout({
      barmode: 'stack',
      title: { text: `Differences of means under random relabeling (${n.toLocaleString('en-US')} relabelings)`, font: { size: 14 } },
      margin: { l: 55, r: 20, t: 45, b: 50 },
      showlegend: true, legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: -0.2 },
      xaxis: axisStyle({ title: { text: `difference of means (${samples[0].name} − ${samples[1].name})` } }),
      yaxis: axisStyle({ title: { text: 'Frequency' } }),
      shapes: lines,
      annotations: [{
        x: observed, yref: 'paper', y: 1, yanchor: 'bottom', showarrow: false,
        xanchor: observed >= (lo + hi) / 2 ? 'right' : 'left',
        text: `<b>observed: ${round(observed)}</b>`, font: { color: P_RED, size: 12 },
      }],
    }), plotConfig);

    // Results, in words
    const pText = count === 0 ? `< ${round(1 / n, 6)}` : fmtP(p);
    const dir = side === 'two.sided' ? `at least ${round(Math.abs(observed))} away from 0 in either direction`
      : side === 'greater' ? `at or above ${round(observed)}` : `at or below ${round(observed)}`;
    const [a, b] = samples;
    const welch = (() => {
      const v1 = sd(a.values) ** 2 / a.values.length, v2 = sd(b.values) ** 2 / b.values.length;
      const t = observed / Math.sqrt(v1 + v2);
      const df = (v1 + v2) ** 2 / (v1 ** 2 / (a.values.length - 1) + v2 ** 2 / (b.values.length - 1));
      return fmtP(tPValue(t, df, side));
    })();
    const sideText = side === 'two.sided' ? 'two-sided' : side === 'greater' ? 'one-sided, >' : 'one-sided, <';
    results.replaceChildren(
      el('h5', {}, 'Results'),
      el('p', { html: `<b>Observed difference of means:</b> ${round(observed)} (${names[0]} − ${names[1]})` }),
      el('p', { html: `<b>Relabeling p-value (${sideText}):</b> ${pText} ` +
        `(${count.toLocaleString('en-US')} of ${n.toLocaleString('en-US')} relabelings)` }),
      el('p', { html: `<i>Interpretation:</i> if the group labels don’t matter (H₀), the chance that a random relabeling gives a ` +
        `difference of means ${dir} is ` + (count === 0
          ? `smaller than 1 in ${n.toLocaleString('en-US')}: none of the ${n.toLocaleString('en-US')} relabelings was that extreme.`
          : `about ${pText}.`) }),
      el('p', { html: `<b>Sample sizes:</b> n<sub>1</sub> = ${a.values.length}, n<sub>2</sub> = ${b.values.length}. ` +
        `<b>For comparison,</b> Welch’s t-test gives p ${String(welch).startsWith('<') ? welch : `= ${welch}`}.` }),
      el('button', {
        type: 'button', class: 'btn btn-success btn-sm', onclick: () => downloadCSV('relabeling_results.csv', [
          ['relabeling', 'difference_of_means', 'as_extreme_as_observed'],
          ...Array.from(diffs, (d, i) => [i + 1, d, isExtreme(d, observed, side)]),
        ]),
      }, 'Export Relabeling Results to CSV'));
  }
}
