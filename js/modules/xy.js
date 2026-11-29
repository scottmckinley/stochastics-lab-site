// (X,Y) sampling experiment (port of server_xy_sampling.R / ui_xy_sampling.R).
//
// Draws n independent pairs (X, Y) and shows X, Y, X + Y, X − Y and X × Y.

import { el, well, numericInput, radioButtons, checkboxInput, actionButton, placeholder, errorMessage } from '../lib/ui.js';
import { distributionPicker, validateSpec, makeSampler } from '../lib/distributions.js';
import { mean, sd, median, extent, round, ecdfPoints, beeswarmOffsets, downloadCSV } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig } from '../lib/plots.js';

const BEESWARM_MAX = 1000; // beeswarm shows a random subsample of at most this many pairs
const PURPLE = '#9370db';
const QUANTS = [
  { key: 'x', label: 'X', color: COLORS.steelblue },
  { key: 'y', label: 'Y', color: COLORS.coral },
  { key: 's', label: 'X + Y', color: COLORS.seagreen },
  { key: 'd', label: 'X − Y', color: COLORS.goldenrod },
];
const isInt = (v) => v.every((x) => x === Math.floor(x));

export function mountXY(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const xWell = well('Random Variable X');
  const xPicker = distributionPicker(xWell, { selected: 'uniform', defaults: { uniform: { min: 1, max: 6 } } });
  const yWell = well('Random Variable Y');
  const yPicker = distributionPicker(yWell, {
    selected: 'uniform',
    defaults: { uniform: { min: 1, max: 6 }, bernoulli: { p: 0.25 }, binomial: { p: 0.25 }, poisson: { mu: 3 } },
  });

  const nSamp = numericInput('Number of Samples:', 1000, { min: 1, max: 100000, step: 100 });
  const plotType = radioButtons('Plot Type:', [
    { label: 'Histograms', value: 'histogram' },
    { label: 'Violin Plot', value: 'violin' },
    { label: 'Box-and-Whisker', value: 'boxplot' },
  ], 'histogram');
  const message = el('div');
  const runBtn = actionButton('Draw Samples!', () => run());
  const runWell = well(null, null, nSamp.node, plotType.node,
    el('span', { class: 'help-block', html: '<b>X and Y are independent:</b> each sample draws X and Y separately, ' +
      'so the value of one has no influence on the other.' }),
    runBtn, message);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const swarmPlot = el('div', { style: 'height:200px' });
  const scatterPlot = el('div', { style: 'height:300px' });
  const sized = checkboxInput('Size dots by number of outcomes', true);
  const vizPlot = el('div', { style: 'height:700px' });
  const prodPlot = el('div', { style: 'height:250px' });
  const ecdfs = Array.from({ length: 4 }, () => el('div', { style: 'height:250px' }));
  const statsHolder = el('div', { style: 'overflow-x:auto; max-width:100%' });
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' });
  const exportBtn = el('button', { type: 'button', class: 'btn btn-success', onclick: () => exportCSV() },
    'Export All Samples to CSV');

  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Data Points', null, swarmPlot, scatterPlot, sized.node),
    well('Visualization', null, vizPlot, prodPlot),
    well('Empirical CDF', null, ...ecdfs),
    well('Summary Statistics', null, statsHolder),
    well('Data Preview (first 10 rows)', null, preview, exportBtn));

  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, xWell, yWell, runWell), main));
  const plots = [swarmPlot, scatterPlot, vizPlot, prodPlot, ...ecdfs];
  plots.forEach((t) => t.replaceChildren(placeholder('Press “Draw Samples!” to begin.')));

  let data = null;
  sized.onChange(() => data && drawScatter(data));
  plotType.onChange(() => data && (drawViz(data), drawProduct(data)));

  // ── Sampling ───────────────────────────────────────────────────────────────
  function run() {
    message.replaceChildren();
    const xs = xPicker.getSpec(), ys = yPicker.getSpec();
    const n = Math.round(nSamp.get());
    const xErr = validateSpec(xs), yErr = validateSpec(ys);
    const err = (xErr && `X: ${xErr}`) || (yErr && `Y: ${yErr}`)
      || (!(n >= 1 && n <= 100000) ? 'Number of samples must be between 1 and 100,000.' : null);
    if (err) { message.append(errorMessage(err)); return; }

    runBtn.disabled = true;
    runBtn.textContent = 'Drawing…';
    setTimeout(async () => {
      try {
        const x = Array.from(makeSampler(xs)(n));
        const y = Array.from(makeSampler(ys)(n));
        data = {
          x, y,
          s: x.map((v, i) => v + y[i]),
          d: x.map((v, i) => v - y[i]),
          m: x.map((v, i) => v * y[i]),
          swarmIdx: n > BEESWARM_MAX ? sampleIndices(n, BEESWARM_MAX) : null,
        };
        const Plotly = await loadPlotly();
        // Clear the "Press Draw" placeholder on the first run only (Plotly.react updates in place)
        plots.forEach((t) => { if (!t.classList.contains('js-plotly-plot')) t.replaceChildren(); });
        drawSwarm(Plotly, data);
        drawScatter(data);
        drawViz(data);
        drawProduct(data);
        drawEcdfs(Plotly, data);
        drawTables(data);
      } catch (e) {
        message.append(errorMessage(`Something went wrong: ${e.message}`));
        console.error(e);
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = 'Draw Samples!';
      }
    }, 20);
  }

  // ── Drawing ────────────────────────────────────────────────────────────────
  function drawSwarm(Plotly, r) {
    const idx = r.swarmIdx || r.x.map((_, i) => i);
    const xv = idx.map((i) => r.x[i]), yv = idx.map((i) => r.y[i]);
    const all = [...xv, ...yv];
    const [lo, hi] = extent(all);
    const off = beeswarmOffsets(all, lo === hi ? [lo - 1, hi + 1] : [lo, hi]);
    const ymax = Math.max(1, ...Array.from(off, Math.abs)) + 0.8;
    const k = xv.length;
    // One layer with X and Y interleaved in random order, so neither color
    // is always drawn on top; two empty traces supply the legend.
    const order = Array.from(all.keys()).sort(() => Math.random() - 0.5);
    const isX = (i) => i < k;
    const legend = (name, color) => ({ type: 'scatter', mode: 'markers', name, x: [null], y: [null],
      marker: { color, size: 8 } });
    Plotly.newPlot(swarmPlot, [
      { type: 'scatter', mode: 'markers', showlegend: false,
        x: order.map((i) => all[i]), y: order.map((i) => off[i]),
        text: order.map((i) => (isX(i) ? 'X' : 'Y')),
        marker: { color: order.map((i) => (isX(i) ? COLORS.steelblue : COLORS.coral)), opacity: 0.6, size: 5 },
        hovertemplate: '%{text} = %{x}<extra></extra>' },
      legend('X', COLORS.steelblue),
      legend('Y', COLORS.coral),
    ], baseLayout({
      showlegend: true,
      legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.15 },
      title: r.swarmIdx ? { text: `Showing a random ${k.toLocaleString('en-US')} of ${r.x.length.toLocaleString('en-US')} samples`, font: { size: 11 }, y: 0.97 } : undefined,
      margin: { l: 20, r: 20, t: 40, b: 40 },
      xaxis: axisStyle({ title: { text: 'Value' } }),
      yaxis: { visible: false, range: [-ymax, ymax], fixedrange: true },
    }), plotConfig);
  }

  function drawScatter(r) {
    const Plotly = window.Plotly;
    const [x0, x1] = extent(r.x), [y0, y1] = extent(r.y);
    const xMid = (x0 + x1) / 2, yMid = (y0 + y1) / 2;
    let half = Math.max(x1 - x0, y1 - y0) / 2;
    const traces = [], shapes = [];
    let subtitle = '';

    if (sized.get()) {
      // Snap each axis to a grid: integer axes with a modest range keep their
      // exact values; otherwise values are grouped into ~25 square cells.
      const binW = half > 0 ? (2 * half) / 25 : 1;
      const snap = (v) => {
        const [lo, hi] = extent(v);
        if (isInt(v) && hi - lo <= 40) return { v, step: 1 };
        return { v: v.map((t) => lo + (Math.floor((t - lo) / binW) + 0.5) * binW), step: binW };
      };
      const sx = snap(r.x), sy = snap(r.y);
      const counts = new Map();
      sx.v.forEach((xv, i) => {
        const key = `${xv}|${sy.v[i]}`;
        const c = counts.get(key);
        if (c) c.n++; else counts.set(key, { x: xv, y: sy.v[i], n: 1 });
      });
      const cells = [...counts.values()];
      const nMax = Math.max(...cells.map((c) => c.n));
      // Circle area ∝ count; the largest circle spans one grid cell
      const rMax = Math.min(sx.step, sy.step) / 2;
      for (const c of cells) {
        const rad = rMax * Math.sqrt(c.n / nMax);
        shapes.push({ type: 'circle', xref: 'x', yref: 'y', x0: c.x - rad, x1: c.x + rad, y0: c.y - rad, y1: c.y + rad,
          fillcolor: 'rgba(169,169,169,0.6)', line: { color: '#696969', width: 0.5 } });
      }
      traces.push({ type: 'scatter', mode: 'markers', x: cells.map((c) => c.x), y: cells.map((c) => c.y),
        marker: { size: 12, opacity: 0 }, text: cells.map((c) => c.n),
        hovertemplate: 'X ≈ %{x:.4g}, Y ≈ %{y:.4g}<br>%{text} outcomes<extra></extra>' });
      const binned = sx.step !== 1 || sy.step !== 1;
      subtitle = `Dot area proportional to number of outcomes (largest dot = ${nMax})` +
        (binned ? `; values grouped into cells of width ${+binW.toPrecision(3)}` : '');
      half += rMax; // keep edge circles inside the axes
    } else {
      traces.push({ type: 'scatter', mode: 'markers', x: r.x, y: r.y,
        marker: { color: 'rgba(169,169,169,0.5)', size: 5 }, hovertemplate: 'X = %{x}, Y = %{y}<extra></extra>' });
    }
    if (!(half > 0)) half = 1;
    Plotly.react(scatterPlot, traces, baseLayout({
      title: { text: `Scatter Plot${subtitle ? `<br><span style="font-size:10px">${subtitle}</span>` : ''}`, font: { size: 14 } },
      margin: { l: 50, r: 20, t: subtitle ? 50 : 35, b: 40 },
      xaxis: axisStyle({ title: { text: 'X' }, range: [xMid - half, xMid + half], constrain: 'domain' }),
      yaxis: axisStyle({ title: { text: 'Y' }, range: [yMid - half, yMid + half], scaleanchor: 'x', scaleratio: 1, constrain: 'domain' }),
      shapes,
    }), plotConfig);
  }

  function drawViz(r) {
    const Plotly = window.Plotly;
    const type = plotType.get();
    if (type === 'histogram') {
      const all = [...r.x, ...r.y, ...r.s, ...r.d];
      const [lo, hi] = extent(all);
      const xbins = isInt(all)
        ? { start: lo - 0.5, end: hi + 0.5, size: 1 }
        : { start: lo, end: hi + (hi - lo) * 1e-9, size: (hi - lo) / Math.min(30, Math.max(10, r.x.length / 10)) || 1 };
      const layout = baseLayout({
        grid: { rows: 4, columns: 1, pattern: 'coupled', ygap: 0.25 },
        title: { text: 'Histograms', font: { size: 15 } },
        margin: { l: 60, r: 20, t: 50, b: 45 },
        xaxis: axisStyle({ title: { text: 'Value' } }),
        annotations: [],
      });
      const traces = QUANTS.map((q, i) => {
        const ax = i === 0 ? '' : String(i + 1);
        layout[`yaxis${ax}`] = axisStyle();
        layout.annotations.push({ text: `<b>${q.label}</b>`, showarrow: false, xref: 'paper', yref: `y${ax} domain`,
          x: 0.5, y: 1.15, font: { size: 13 } });
        return { type: 'histogram', x: r[q.key], xbins, xaxis: 'x', yaxis: `y${ax}`,
          marker: { color: q.color, opacity: 0.7, line: { color: 'white', width: 1 } },
          hovertemplate: `${q.label} %{x}<br>frequency %{y}<extra></extra>` };
      });
      layout.annotations.push({ text: 'Frequency', textangle: -90, showarrow: false, xref: 'paper', yref: 'paper',
        x: -0.07, y: 0.5, font: { size: 13 } });
      Plotly.react(vizPlot, traces, layout, plotConfig);
    } else {
      const traces = QUANTS.map((q) => (type === 'violin'
        ? { type: 'violin', x: Array(r[q.key].length).fill(q.label), y: r[q.key], name: q.label, fillcolor: q.color,
          opacity: 0.8, line: { color: '#333', width: 1 }, box: { visible: true, fillcolor: 'white', width: 0.12 },
          points: false, spanmode: 'soft' }
        : { type: 'box', x: Array(r[q.key].length).fill(q.label), y: r[q.key], name: q.label, fillcolor: q.color,
          opacity: 0.8, line: { color: '#333', width: 1 }, boxpoints: 'outliers', marker: { color: '#333', size: 4 } }));
      Plotly.react(vizPlot, traces, baseLayout({
        title: { text: type === 'violin' ? 'Violin Plot' : 'Box-and-Whisker Plot', font: { size: 15 } },
        margin: { l: 60, r: 20, t: 50, b: 40 },
        xaxis: axisStyle({}), yaxis: axisStyle({ title: { text: 'Value' } }),
      }), plotConfig);
    }
  }

  // X × Y on its own scale, since its range can differ greatly
  function drawProduct(r) {
    const Plotly = window.Plotly;
    const type = plotType.get();
    const v = r.m;
    let trace, title, layoutExtra;
    if (type === 'histogram') {
      const [lo, hi] = extent(v);
      const xbins = isInt(v) && hi - lo <= 200
        ? { start: lo - 0.5, end: hi + 0.5, size: 1 }
        : { start: lo, end: hi + (hi - lo) * 1e-9, size: (hi - lo) / Math.min(30, Math.max(10, v.length / 10)) || 1 };
      trace = { type: 'histogram', x: v, xbins, marker: { color: PURPLE, opacity: 0.7, line: { color: 'white', width: 1 } },
        hovertemplate: 'X × Y %{x}<br>frequency %{y}<extra></extra>' };
      title = 'Histogram of X × Y';
      layoutExtra = { xaxis: axisStyle({ title: { text: 'X × Y' } }), yaxis: axisStyle({ title: { text: 'Frequency' } }) };
    } else {
      const common = { x: v, y: Array(v.length).fill('X × Y'), orientation: 'h', fillcolor: PURPLE, opacity: 0.8,
        line: { color: '#333', width: 1 } };
      trace = type === 'violin'
        ? { ...common, type: 'violin', box: { visible: true, fillcolor: 'white', width: 0.12 }, points: false, spanmode: 'soft' }
        : { ...common, type: 'box', boxpoints: 'outliers', marker: { color: '#333', size: 4 } };
      title = type === 'violin' ? 'Violin Plot of X × Y' : 'Box-and-Whisker Plot of X × Y';
      layoutExtra = { xaxis: axisStyle({ title: { text: 'X × Y' } }), yaxis: axisStyle({}) };
    }
    Plotly.react(prodPlot, [trace], baseLayout({
      title: { text: title, font: { size: 14 } }, margin: { l: 60, r: 20, t: 40, b: 45 }, ...layoutExtra,
    }), plotConfig);
  }

  function drawEcdfs(Plotly, r) {
    const step = (v, color, name) => ({ ...ecdfPoints(v), type: 'scatter', mode: 'lines', name,
      line: { shape: 'hv', color, width: 2 }, hovertemplate: `${name}: %{x:.4g} → %{y:.3f}<extra></extra>` });
    const lay = (title, xlab, legend = false) => baseLayout({
      title: { text: title, font: { size: 14 } },
      showlegend: legend, legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.12 },
      margin: { l: 60, r: 20, t: legend ? 60 : 40, b: 45 },
      xaxis: axisStyle({ title: { text: xlab } }),
      yaxis: axisStyle({ title: { text: 'Cumulative Probability' }, range: [-0.02, 1.02] }),
    });
    Plotly.newPlot(ecdfs[0], [step(r.x, COLORS.steelblue, 'X'), step(r.y, COLORS.coral, 'Y')],
      lay('Empirical CDF of X and Y', 'Value', true), plotConfig);
    Plotly.newPlot(ecdfs[1], [step(r.s, COLORS.seagreen, 'X + Y')], lay('Empirical CDF of X + Y', 'X + Y'), plotConfig);
    Plotly.newPlot(ecdfs[2], [step(r.d, COLORS.goldenrod, 'X − Y')], lay('Empirical CDF of X − Y', 'X − Y'), plotConfig);
    Plotly.newPlot(ecdfs[3], [step(r.m, PURPLE, 'X × Y')], lay('Empirical CDF of X × Y', 'X × Y'), plotConfig);
  }

  function drawTables(r) {
    const cols = [['X', r.x], ['Y', r.y], ['X + Y', r.s], ['X − Y', r.d], ['X × Y', r.m]];
    const stats = (v) => { const [mn, mx] = extent(v); return [v.length, round(mean(v)), round(median(v)), round(sd(v)), round(mn), round(mx)]; };
    const colStats = cols.map(([, v]) => stats(v));
    const names = ['n', 'Mean', 'Median', 'SD', 'Min', 'Max'];
    statsHolder.replaceChildren(el('table', { class: 'lab-table' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Statistic'), ...cols.map(([h]) => el('th', { style: 'text-align:right' }, h)))),
      el('tbody', {}, ...names.map((nm, i) => el('tr', {}, el('td', {}, nm),
        ...colStats.map((c) => el('td', { style: 'text-align:right' }, c[i])))))));
    const head = ['X', 'Y', 'S', 'D', 'M'];
    preview.replaceChildren(el('table', { class: 'lab-table' },
      el('thead', {}, el('tr', {}, ...head.map((h) => el('th', {}, h)))),
      el('tbody', {}, ...r.x.slice(0, 10).map((_, i) => el('tr', {},
        ...[r.x[i], r.y[i], r.s[i], r.d[i], r.m[i]].map((v) => el('td', {}, round(v))))))));
  }

  function exportCSV() {
    if (!data) { message.replaceChildren(errorMessage('Draw samples first, then export.')); return; }
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);
    downloadCSV(`xy_samples_${stamp}.csv`,
      [['X', 'Y', 'S', 'D', 'M'], ...data.x.map((_, i) => [data.x[i], data.y[i], data.s[i], data.d[i], data.m[i]])]);
  }
}

// k distinct indices from 0..n−1, in increasing order
function sampleIndices(n, k) {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = 0; i < k; i++) {
    const j = i + Math.floor(Math.random() * (n - i));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx.slice(0, k).sort((a, b) => a - b);
}
