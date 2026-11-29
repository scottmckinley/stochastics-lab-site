// Central Limit Theorem experiment (port of server_clt.R / ui_clt.R).
//
// Each "experiment" draws n samples from the chosen population and records
// x̄, s, Z = (x̄ − μ)/(σ/√n) and T = (x̄ − μ)/(s/√n).

import { el, well, numericInput, radioButtons, actionButton, statTable, placeholder, errorMessage, confirmLargeRun } from '../lib/ui.js';
import { distributionPicker, validateSpec, makeSampler, trueMoments } from '../lib/distributions.js';
import { mean, sd, median, extent, finite, round, ecdfPoints, beeswarmOffsets } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig, binsFor } from '../lib/plots.js';
import { pnorm, pt } from '../vendor/stdlib.js';

const ZT_LIM = [-3.5, 3.5];
const STATS = [
  { key: 'xbar', label: 'x̄', color: COLORS.steelblue },
  { key: 's', label: 's', color: COLORS.coral },
  { key: 'z', label: 'Z', color: COLORS.seagreen },
  { key: 't', label: 'T', color: COLORS.goldenrod },
];

export function mountCLT(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const popWell = well('Population Distribution',
    "Choose the distribution from which each experiment's samples are drawn.");
  const picker = distributionPicker(popWell, { selected: 'bernoulli' });

  const numExp = numericInput('Number of Experiments:', 100, { min: 1, max: 10000, step: 10 });
  const nSamp = numericInput('Number of Samples per Experiment:', 30, { min: 2, max: 10000, step: 1 });
  const plotType = radioButtons('Plot Type:', [
    { label: 'Histogram', value: 'histogram' },
    { label: 'Violin Plot', value: 'violin' },
    { label: 'Box-and-Whisker', value: 'boxplot' },
  ], 'histogram');
  const message = el('div');
  const runBtn = actionButton('Run Experiments!', () => run());
  const runWell = well(null, null, numExp.node, nSamp.node, plotType.node, runBtn, message);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const first6 = el('div', { style: 'height:380px' });
  const swarms = STATS.map(() => el('div', { style: 'height:130px' }));
  const mainPlot = el('div', { style: 'height:700px' });
  const ecdfs = Array.from({ length: 5 }, () => el('div', { style: 'height:250px' }));
  const statsRow = el('div', { class: 'grid' });
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' });

  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Sample Data — First 6 Experiments',
      "Each histogram shows the raw samples from one experiment. The red line marks that experiment's sample mean. " +
      'Notice how the position of the red line varies across experiments — that variation is the distribution of x̄.',
      first6),
    well('Data Points',
      'Each point is one experiment. Strips show x̄ (sample mean), s (sample SD), ' +
      'Z (standardized mean using true σ), and T (studentized mean using s).',
      ...swarms),
    well('Visualization', null, mainPlot),
    well('Empirical CDF', null, ...ecdfs),
    well('Summary Statistics', null, statsRow),
    well('Data Preview (first 10 experiments)', null, preview));

  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, popWell, runWell), main));

  const plotTargets = [first6, ...swarms, mainPlot, ...ecdfs];
  plotTargets.forEach((t) => t.replaceChildren(placeholder('Press “Run Experiments!” to begin.')));

  let results = null;
  plotType.onChange(() => results && drawMain(results));

  // ── Simulation ─────────────────────────────────────────────────────────────
  async function run() {
    message.replaceChildren();
    const spec = picker.getSpec();
    const N = Math.round(numExp.get());
    const n = Math.round(nSamp.get());
    const err = validateSpec(spec)
      || (!(N >= 1 && N <= 10000) ? 'Number of experiments must be between 1 and 10,000.' : null)
      || (!(n >= 2 && n <= 10000) ? 'Samples per experiment must be between 2 and 10,000.' : null);
    if (err) { message.append(errorMessage(err)); return; }
    const draws = N * n;
    const ok = await confirmLargeRun(message, draws,
      `${N.toLocaleString('en-US')} experiments × ${n.toLocaleString('en-US')} samples`);
    if (!ok) return;

    runBtn.disabled = true;
    runBtn.textContent = 'Running…';
    // Let the browser repaint the button before the (possibly long) loop
    setTimeout(async () => {
      try {
        results = simulate(spec, N, n);
        await drawAll(results);
      } catch (e) {
        message.append(errorMessage(`Something went wrong: ${e.message}`));
        console.error(e);
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = 'Run Experiments!';
      }
    }, 20);
  }

  function simulate(spec, N, n) {
    const draw = makeSampler(spec);
    const xbar = new Float64Array(N), s = new Float64Array(N);
    const samples6 = [];
    for (let i = 0; i < N; i++) {
      const samp = draw(n);
      xbar[i] = mean(samp);
      s[i] = sd(samp);
      if (i < 6) samples6.push(samp);
    }
    const { mu, sigma } = trueMoments(spec);
    const rootN = Math.sqrt(n);
    const z = Float64Array.from(xbar, (x) => (Number.isFinite(mu) && Number.isFinite(sigma) && sigma > 0
      ? (x - mu) / (sigma / rootN) : NaN));
    const t = Float64Array.from(xbar, (x, i) => (Number.isFinite(mu) ? (x - mu) / (s[i] / rootN) : NaN));
    const xRangeRaw = extent(samples6.flatMap((a) => Array.from(a)));
    return { xbar, s, z, t, mu, sigma, n, samples6, xRangeRaw };
  }

  // ── Drawing ────────────────────────────────────────────────────────────────
  async function drawAll(r) {
    const Plotly = await loadPlotly();
    plotTargets.forEach((t) => t.replaceChildren());
    drawFirst6(Plotly, r);
    drawSwarms(Plotly, r);
    drawMain(r);
    drawEcdfs(Plotly, r);
    drawTables(r);
  }

  function drawFirst6(Plotly, r) {
    const all = r.samples6.flatMap((a) => Array.from(a));
    const [lo, hi] = extent(all);
    const nbins = Math.min(20, Math.max(8, Math.ceil(Math.sqrt(r.samples6[0].length))));
    const xbins = binsFor(all, [lo, hi], nbins);
    const pad = xbins.size === 1 && all.every(Number.isInteger) ? 0.5 : 0;
    const traces = [], shapes = [], annotations = [];
    const layout = baseLayout({
      grid: { rows: 2, columns: 3, pattern: 'independent', xgap: 0.08, ygap: 0.3 },
      title: { text: 'First 6 experiments — red line marks x̄', font: { size: 14 } },
      margin: { l: 50, r: 15, t: 60, b: 45 },
    });
    r.samples6.forEach((samp, i) => {
      const ax = i === 0 ? '' : String(i + 1);
      traces.push({
        type: 'histogram', x: Array.from(samp), xbins, xaxis: `x${ax}`, yaxis: `y${ax}`,
        marker: { color: COLORS.steelblue, opacity: 0.7, line: { color: 'white', width: 1 } },
        hovertemplate: 'value %{x}<br>count %{y}<extra></extra>',
      });
      shapes.push({
        type: 'line', xref: `x${ax}`, yref: `y${ax} domain`, x0: mean(samp), x1: mean(samp), y0: 0, y1: 1,
        line: { color: COLORS.red, width: 2 },
      });
      annotations.push({
        text: `<b>Experiment ${i + 1}</b>`, showarrow: false, xref: `x${ax} domain`, yref: `y${ax} domain`,
        x: 0.5, y: 1.12, font: { size: 12 },
      });
      layout[`xaxis${ax}`] = axisStyle({ range: [lo - pad, hi + pad], title: i >= 3 ? { text: 'Sample Value' } : undefined });
      layout[`yaxis${ax}`] = axisStyle({ title: i % 3 === 0 ? { text: 'Count' } : undefined });
    });
    Object.assign(layout, { shapes, annotations });
    Plotly.newPlot(first6, traces, layout, plotConfig);
  }

  function drawSwarms(Plotly, r) {
    const specs = [
      { v: finite(r.xbar), color: COLORS.steelblue, title: 'Sample Means  x̄', x: 'x̄', range: r.xRangeRaw },
      { v: finite(r.s), color: COLORS.coral, title: 'Sample Standard Deviations  s', x: 's' },
      { v: finite(r.z), color: COLORS.seagreen, title: 'Standardized Means  Z = (x̄ − μ) / (σ / √n)', x: 'Z', range: ZT_LIM },
      { v: finite(r.t), color: COLORS.goldenrod, title: 'Studentized Means  T = (x̄ − μ) / (s / √n)', x: 'T', range: ZT_LIM },
    ];
    specs.forEach((sp, i) => {
      const target = swarms[i];
      if (!sp.v.length) {
        target.replaceChildren(placeholder(`${sp.x} is undefined for this distribution (its true mean or SD does not exist).`));
        return;
      }
      const range = sp.range || extent(sp.v);
      const y = beeswarmOffsets(sp.v, range[0] === range[1] ? [range[0] - 1, range[1] + 1] : range);
      const ymax = Math.max(1, ...Array.from(y, Math.abs)) + 0.8;
      Plotly.newPlot(target, [{
        type: 'scatter', mode: 'markers', x: sp.v, y: Array.from(y),
        marker: { color: sp.color, opacity: 0.6, size: 6 },
        hovertemplate: `${sp.x} = %{x:.4f}<extra></extra>`,
      }], baseLayout({
        title: { text: sp.title, font: { size: 13 } },
        margin: { l: 20, r: 20, t: 30, b: 35 },
        xaxis: axisStyle({ range: sp.range ? [...range] : undefined }),
        yaxis: { visible: false, range: [-ymax, ymax], fixedrange: true },
      }), plotConfig);
    });
  }

  function drawMain(r) {
    const Plotly = window.Plotly;
    const type = plotType.get();
    const clamp = (v) => finite(v).filter((x) => x >= ZT_LIM[0] && x <= ZT_LIM[1]);
    const data = { xbar: Array.from(r.xbar), s: Array.from(r.s), z: clamp(r.z), t: clamp(r.t) };
    const ranges = {
      xbar: extent([...data.xbar, ...r.xRangeRaw]),
      s: extent(data.s),
      z: ZT_LIM,
      t: ZT_LIM,
    };
    const nbins = Math.min(30, Math.max(10, r.xbar.length / 5));
    const titles = { histogram: 'Distributions of Sample Statistics', violin: 'Violin Plot of Sample Statistics', boxplot: 'Box-and-Whisker Plot of Sample Statistics' };
    const layout = baseLayout({
      grid: { rows: 2, columns: 2, pattern: 'independent', xgap: 0.1, ygap: 0.18 },
      title: { text: titles[type], font: { size: 15 } },
      margin: { l: 55, r: 20, t: 70, b: 50 },
    });
    const traces = [], annotations = [];
    STATS.forEach((st, i) => {
      const ax = i === 0 ? '' : String(i + 1);
      const v = data[st.key];
      const base = { xaxis: `x${ax}`, yaxis: `y${ax}`, marker: { color: st.color } };
      if (type === 'histogram') {
        const [lo, hi] = ranges[st.key];
        traces.push({
          ...base, type: 'histogram', x: v,
          xbins: { start: lo, end: hi + (hi - lo) * 1e-9, size: (hi - lo) / nbins || 1 },
          marker: { color: st.color, opacity: 0.7, line: { color: 'white', width: 1 } },
          hovertemplate: `${st.label} %{x}<br>frequency %{y}<extra></extra>`,
        });
        layout[`xaxis${ax}`] = axisStyle({ range: ranges[st.key], title: i >= 2 ? { text: 'Value' } : undefined });
        layout[`yaxis${ax}`] = axisStyle({ title: i % 2 === 0 ? { text: 'Frequency' } : undefined });
      } else {
        const trace = type === 'violin'
          ? { ...base, type: 'violin', y: v, name: st.label, fillcolor: st.color, opacity: 0.8, line: { color: '#333', width: 1 },
            box: { visible: true, fillcolor: 'white', width: 0.12 }, meanline: { visible: false }, points: false, spanmode: 'soft' }
          : { ...base, type: 'box', y: v, name: st.label, fillcolor: st.color, opacity: 0.8, line: { color: '#333', width: 1 },
            boxpoints: 'outliers', marker: { color: '#333', size: 4 } };
        traces.push(trace);
        const yr = st.key === 's' ? undefined : extent([...v, ...ranges[st.key]]);
        layout[`xaxis${ax}`] = axisStyle({ showticklabels: false });
        layout[`yaxis${ax}`] = axisStyle({ range: yr, title: i % 2 === 0 ? { text: 'Value' } : undefined });
      }
      annotations.push({
        text: `<b>${st.label}</b>`, showarrow: false, xref: `x${ax} domain`, yref: `y${ax} domain`,
        x: 0.5, y: 1.08, font: { size: 14 },
      });
      if (!v.length) {
        annotations.push({ text: 'undefined for this distribution', showarrow: false,
          xref: `x${ax} domain`, yref: `y${ax} domain`, x: 0.5, y: 0.5, font: { color: '#777' } });
      }
    });
    layout.annotations = annotations;
    Plotly.newPlot(mainPlot, traces, layout, plotConfig);
  }

  function drawEcdfs(Plotly, r) {
    const step = (v, color, name, dash) => ({ ...ecdfPoints(v), type: 'scatter', mode: 'lines', line: { shape: 'hv', color, width: 2, dash }, name,
      hovertemplate: `${name}: %{x:.3f} → %{y:.3f}<extra></extra>` });
    const curve = (f, name) => {
      const x = Array.from({ length: 201 }, (_, i) => ZT_LIM[0] + (i * (ZT_LIM[1] - ZT_LIM[0])) / 200);
      return { x, y: x.map(f), type: 'scatter', mode: 'lines', line: { color: 'black', width: 2, dash: 'dash' }, name,
        hovertemplate: `${name}: %{x:.3f} → %{y:.3f}<extra></extra>` };
    };
    const lay = (title, xlab, extra = {}) => baseLayout({
      title: { text: title, font: { size: 14 } },
      xaxis: axisStyle({ title: { text: xlab }, ...(extra.xrange ? { range: extra.xrange } : {}) }),
      yaxis: axisStyle({ title: { text: 'Cumulative Probability' }, range: [-0.02, 1.02] }),
      showlegend: Boolean(extra.legend),
      legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.12 },
      margin: { l: 60, r: 20, t: extra.legend ? 60 : 40, b: 45 },
    });
    const z = finite(r.z), t = finite(r.t);
    const df = r.n - 1;
    const plots = [
      [[step(r.xbar, COLORS.steelblue, 'x̄')], lay('Empirical CDF of x̄', 'x̄')],
      [[step(r.s, COLORS.coral, 's')], lay('Empirical CDF of s', 's')],
      [[step(z, COLORS.seagreen, 'Z'), step(t, COLORS.goldenrod, 'T')], lay('Empirical CDF of Z and T', 'Value', { xrange: ZT_LIM, legend: true })],
      [[step(z, COLORS.seagreen, 'Empirical'), curve((x) => pnorm(x, 0, 1), 'N(0,1)')],
        lay('Empirical CDF of Z = (x̄ − μ) / (σ / √n)  vs  N(0,1)', 'Z', { xrange: ZT_LIM, legend: true })],
      [[step(t, COLORS.goldenrod, 'Empirical'), curve((x) => pt(x, df), `t(${df})`)],
        lay('Empirical CDF of T = (x̄ − μ) / (s / √n)  vs  t(n−1)', 'T', { xrange: ZT_LIM, legend: true })],
    ];
    plots.forEach(([traces, layout], i) => Plotly.newPlot(ecdfs[i], traces, layout, plotConfig));
    if (!z.length) ecdfs[3].replaceChildren(placeholder('Z is undefined for this distribution (its true σ does not exist).'));
    if (!t.length) ecdfs[4].replaceChildren(placeholder('T is undefined for this distribution (its true mean does not exist).'));
  }

  function drawTables(r) {
    const table = (v) => {
      const f = finite(v);
      const [mn, mx] = f.length ? extent(f) : [NaN, NaN];
      return statTable([
        ['n', f.length], ['Mean', round(mean(f))], ['Median', round(median(f))],
        ['SD', round(sd(f))], ['Min', round(mn)], ['Max', round(mx)],
      ]);
    };
    statsRow.replaceChildren(...STATS.map((st) => el('div', { class: 'g-col-6 g-col-lg-3' },
      el('h5', { style: 'text-align:center; font-weight:bold' }, st.label), table(r[st.key]))));
    const rows = Array.from({ length: Math.min(10, r.xbar.length) }, (_, i) =>
      [i + 1, round(r.xbar[i]), round(r.s[i]), round(r.z[i]), round(r.t[i])]);
    preview.replaceChildren(statTable(rows, ['Experiment', 'x-bar', 's', 'Z', 'T']));
  }
}
