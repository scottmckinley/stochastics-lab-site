// One-sample analysis (port of server_one_sample.R / ui_one_sample.R), with a
// one-sample t-test: confidence intervals in the Data Points box, the test in
// Summary Statistics, and the null hypothesis distribution.

import { el, well, actionButton, placeholder, numericInput, selectInput } from '../lib/ui.js';
import { dataSource, columnPicker, dataPreview } from '../lib/dataUpload.js';
import { mean, sd, median, extent, round, ecdfPoints, beeswarmOffsets } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig, dataBins } from '../lib/plots.js';
import { qt } from '../vendor/stdlib.js';
import {
  ALTERNATIVES, fmtP, pct, tPValue, tInterval, intervalPhrase, verdictPhrase,
  drawNullDistribution, drawIntervalLine,
} from '../lib/inference.js';

export function mountOneSample(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const column = columnPicker('Select Column to Analyze:');
  const source = dataSource({ tool: 'oneSample', onLoad: (data) => {
    const d = data?.defaults.oneSample || {};
    column.update(data, d.column);
    // Examples bring their own H0; a file of your own starts from 0
    if (data) h0.set(Number.isFinite(d.h0) ? d.h0 : 0);
    preview.replaceChildren(data ? dataPreview(data) : placeholder('Choose a CSV file to see its first rows.'));
    if (analyzed) analyze();
  } });
  const analyzeBtn = actionButton('Analyze!', () => { analyzed = true; analyze(); });
  const h0 = numericInput('Mean H<sub>0</sub> (μ<sub>0</sub>):', 0, { step: 0.1 });
  const alt = selectInput('Form of H<sub>A</sub>:', ALTERNATIVES, 'two.sided');
  const alpha = numericInput('Significance Level:', 0.05, { min: 0.001, max: 0.5, step: 0.01 });
  const side = well('Data Upload', null, source.node, column.node, analyzeBtn,
    el('hr'), el('h5', {}, 'Test of the Mean'),
    el('p', { class: 'small text-muted', style: 'margin-bottom:0.5rem' }, 'H₀: μ = the value below, where μ is the mean of the population the data come from.'),
    h0.node, alt.node, alpha.node);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const swarmPlot = el('div', { style: 'height:260px' });
  const ciPlot = el('div', { style: 'height:170px' });
  const ciCaption = el('div', { class: 'null-caption' });
  const histPlot = el('div', { style: 'height:400px' });
  const ecdfPlot = el('div', { style: 'height:300px' });
  const nullPlot = el('div', { style: 'height:320px' });
  const nullCaption = el('div', { class: 'null-caption' });
  const stats = el('div', { class: 'g-col-12 g-col-md-6' });
  const testTable = el('div');
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' }, placeholder('Choose a CSV file to see its first rows.'));
  const plots = [swarmPlot, ciPlot, histPlot, ecdfPlot, nullPlot];
  plots.forEach((p) => p.append(placeholder('Choose a file and a column, then press “Analyze!”.')));
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Data Points', null, swarmPlot,
      el('h5', { class: 'diff-head' }, 'Confidence Interval for the Mean'), ciPlot, ciCaption),
    well('Histogram', null, histPlot),
    well('Empirical CDF', null, ecdfPlot),
    well('Summary Statistics', null, el('div', { class: 'grid' },
      stats,
      el('div', { class: 'g-col-12 g-col-md-6' }, el('h5', { style: 'text-align:center; font-weight:bold' }, 'One-Sample t-Test'), testTable))),
    well('Null Hypothesis Distribution', null, nullPlot, nullCaption),
    well('Data Preview (first 10 rows)', null, preview));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  // Plots appear after the first "Analyze!", then follow the inputs
  let analyzed = false;
  column.input.addEventListener('change', () => analyzed && analyze());
  h0.input.addEventListener('input', () => analyzed && test());
  alt.input.addEventListener('change', () => analyzed && test());
  // α sets the confidence level of every interval, so redraw everything
  alpha.input.addEventListener('input', () => analyzed && analyze());

  const level = () => { const a = alpha.get(); return a > 0 && a < 1 ? a : 0.05; };
  const table = (rows, style = '') => el('table', { class: 'lab-table', style },
    el('thead', {}, el('tr', {}, el('th', {}, 'Statistic'), el('th', {}, 'Value'))),
    el('tbody', {}, ...rows.map(([a, b]) => el('tr', {}, el('td', {}, a), el('td', {}, b)))));

  let current = null; // { name, values }

  // t-test table, confidence-interval number line and null distribution
  function test() {
    if (!current) return;
    const { name, values: v } = current;
    if (v.length < 2) {
      testTable.replaceChildren(el('p', { class: 'text-muted' }, 'The test needs at least 2 values.'));
      [ciPlot, nullPlot].forEach((p) => { window.Plotly?.purge(p); p.replaceChildren(placeholder('The test needs at least 2 values.')); });
      [ciCaption, nullCaption].forEach((c) => c.replaceChildren());
      return;
    }
    const mu0 = h0.get(), side = alt.get(), a = level();
    const xbar = mean(v), se = sd(v) / Math.sqrt(v.length), df = v.length - 1;
    const t = (xbar - mu0) / se;
    const p = tPValue(t, df, side);
    const rows = [['t-statistic', round(t)], ['Degrees of Freedom', df], ['p-value', fmtP(p)]];
    const a0 = alpha.get();
    if (Number.isFinite(p) && a0 > 0 && a0 < 1) rows.push([`Decision at α = ${a0}`, p < a0 ? 'Reject H₀' : 'Do not reject H₀']);
    testTable.replaceChildren(table(rows, 'width:100%'));

    const ci = se > 0 ? tInterval(xbar, se, df, a, side) : [NaN, NaN];
    drawIntervalLine(ciPlot, { est: xbar, lo: ci[0], hi: ci[1], h0: mu0, se, axisTitle: `mean of ${name}`, estLabel: 'x̄' });
    ciCaption.replaceChildren(Number.isFinite(mu0) && !Number.isNaN(ci[0]) ? el('p', {},
      `The dot is the sample mean x̄ = ${round(xbar)}, and ${intervalPhrase(a, side, ci, 'μ')}. ${verdictPhrase(mu0, ci, a)}`) : '');
    drawNullDistribution(nullPlot, nullCaption, { t, df, p, alt: side, h0Text: `μ = ${Number.isFinite(mu0) ? mu0 : 'NA'}` });
  }

  async function analyze() {
    const data = source.get();
    const col = data && data.columns.find((c) => c.name === column.get());
    if (!col || !col.values.length) {
      current = null;
      plots.forEach((p) => { window.Plotly?.purge(p); p.replaceChildren(placeholder(data ? 'Choose a numeric column.' : 'Choose a CSV file first.')); });
      [stats, testTable, ciCaption, nullCaption].forEach((t) => t.replaceChildren());
      return;
    }
    const v = col.values;
    current = { name: col.name, values: v };
    stats.replaceChildren(table([
      ['Sample Size (n)', v.length],
      ['Missing Values', col.missing],
      ['Mean', round(mean(v))],
      ['Median', round(median(v))],
      ['Standard Deviation', v.length > 1 ? round(sd(v)) : 'NA'],
    ], 'width:100%'));
    test();

    await loadPlotly();
    [swarmPlot, histPlot, ecdfPlot].forEach((p) => { if (!p.classList.contains('js-plotly-plot')) p.replaceChildren(); });

    // Data points, and below them the mean with its (1 − α) confidence interval
    const [lo, hi] = extent(v);
    const off = beeswarmOffsets(v, lo === hi ? [lo - 1, hi + 1] : [lo, hi]);
    const m = Math.max(1, ...Array.from(off, Math.abs));
    const scale = Math.min(0.5 / m, 0.07);
    const traces = [{
      type: 'scatter', mode: 'markers', x: v, y: Array.from(off, (o) => 0.6 + o * scale), showlegend: false,
      marker: { color: COLORS.steelblue, opacity: 0.7, size: 7 },
      hovertemplate: `${col.name} = %{x}<extra></extra>`,
    }];
    const annotations = [];
    if (v.length > 1) {
      const a = level();
      const xbar = mean(v), h = qt(1 - a / 2, v.length - 1) * sd(v) / Math.sqrt(v.length);
      traces.push({
        type: 'scatter', mode: 'markers', x: [xbar], y: [-0.35], showlegend: false,
        marker: { color: COLORS.steelblue, size: 10, symbol: 'diamond', line: { color: '#333', width: 1 } },
        error_x: { type: 'data', array: [h], arrayminus: [h], color: COLORS.steelblue, thickness: 3, width: 6 },
        hovertemplate: `mean ${round(xbar)}<br>${pct(a)} CI (${round(xbar - h)}, ${round(xbar + h)})<extra></extra>`,
      });
      annotations.push({ x: 1, xref: 'paper', xanchor: 'right', y: -0.35, yanchor: 'middle', showarrow: false,
        text: `mean ± ${pct(a)} CI`, font: { size: 11, color: '#555' } });
    }
    window.Plotly.react(swarmPlot, traces, baseLayout({
      margin: { l: 20, r: 20, t: 10, b: 45 },
      xaxis: axisStyle({ title: { text: col.name } }),
      yaxis: { visible: false, range: [-0.65, 1.2], fixedrange: true },
      shapes: [{ type: 'line', xref: 'paper', x0: 0, x1: 1, y0: -0.08, y1: -0.08, line: { color: '#ccc', width: 1 } }],
      annotations,
    }), plotConfig);

    window.Plotly.react(histPlot, [{
      type: 'histogram', x: v, xbins: dataBins(v),
      marker: { color: COLORS.steelblue, opacity: 0.7, line: { color: 'white', width: 1 } },
      hovertemplate: `${col.name} %{x}<br>frequency %{y}<extra></extra>`,
    }], baseLayout({
      title: { text: `Histogram of ${col.name}`, font: { size: 14 } },
      margin: { l: 55, r: 20, t: 40, b: 45 },
      xaxis: axisStyle({ title: { text: col.name } }),
      yaxis: axisStyle({ title: { text: 'Frequency' } }),
    }), plotConfig);

    window.Plotly.react(ecdfPlot, [{
      ...ecdfPoints(v), type: 'scatter', mode: 'lines', line: { shape: 'hv', color: COLORS.steelblue, width: 2 },
      hovertemplate: `${col.name}: %{x}<br>F: %{y:.3f}<extra></extra>`,
    }], baseLayout({
      title: { text: `Empirical CDF of ${col.name}`, font: { size: 14 } },
      margin: { l: 60, r: 20, t: 40, b: 45 },
      xaxis: axisStyle({ title: { text: col.name } }),
      yaxis: axisStyle({ title: { text: 'Cumulative Probability' }, range: [-0.02, 1.02] }),
    }), plotConfig);
  }
}
