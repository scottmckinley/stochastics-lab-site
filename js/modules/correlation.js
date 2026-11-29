// Two-sample: Correlation (port of server_two_sample_correlation.R / ui_two_sample_correlation.R).
// Scatter plot with least-squares line and an optional 95% confidence or
// prediction band (with a count of points inside it), regression
// tests against user-chosen null values, r and R², and summaries of X and Y.

import { el, well, actionButton, placeholder, numericInput, selectInput, radioButtons } from '../lib/ui.js';
import { dataSource, columnPicker, dataPreview, rowNumbers } from '../lib/dataUpload.js';
import { mean, sd, median, round } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle, plotConfig } from '../lib/plots.js';
import { pt, qt } from '../vendor/stdlib.js';

const ALTERNATIVES = [
  { value: 'two.sided', label: 'Two-sided' },
  { value: 'greater', label: 'One-sided >' },
  { value: 'less', label: 'One-sided <' },
];

const pValue = (t, df, alt) =>
  alt === 'two.sided' ? 2 * pt(-Math.abs(t), df) : alt === 'greater' ? 1 - pt(t, df) : pt(t, df);
const fmtP = (p) => (!Number.isFinite(p) ? 'NA' : p < 0.0001 ? '< 0.0001' : round(p));

// Least-squares fit of y on x
export function fitLine(x, y) {
  const n = x.length;
  const mx = mean(x), my = mean(y);
  let sxx = 0, sxy = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i] - mx, dy = y[i] - my;
    sxx += dx * dx; sxy += dx * dy; syy += dy * dy;
  }
  const b1 = sxy / sxx, b0 = my - b1 * mx;
  const sse = Math.max(0, syy - b1 * sxy);
  const df = n - 2;
  const s = Math.sqrt(sse / df);
  return {
    n, df, b0, b1, mx, sxx, s,
    se0: s * Math.sqrt(1 / n + (mx * mx) / sxx),
    se1: s / Math.sqrt(sxx),
    r: sxy / Math.sqrt(sxx * syy),
  };
}

export function mountCorrelation(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const colX = columnPicker('Select X Variable:');
  const colY = columnPicker('Select Y Variable:');
  const source = dataSource({ tool: 'correlation', onLoad: (data) => {
    const numeric = data ? data.columns.filter((c) => c.numeric).map((c) => c.name) : [];
    const d = data?.defaults.correlation || {};
    colX.update(data, d.x ?? numeric[0]);
    colY.update(data, d.y ?? numeric[1]);
    preview.replaceChildren(data ? dataPreview(data) : placeholder('Choose a CSV file to see its first rows.'));
    if (analyzed) analyze();
  } });
  const analyzeBtn = actionButton('Analyze!', () => { analyzed = true; analyze(); });

  const h0Int = numericInput('Intercept H<sub>0</sub>:', 0, { step: 0.1 });
  const altInt = selectInput('Intercept H<sub>A</sub> form:', ALTERNATIVES, 'two.sided');
  const h0Slope = numericInput('Slope H<sub>0</sub>:', 0, { step: 0.1 });
  const altSlope = selectInput('Slope H<sub>A</sub> form:', ALTERNATIVES, 'two.sided');

  const side = well('Data Upload', null, source.node, colX.node, colY.node, analyzeBtn,
    el('hr'), el('h5', {}, 'Regression Null Hypotheses'),
    h0Int.node, altInt.node, h0Slope.node, altSlope.node);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const scatter = el('div', { style: 'height:420px' }, placeholder('Choose X and Y, then press “Analyze!”.'));
  const band = radioButtons('Band:', [
    { value: 'none', label: 'None' },
    { value: 'confidence', label: 'Confidence (mean response)' },
    { value: 'prediction', label: 'Prediction (new observation)' },
  ], 'none', { inline: true });
  const coverage = el('div', { class: 'band-coverage' });
  const regTable = el('div', { class: 'g-col-12 g-col-md-8' });
  const corrTable = el('div', { class: 'g-col-12 g-col-md-4' });
  const statsX = el('div');
  const statsY = el('div');
  const preview = el('div', { style: 'overflow-x:auto; max-width:100%' }, placeholder('Choose a CSV file to see its first rows.'));
  const varHead = (t) => el('h5', { style: 'text-align:center; font-weight:bold' }, t);
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Scatter Plot with Regression Line', null, band.node, scatter, coverage),
    well('Regression Results', null, el('div', { class: 'grid' }, regTable, corrTable)),
    well('Summary Statistics', null, el('div', { class: 'grid' },
      el('div', { class: 'g-col-12 g-col-md-6' }, varHead('X Variable'), statsX),
      el('div', { class: 'g-col-12 g-col-md-6' }, varHead('Y Variable'), statsY))),
    well('Data Preview (first 10 rows)', null, preview));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  // Results appear after the first "Analyze!", then follow the inputs
  let analyzed = false;
  [colX.input, colY.input].forEach((i) => i.addEventListener('change', () => analyzed && analyze()));
  [h0Int.input, h0Slope.input].forEach((i) => i.addEventListener('input', () => analyzed && tables()));
  [altInt.input, altSlope.input].forEach((i) => i.addEventListener('change', () => analyzed && tables()));
  band.onChange(() => analyzed && analyze());

  let fit = null;
  const clear = (msg) => {
    fit = null;
    scatter.replaceChildren(placeholder(msg));
    coverage.replaceChildren();
    [regTable, corrTable, statsX, statsY].forEach((t) => t.replaceChildren());
  };

  const table = (headers, rows, style = '') => el('table', { class: 'lab-table', style },
    el('thead', {}, el('tr', {}, ...headers.map((h) => el('th', { html: h })))),
    el('tbody', {}, ...rows.map((r) => el('tr', {}, ...r.map((v) => el('td', {}, v))))));

  function tables() {
    if (!fit) return;
    const row = (name, est, se, h0in, altIn) => {
      const h0 = h0in.get();
      const t = (est - h0) / se;
      return [name, round(est), Number.isFinite(h0) ? h0 : 'NA', round(t), fmtP(pValue(t, fit.df, altIn.get()))];
    };
    regTable.replaceChildren(table(['Parameter', 'Estimate', 'H<sub>0</sub>', 't-statistic', 'p-value'], [
      row('Intercept', fit.b0, fit.se0, h0Int, altInt),
      row('Slope', fit.b1, fit.se1, h0Slope, altSlope),
    ]));
    corrTable.replaceChildren(table(['Statistic', 'Value'], [
      ['Paired Observations (n)', fit.n],
      ['Correlation (r)', round(fit.r)],
      ['R-squared (R²)', round(fit.r * fit.r)],
    ]));
  }

  async function analyze() {
    const data = source.get();
    const cx = data && data.columns.find((c) => c.name === colX.get());
    const cy = data && data.columns.find((c) => c.name === colY.get());
    if (!cx || !cy) { clear(data ? 'Choose two numeric columns.' : 'Choose a CSV file first.'); return; }

    // Keep only rows where both X and Y are present
    const xs = rowNumbers(cx), ys = rowNumbers(cy);
    // Label each point with the first text column (e.g. a team name), if any
    const labelCol = data.columns.find((c) => !c.numeric);
    const x = [], y = [], labels = [];
    xs.forEach((xv, i) => {
      if (Number.isFinite(xv) && Number.isFinite(ys[i])) { x.push(xv); y.push(ys[i]); labels.push(labelCol ? labelCol.raw[i] : `Row ${i + 1}`); }
    });
    if (x.length < 3) { clear('At least 3 rows with both X and Y are needed for a regression.'); return; }
    if (Math.min(...x) === Math.max(...x)) { clear(`Every value of ${cx.name} is the same, so no line can be fitted.`); return; }

    fit = fitLine(x, y);
    const summary = (v) => table(['Statistic', 'Value'], [
      ['n', v.length], ['Mean', round(mean(v))], ['Median', round(median(v))], ['SD', round(sd(v))],
    ], 'width:100%');
    statsX.replaceChildren(summary(x));
    statsY.replaceChildren(summary(y));
    tables();

    // Optional 95% band. Confidence: for the mean response at x (as ggplot's
    // geom_smooth). Prediction: for one new observation at x (adds 1 under the root).
    await loadPlotly();
    if (!scatter.classList.contains('js-plotly-plot')) scatter.replaceChildren();
    const lo = Math.min(...x), hi = Math.max(...x);
    const gx = Array.from({ length: 81 }, (_, i) => lo + ((hi - lo) * i) / 80);
    const gy = gx.map((v) => fit.b0 + fit.b1 * v);
    const kind = band.get();
    const extra = kind === 'prediction' ? 1 : 0;
    const tq = qt(0.975, fit.df);
    const halfAt = (v) => tq * fit.s * Math.sqrt(extra + 1 / fit.n + (v - fit.mx) ** 2 / fit.sxx);
    const bandTrace = [];
    coverage.replaceChildren();
    if (kind !== 'none' && fit.s > 0) {
      const half = gx.map(halfAt);
      bandTrace.push({
        type: 'scatter', mode: 'lines', x: [...gx, ...gx.slice().reverse()],
        y: [...gy.map((v, i) => v + half[i]), ...gy.map((v, i) => v - half[i]).reverse()],
        fill: 'toself', line: { width: 0 }, hoverinfo: 'skip', name: `95% ${kind} band`,
        fillcolor: kind === 'prediction' ? 'rgba(205,155,29,0.20)' : 'rgba(150,150,150,0.30)',
      });
      // How many data points fall inside the band
      const inside = x.filter((v, i) => Math.abs(y[i] - (fit.b0 + fit.b1 * v)) <= halfAt(v)).length;
      const pct = ((100 * inside) / x.length).toFixed(0);
      coverage.append(`${inside.toLocaleString('en-US')} of ${x.length.toLocaleString('en-US')} points (${pct}%) fall inside the 95% ${kind} band.`);
    }

    window.Plotly.react(scatter, [
      ...bandTrace,
      {
        type: 'scatter', mode: 'markers', x, y, text: labels, name: 'Data',
        marker: { color: COLORS.steelblue, opacity: 0.6, size: 7 },
        hovertemplate: `%{text}<br>${cx.name} = %{x}<br>${cy.name} = %{y}<extra></extra>`,
      },
      {
        type: 'scatter', mode: 'lines', x: gx, y: gy, name: 'Least-squares line',
        line: { color: COLORS.coral, width: 2.5, dash: 'dash' },
        hovertemplate: `ŷ = ${round(fit.b0)} + ${round(fit.b1)}·x<br>at x = %{x:.3f}: ŷ = %{y:.3f}<extra></extra>`,
      },
    ], baseLayout({
      title: { text: `Scatter Plot: ${cx.name} vs ${cy.name}`, font: { size: 14 } },
      margin: { l: 60, r: 20, t: 40, b: 50 },
      showlegend: false,
      xaxis: axisStyle({ title: { text: cx.name } }),
      yaxis: axisStyle({ title: { text: cy.name } }),
    }), plotConfig);
  }
}
