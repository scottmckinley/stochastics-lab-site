// One-sample analysis (port of server_one_sample.R / ui_one_sample.R).

import { el, well, actionButton, placeholder } from '../lib/ui.js';
import { dataSource, columnPicker, dataPreview } from '../lib/dataUpload.js';
import { mean, sd, median, extent, round, ecdfPoints, beeswarmOffsets } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig } from '../lib/plots.js';

export function mountOneSample(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const column = columnPicker('Select Column to Analyze:');
  const source = dataSource({ onLoad: (data) => {
    column.update(data, data?.defaults.oneSample);
    preview.replaceChildren(data ? dataPreview(data) : placeholder('Choose a CSV file to see its first rows.'));
    if (analyzed) analyze();
  } });
  const analyzeBtn = actionButton('Analyze!', () => { analyzed = true; analyze(); });
  const side = well('Data Upload', null, source.node, column.node, analyzeBtn);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const swarmPlot = el('div', { style: 'height:200px' });
  const histPlot = el('div', { style: 'height:400px' });
  const ecdfPlot = el('div', { style: 'height:300px' });
  const stats = el('div');
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' }, placeholder('Choose a CSV file to see its first rows.'));
  const plots = [swarmPlot, histPlot, ecdfPlot];
  plots.forEach((p) => p.append(placeholder('Choose a file and a column, then press “Analyze!”.')));
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Data Points', null, swarmPlot),
    well('Histogram', null, histPlot),
    well('Empirical CDF', null, ecdfPlot),
    well('Summary Statistics', null, stats),
    well('Data Preview (first 10 rows)', null, preview));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  // Plots appear after the first "Analyze!", then follow the chosen column
  let analyzed = false;
  column.input.addEventListener('change', () => analyzed && analyze());

  async function analyze() {
    const data = source.get();
    const col = data && data.columns.find((c) => c.name === column.get());
    if (!col || !col.values.length) {
      plots.forEach((p) => { p.replaceChildren(placeholder(data ? 'Choose a numeric column.' : 'Choose a CSV file first.')); });
      stats.replaceChildren();
      return;
    }
    const v = col.values;
    await loadPlotly();
    plots.forEach((p) => { if (!p.classList.contains('js-plotly-plot')) p.replaceChildren(); });

    // Data points
    const [lo, hi] = extent(v);
    const off = beeswarmOffsets(v, lo === hi ? [lo - 1, hi + 1] : [lo, hi]);
    const ymax = Math.max(1, ...Array.from(off, Math.abs)) + 0.8;
    window.Plotly.react(swarmPlot, [{
      type: 'scatter', mode: 'markers', x: v, y: Array.from(off),
      marker: { color: COLORS.steelblue, opacity: 0.7, size: 7 },
      hovertemplate: `${col.name} = %{x}<extra></extra>`,
    }], baseLayout({
      margin: { l: 20, r: 20, t: 10, b: 45 },
      xaxis: axisStyle({ title: { text: col.name } }),
      yaxis: { visible: false, range: [-ymax, ymax], fixedrange: true },
    }), plotConfig);

    // Histogram: one bin per value for whole numbers over a narrow range;
    // otherwise 10–30 equal bins (edges between whole numbers for integer data)
    const isInt = v.every((x) => x === Math.floor(x));
    const nb = Math.min(30, Math.max(10, v.length / 10));
    const xbins = isInt && hi - lo <= 50 ? { start: lo - 0.5, end: hi + 0.5, size: 1 }
      : isInt ? { start: lo - 0.5, end: hi + 0.5, size: Math.ceil((hi - lo + 1) / nb) }
      : { start: lo, end: hi + (hi - lo) * 1e-9, size: (hi - lo) / nb || 1 };
    window.Plotly.react(histPlot, [{
      type: 'histogram', x: v, xbins,
      marker: { color: COLORS.steelblue, opacity: 0.7, line: { color: 'white', width: 1 } },
      hovertemplate: `${col.name} %{x}<br>frequency %{y}<extra></extra>`,
    }], baseLayout({
      title: { text: `Histogram of ${col.name}`, font: { size: 14 } },
      margin: { l: 55, r: 20, t: 40, b: 45 },
      xaxis: axisStyle({ title: { text: col.name } }),
      yaxis: axisStyle({ title: { text: 'Frequency' } }),
    }), plotConfig);

    // Empirical CDF
    window.Plotly.react(ecdfPlot, [{
      ...ecdfPoints(v), type: 'scatter', mode: 'lines', line: { shape: 'hv', color: COLORS.steelblue, width: 2 },
      hovertemplate: `${col.name}: %{x}<br>F: %{y:.3f}<extra></extra>`,
    }], baseLayout({
      title: { text: `Empirical CDF of ${col.name}`, font: { size: 14 } },
      margin: { l: 60, r: 20, t: 40, b: 45 },
      xaxis: axisStyle({ title: { text: col.name } }),
      yaxis: axisStyle({ title: { text: 'Cumulative Probability' }, range: [-0.02, 1.02] }),
    }), plotConfig);

    stats.replaceChildren(el('table', { class: 'lab-table', style: 'max-width:420px' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Statistic'), el('th', {}, 'Value'))),
      el('tbody', {}, ...[
        ['Sample Size (n)', v.length],
        ['Missing Values', col.missing],
        ['Mean', round(mean(v))],
        ['Median', round(median(v))],
        ['Standard Deviation', v.length > 1 ? round(sd(v)) : 'NA'],
      ].map(([a, b]) => el('tr', {}, el('td', {}, a), el('td', {}, b))))));
  }
}
