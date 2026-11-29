// Two-sample analysis (port of server_two_sample.R / ui_two_sample.R).
// Compares two groups of numbers from one file, either two numeric columns or
// one column split by a column of categories (e.g. Division = D1 / D2): data
// points, histograms / violin / box plot, empirical CDFs, summaries and
// Welch's two-sample t-test.

import { el, well, actionButton, placeholder, numericInput, selectInput, radioButtons } from '../lib/ui.js';
import { dataSource, columnPicker, dataPreview, rowNumbers, groupPicker, splitByGroup, analysisColumns } from '../lib/dataUpload.js';
import { mean, sd, median, round, ecdfPoints, beeswarmOffsets } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig, dataBins } from '../lib/plots.js';
import { pt } from '../vendor/stdlib.js';

const ALTERNATIVES = [
  { value: 'two.sided', label: 'Two-sided (≠)' },
  { value: 'greater', label: 'One-sided (>)' },
  { value: 'less', label: 'One-sided (<)' },
];
const FILL = [COLORS.steelblue, COLORS.coral];
const fmtP = (p) => (!Number.isFinite(p) ? 'NA' : p < 0.0001 ? '< 0.0001' : round(p));

// Welch's two-sample t-test of H0: mean1 − mean2 = d0 (as R's t.test)
export function welch(a, b, d0, alt) {
  const v1 = sd(a) ** 2 / a.length, v2 = sd(b) ** 2 / b.length;
  const se = Math.sqrt(v1 + v2);
  const t = (mean(a) - mean(b) - d0) / se;
  const df = (v1 + v2) ** 2 / (v1 ** 2 / (a.length - 1) + v2 ** 2 / (b.length - 1));
  const p = alt === 'two.sided' ? 2 * pt(-Math.abs(t), df) : alt === 'greater' ? 1 - pt(t, df) : pt(t, df);
  return { t, df, p };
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
  const swarmPlot = el('div', { style: 'height:240px' });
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
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Data Points', null, swarmPlot),
    well('Visualization', null, mainPlot),
    well('Empirical CDF', null, ecdfPlot),
    well('Summary Statistics', null, el('div', { class: 'grid' },
      el('div', { class: 'g-col-12 g-col-md-4' }, head1, stats1),
      el('div', { class: 'g-col-12 g-col-md-4' }, head2, stats2),
      el('div', { class: 'g-col-12 g-col-md-4' }, el('h5', { style: 'text-align:center; font-weight:bold' }, 'Two-Sample t-Test'), testTable, pairedNote))),
    well('Data Preview (first 10 rows)', null, preview));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));
  showMode();

  // Results appear after the first "Analyze!", then follow the inputs
  let analyzed = false;
  [colOne.input, colTwo.input].forEach((i) => i.addEventListener('change', () => analyzed && analyze()));
  plotType.onChange(() => analyzed && analyze());
  mode.onChange(() => { showMode(); if (analyzed) analyze(); });
  [h0.input, alpha.input].forEach((i) => i.addEventListener('input', () => analyzed && test()));
  alt.input.addEventListener('change', () => analyzed && test());

  let samples = null;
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
    const { t, df, p } = welch(a.values, b.values, Number.isFinite(d0) ? d0 : NaN, alt.get());
    const a0 = alpha.get();
    const rows = [['t-statistic', round(t)], ['Degrees of Freedom', round(df, 2)], ['p-value', fmtP(p)]];
    if (Number.isFinite(p) && a0 > 0 && a0 < 1) {
      rows.push([`Decision at α = ${a0}`, p < a0 ? 'Reject H₀' : 'Do not reject H₀']);
    }
    testTable.replaceChildren(table(rows));
  }

  const clear = (msg) => {
    samples = null;
    plots.forEach((p) => { window.Plotly?.purge(p); p.replaceChildren(placeholder(msg)); });
    [stats1, stats2, testTable].forEach((t) => t.replaceChildren());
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
    P.react(swarmPlot, swarm, baseLayout({
      margin: { l: 20, r: 20, t: 30, b: 45 },
      showlegend: true, legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.12 },
      xaxis: axisStyle({ title: { text: valueLabel } }),
      yaxis: { visible: false, range: [-0.55, 1.55], fixedrange: true },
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
