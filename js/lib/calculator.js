// Shared engine for the probability calculators (discrete and continuous).
//
// A calculator is defined by a set of families. Each family supplies:
//   label, params [{key, label, value, min, max, step, slider}], check(p) → error | null,
//     (a param with `choices: [{ value, label }]` is shown as radio buttons)
//     (slider: [lo, hi] default slider range; either end may be a function of
//      the current parameters, e.g. K's upper end is N)
//   title(p), moments(p) → { mean, variance } (NaN where undefined),
//   cdf(p, x),
//   discrete:   support(p) → array of integers, pmf(p, x)
//   continuous: range(p) → [lo, hi], pdf(p, x), quantile(p, q)
//   essentials: { density, cdf, mean, median, sd } — each { tex, note? } (LaTeX
//               shown in the Distribution Essentials box; tex may be null).
//               May instead be a function of the parameters returning that object.
//   sample(p) → () => one random draw (used by Generate Samples)
// Optional:
//   customInput() → { node, get } replaces the numeric parameter inputs
//                   (e.g. a values/weights table); get() returns the params
//   below(p, x) → P(X < x); defaults to F(⌈x⌉ − 1) for integer-valued families

import { el, well, selectInput, radioButtons, tex, numericInput, actionButton, errorMessage, confirmLargeRun } from './ui.js';
import { downloadCSV } from './stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle } from './plots.js';

const RESTRICTIONS = {
  none: null,
  middle95: { lo: 0.025, hi: 0.975, label: 'Middle 95%' },
  middle99: { lo: 0.005, hi: 0.995, label: 'Middle 99%' },
  middle999: { lo: 0.0005, hi: 0.9995, label: 'Middle 99.9%' },
};
const plotConfig = { responsive: true, displayModeBar: false };
const GUIDE = { color: 'rgba(255,127,80,0.4)', width: 1.5 };
const BAR = { color: COLORS.coral, width: 3 };
const clamp01 = (p) => Math.min(1, Math.max(0, p));
const fmt4 = (v) => (Number.isFinite(v) ? String(+v.toFixed(4)) : 'Undefined');

// A number box with a slider underneath, kept in sync. Dragging updates the
// box; typing moves the slider, and a typed value outside the slider's range
// stretches the range to include it (the stretch lasts until the page reloads).
let linkedId = 0;
export function linkedInput({ label, ariaLabel, value, step = 0.1, min, max, onChange, limit }) {
  const id = `calc-in-${++linkedId}`;
  // The box's arrow keys step by `step`. Browsers count steps from `min`, so a
  // min/max that isn't a multiple of the step is left off the box (the
  // calculator's own checks still catch invalid values).
  const onGrid = (v) => v === undefined || Math.abs(v / step - Math.round(v / step)) < 1e-9;
  const box = el('input', { type: 'number', id, class: 'form-control', value, step,
    min: onGrid(min) ? min : undefined, max: onGrid(max) ? max : undefined });
  const slider = el('input', { type: 'range', class: 'form-range', 'aria-label': ariaLabel || label || 'value', step });
  let base = [0, 1];
  let ext = [Infinity, -Infinity];
  const get = () => (box.value.trim() === '' ? NaN : Number(box.value));
  const fit = () => {
    const v = get();
    const lo = Math.min(base[0], ext[0], Number.isFinite(v) ? v : Infinity);
    const hi = Math.max(base[1], ext[1], Number.isFinite(v) ? v : -Infinity);
    // Align the ends to the step grid so slider positions land on round values
    const gLo = Math.floor(lo / step + 1e-9) * step, gHi = Math.ceil(hi / step - 1e-9) * step;
    slider.min = +gLo.toFixed(12);
    slider.max = +(gHi > gLo ? gHi : gLo + step).toFixed(12);
    slider.step = step;
    if (Number.isFinite(v)) slider.value = v;
  };
  const decimals = () => Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  slider.addEventListener('input', () => {
    let v = Number(slider.value);
    // Optional bounds from other inputs (e.g. interval ends can't cross)
    if (limit) {
      const [lo, hi] = limit();
      if (Number.isFinite(lo) && v < lo) v = lo;
      if (Number.isFinite(hi) && v > hi) v = hi;
      slider.value = v;
    }
    box.value = +v.toFixed(decimals());
    onChange('drag');
  });
  box.addEventListener('input', () => {
    const v = get();
    if (Number.isFinite(v)) { ext = [Math.min(ext[0], v), Math.max(ext[1], v)]; fit(); }
    onChange('type');
  });
  const setStep = (st) => { step = st; box.step = st; fit(); };
  const setBase = (lo, hi) => { if (Number.isFinite(lo) && Number.isFinite(hi)) { base = [lo, hi]; fit(); } };
  const node = label
    ? el('div', { class: 'calc-param' }, el('label', { for: id, html: label }), box, slider)
    : null;
  return { node, box, slider, get, setBase, setStep };
}

// A "nice" slider step giving roughly 200 positions across [lo, hi]
const niceStep = (lo, hi) => 10 ** Math.floor(Math.log10((hi - lo) / 200 || 1));
const resolve = (v, p) => (typeof v === 'function' ? v(p) : v);

export function mountCalculator(root, { kind, families, selected, calcDefaults }) {
  const discrete = kind === 'discrete';

  // ── Sidebar ────────────────────────────────────────────────────────────────
  const side = well('Distribution Selection');
  const select = selectInput('Choose Distribution:',
    Object.entries(families).map(([value, f]) => ({ value, label: f.label })), selected);
  side.append(select.node);
  const panels = {};
  for (const [key, f] of Object.entries(families)) {
    const panel = el('div', { style: 'display:none' });
    if (f.customInput) {
      const c = f.customInput();
      panel.append(c.node);
      panel.addEventListener('input', () => onInput('type'));
      panels[key] = { panel, get: c.get, updateRanges: () => {} };
      side.append(panel);
      continue;
    }
    const inputs = f.params.map((d) => ({ d, ctl: d.choices ? choiceInput(d) : linkedInput({ label: d.label, value: d.value,
      step: d.step ?? 0.1, min: d.min, max: d.max, onChange: onInput }) }));
    inputs.forEach((i) => panel.append(i.ctl.node));
    const get = () => Object.fromEntries(inputs.map((i) => [i.d.key, i.ctl.get()]));
    // Slider ranges, recomputed as parameters change (e.g. K can go up to N)
    const updateRanges = () => {
      const cur = get();
      inputs.forEach(({ d, ctl }) => {
        if (d.choices) return;
        const [lo, hi] = d.slider || [d.min ?? 0, d.max ?? 10];
        ctl.setBase(resolve(lo, cur), resolve(hi, cur));
      });
    };
    updateRanges();
    panels[key] = { panel, get, updateRanges };
    side.append(panel);
  }
  // Radio-button parameter (e.g. the Geometric's minimum value 0 or 1)
  function choiceInput(d) {
    const r = radioButtons(d.label, d.choices.map((c) => ({ value: String(c.value), label: c.label })), String(d.value));
    r.onChange(() => onInput('drag'));
    r.node.classList.add('calc-choice');
    return { node: r.node, get: () => Number(r.get()) };
  }

  const restriction = selectInput('Range Restriction:', [
    { value: 'none', label: 'No restriction' },
    { value: 'middle95', label: 'Middle 95%' },
    { value: 'middle99', label: 'Middle 99%' },
    { value: 'middle999', label: 'Middle 99.9%' },
  ], 'none');
  side.append(restriction.node);
  const essentials = el('div', { class: 'well essentials' });

  // Generate Samples: draws from the selected distribution, one column per
  // experiment, for students to download as a CSV
  const genN = numericInput('Number of Experiments:', 10, { min: 1, max: 10000, step: 1 });
  const genSize = numericInput('Number of Samples per Experiment:', 30, { min: 1, max: 10000, step: 1 });
  const genMsg = el('div');
  const genBtn = actionButton('Run Experiments!', () => generate());
  const generateWell = well('Generate Samples',
    'Draw random samples from the distribution above. Each experiment becomes one column of the CSV file.',
    genN.node, genSize.node, genBtn, genMsg);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const errorBox = el('div', { class: 'lab-error', style: 'display:none' });
  const densPlot = el('div', { style: 'height:280px' });
  const cdfPlot = el('div', { style: 'height:280px' });
  const summary = el('div');
  const calcType = radioButtons(null, [
    { label: 'Left Tail', value: 'left' },
    { label: 'Middle Interval', value: 'middle' },
    { label: 'Right Tail', value: 'right' },
  ], 'left', { inline: true });
  // Probability inputs: a box in the formula, with a slider spanning the plotted range
  const query = (v, label, limit) => linkedInput({ value: v, step: discrete ? 1 : 0.01, label: null, onChange: onInput, ariaLabel: label, limit });
  const leftIn = query(calcDefaults.left, 'x for P(X ≤ x)'), rightIn = query(calcDefaults.right, 'x for P(X ≥ x)');
  // The interval's sliders can't cross: lower stops at upper, upper at lower
  const midLo = query(calcDefaults.lower, 'lower end of the interval', () => [-Infinity, midHi.get()]);
  const midHi = query(calcDefaults.upper, 'upper end of the interval', () => [midLo.get(), Infinity]);
  const sliderRow = (...items) => el('div', { class: 'calc-sliders' },
    ...items.map(([lab, c]) => el('div', { class: 'calc-slider' }, lab ? el('span', { class: 'calc-slider-label' }, lab) : null, c.slider)));
  const out = { left: el('span', { class: 'calc-result' }), right: el('span', { class: 'calc-result' }), middle: el('span', { class: 'calc-result' }) };
  const rows = {
    left: el('div', {}, el('div', { class: 'calc-row' }, 'P( X ≤ ', leftIn.box, ' ) = ', out.left), sliderRow([null, leftIn])),
    middle: el('div', {}, el('div', { class: 'calc-row' }, 'P( ', midLo.box, ' ≤ X ≤ ', midHi.box, ' ) = ', out.middle),
      sliderRow(['lower', midLo], ['upper', midHi])),
    right: el('div', {}, el('div', { class: 'calc-row' }, 'P( X ≥ ', rightIn.box, ' ) = ', out.right), sliderRow([null, rightIn])),
  };

  const samplesInfo = el('p');
  const samplesTable = el('div', { style: 'overflow-x:auto; max-width:100%' });
  const samplesDownload = el('button', { type: 'button', class: 'btn btn-success', onclick: () => downloadSamples() },
    'Download CSV');
  const samplesWell = well('Generated Samples', null, samplesInfo, samplesTable, samplesDownload);
  samplesWell.style.display = 'none';

  const main = el('div', { class: 'g-col-12 g-col-lg-8' }, well(null, null,
    el('h4', {}, discrete ? 'Probability Mass Function' : 'Probability Density Function'),
    errorBox, densPlot,
    el('h4', {}, 'Cumulative Distribution Function'), cdfPlot, el('br'),
    el('div', { class: 'grid' },
      el('div', { class: 'g-col-12 g-col-md-4' }, el('h5', {}, 'Summary Statistics'), summary),
      el('div', { class: 'g-col-12 g-col-md-8' }, el('h5', {}, 'Probability Calculations'),
        calcType.node, ...Object.values(rows)))), samplesWell);
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side, generateWell, essentials), main));

  const showPanel = () => {
    for (const [k, p] of Object.entries(panels)) p.panel.style.display = k === select.get() ? '' : 'none';
  };
  select.input.addEventListener('change', () => { showPanel(); draw(); });
  restriction.input.addEventListener('change', () => draw());
  calcType.onChange(() => draw());
  showPanel();

  // Typing redraws shortly after typing stops; dragging redraws every frame
  let timer = null;
  let framePending = false;
  function onInput(how) {
    if (how === 'drag') {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(() => { framePending = false; draw(); });
    } else {
      clearTimeout(timer);
      timer = setTimeout(draw, 150);
    }
  }

  const num = (c) => c.get();

  // ── Drawing ────────────────────────────────────────────────────────────────
  async function draw() {
    const fam = families[select.get()];
    const p = panels[select.get()].get();
    panels[select.get()].updateRanges();
    const err = !fam.customInput && Object.values(p).some((v) => !Number.isFinite(v))
      ? 'Please fill in every parameter.' : fam.check(p);
    for (const r of Object.entries(rows)) r[1].style.display = r[0] === calcType.get() ? '' : 'none';
    if (err) {
      errorBox.textContent = `Invalid parameters: ${err}`;
      errorBox.style.display = '';
      [densPlot, cdfPlot].forEach((d) => { d.style.visibility = 'hidden'; });
      summary.replaceChildren();
      drawEssentials(fam, null, p);
      Object.values(out).forEach((o) => { o.textContent = '—'; });
      return;
    }
    errorBox.style.display = 'none';
    [densPlot, cdfPlot].forEach((d) => { d.style.visibility = ''; });
    await loadPlotly();
    [densPlot, cdfPlot].forEach((d) => { if (!d.classList.contains('js-plotly-plot')) d.replaceChildren(); });
    if (discrete) drawDiscrete(fam, p); else drawContinuous(fam, p);
    drawSummary(fam, p);
    drawEssentials(fam, p, p);
    drawProbabilities(fam, p);
  }

  // Selected region as a predicate on x
  function selection() {
    switch (calcType.get()) {
      case 'left': { const v = num(leftIn); return (x) => x <= v; }
      case 'right': { const v = num(rightIn); return (x) => x >= v; }
      default: { const a = num(midLo), b = num(midHi); return (x) => x >= a && x <= b; }
    }
  }

  // Coral guide lines on the CDF: L-shapes from the y-axis to each endpoint,
  // and a thick bar on the y-axis spanning the probability.
  function guides(xMin, xMax, lowerF, upperF, lowerX, upperX) {
    const s = [];
    const seg = (x0, y0, x1, y1, line = GUIDE) => s.push({ type: 'line', x0, y0, x1, y1, line });
    if (lowerX !== null) { seg(xMin, lowerF, lowerX, lowerF); seg(lowerX, 0, lowerX, lowerF); }
    if (upperX !== null) { seg(xMin, upperF, upperX, upperF); seg(upperX, 0, upperX, upperF); }
    else seg(xMin, 1, xMax, 1);
    seg(xMin, lowerF, xMin, Math.max(lowerF, upperF), BAR);
    return s;
  }

  function cdfLayout(xRange, shapes, extraX = {}) {
    return baseLayout({
      margin: { l: 60, r: 20, t: 10, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'x' }, range: xRange, ...extraX }),
      yaxis: axisStyle({ title: { text: 'F(x) = P(X ≤ x)' }, range: [-0.02, 1.02], tickvals: [0, 0.25, 0.5, 0.75, 1] }),
      shapes,
    });
  }

  function drawDiscrete(fam, p) {
    let xs = fam.support(p);
    let cdf = xs.map((x) => fam.cdf(p, x));
    let title = fam.title(p);
    const rr = RESTRICTIONS[restriction.get()];
    if (rr) {
      let lo = cdf.findIndex((c) => c >= rr.lo);
      if (lo < 0) lo = 0;
      let hi = -1;
      cdf.forEach((c, i) => { if (c <= rr.hi) hi = i; });
      if (hi < 0) hi = xs.length - 1;
      if (hi < lo) hi = lo;
      xs = xs.slice(lo, hi + 1);
      cdf = cdf.slice(lo, hi + 1);
      const coverage = xs.reduce((a, x) => a + fam.pmf(p, x), 0) * 100;
      title += ` (${rr.label}: ${coverage.toFixed(1)}% of probability mass)`;
    }
    const probs = xs.map((x) => fam.pmf(p, x));
    const sel = selection();
    // Whole-number values use the original tick rules; other values (custom
    // distributions) get a tick at each value when there are few of them
    const integers = xs.every(Number.isInteger);
    const tickvals = integers ? integerTicks(xs) : xs.length <= 20 ? xs : undefined;
    const gap = xs.length > 1 ? Math.min(...xs.slice(1).map((x, i) => x - xs[i])) : 1;
    const barW = 0.6 * gap;
    const qStep = integers ? 1 : niceStep(xs[0], xs[xs.length - 1]);
    [leftIn, rightIn, midLo, midHi].forEach((c) => { c.setStep(qStep); c.setBase(xs[0], xs[xs.length - 1]); });
    const xr = [xs[0] - gap, xs[xs.length - 1] + gap];

    window.Plotly.react(densPlot, [
      { type: 'bar', x: xs, y: probs, width: barW, marker: { color: xs.map((x) => (sel(x) ? COLORS.coral : COLORS.steelblue)), opacity: 0.7 },
        text: xs.map((x, i) => `x: ${x}<br>P(X = x): ${probs[i].toFixed(3)}`), textposition: 'none', hovertemplate: '%{text}<extra></extra>' },
      { type: 'scatter', mode: 'markers', x: xs, y: probs, marker: { color: 'darkblue', size: 3 }, hoverinfo: 'skip' },
    ], baseLayout({
      title: { text: title, font: { size: 14 } },
      margin: { l: 60, r: 20, t: 40, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'x' }, tickvals, range: xr }),
      yaxis: axisStyle({ title: { text: 'P(X = x)' } }),
    }), plotConfig);

    // CDF: horizontal steps (no vertical jumps) and a dot at each value
    const sx = [], sy = [];
    xs.forEach((x, i) => { if (i < xs.length - 1) { sx.push(x, xs[i + 1], null); sy.push(cdf[i], cdf[i], null); } });
    // Guides use F(x) = P(X ≤ x) and P(X < x) for the lower ends
    const F = (q) => clamp01(fam.cdf(p, q));
    const B = (q) => clamp01(below(fam, p, q));
    let shapes;
    const xMin = xs[0], xMax = xs[xs.length - 1];
    if (calcType.get() === 'left') shapes = guides(xMin, xMax, 0, F(num(leftIn)), null, num(leftIn));
    else if (calcType.get() === 'right') shapes = guides(xMin, xMax, B(num(rightIn)), 1, num(rightIn), null);
    else shapes = guides(xMin, xMax, B(num(midLo)), F(num(midHi)), num(midLo), num(midHi));
    window.Plotly.react(cdfPlot, [
      { type: 'scatter', mode: 'lines', x: sx, y: sy, line: { color: COLORS.steelblue, width: 1.5 }, hoverinfo: 'skip' },
      { type: 'scatter', mode: 'markers', x: xs, y: cdf, marker: { color: COLORS.steelblue, size: 4 },
        text: xs.map((x, i) => `x: ${x}<br>F(x): ${cdf[i].toFixed(3)}`), hovertemplate: '%{text}<extra></extra>' },
    ], cdfLayout(xr, shapes.filter(validShape), { tickvals }), plotConfig);
  }

  function drawContinuous(fam, p) {
    let [lo, hi] = fam.range(p);
    let title = fam.title(p);
    const rr = RESTRICTIONS[restriction.get()];
    if (rr) {
      lo = Math.max(lo, fam.quantile(p, rr.lo));
      hi = Math.min(hi, fam.quantile(p, rr.hi));
      title += ` (${rr.label})`;
    }
    const qStep = niceStep(lo, hi);
    [leftIn, rightIn, midLo, midHi].forEach((c) => { c.setStep(qStep); c.setBase(lo, hi); });
    // 500 grid points plus the exact query endpoints, so shading edges are sharp
    const grid = Array.from({ length: 500 }, (_, i) => lo + ((hi - lo) * i) / 499);
    const extra = [num(leftIn), num(rightIn), num(midLo), num(midHi)].filter((v) => v > lo && v < hi);
    const xs = [...new Set([...grid, ...extra])].sort((a, b) => a - b);
    const dens = xs.map((x) => { const d = fam.pdf(p, x); return Number.isFinite(d) ? d : null; });
    const sel = selection();
    const area = (pred, color) => ({
      type: 'scatter', mode: 'lines', x: xs, y: xs.map((x, i) => (pred(x) ? dens[i] : 0)), fill: 'tozeroy',
      fillcolor: color, line: { width: 0 }, hoverinfo: 'skip',
    });
    window.Plotly.react(densPlot, [
      area((x) => !sel(x), 'rgba(70,130,180,0.3)'),
      area(sel, 'rgba(255,127,80,0.5)'),
      { type: 'scatter', mode: 'lines', x: xs, y: dens, line: { color: COLORS.steelblue, width: 2 },
        hovertemplate: 'x: %{x:.3f}<br>f(x): %{y:.3f}<extra></extra>' },
    ], baseLayout({
      title: { text: title, font: { size: 14 } },
      margin: { l: 60, r: 20, t: 40, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'x' }, range: [lo, hi] }),
      yaxis: axisStyle({ title: { text: 'f(x)' }, rangemode: 'tozero' }),
    }), plotConfig);

    const cdf = xs.map((x) => fam.cdf(p, x));
    const F = (q) => clamp01(fam.cdf(p, q));
    let shapes;
    if (calcType.get() === 'left') shapes = guides(lo, hi, 0, F(num(leftIn)), null, num(leftIn));
    else if (calcType.get() === 'right') shapes = guides(lo, hi, F(num(rightIn)), 1, num(rightIn), null);
    else shapes = guides(lo, hi, F(num(midLo)), F(num(midHi)), num(midLo), num(midHi));
    window.Plotly.react(cdfPlot, [
      { type: 'scatter', mode: 'lines', x: xs, y: cdf, line: { color: COLORS.steelblue, width: 2 },
        hovertemplate: 'x: %{x:.3f}<br>F(x): %{y:.3f}<extra></extra>' },
    ], cdfLayout([lo, hi], shapes.filter(validShape)), plotConfig);
  }

  function drawSummary(fam, p) {
    const { mean, variance } = fam.moments(p);
    summary.replaceChildren(el('table', { class: 'lab-table' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Statistic'), el('th', {}, 'Value'))),
      el('tbody', {},
        el('tr', {}, el('td', {}, 'Mean (μ)'), el('td', {}, fmt4(mean))),
        el('tr', {}, el('td', {}, 'Variance (σ²)'), el('td', {}, fmt4(variance))),
        el('tr', {}, el('td', {}, 'Standard Deviation (σ)'), el('td', {}, fmt4(Math.sqrt(variance)))))));
  }

  // Formulas for the selected family, with values for the current parameters
  // (p is null when the parameters are invalid: formulas only)
  let essentialsKey = null;
  function drawEssentials(fam, p, raw) {
    // Formulas only change with the distribution or its parameters, not while
    // a probability slider is dragged
    const key = `${fam.label}|${JSON.stringify(p)}|${JSON.stringify(raw)}`;
    if (key === essentialsKey) return;
    essentialsKey = key;
    const e = typeof fam.essentials === 'function' ? fam.essentials(raw) : fam.essentials;
    let vals = {};
    if (p) {
      const { mean, variance } = fam.moments(p);
      let median;
      if (discrete) {
        const xs = fam.support(p);
        median = xs.find((x) => fam.cdf(p, x) >= 0.5 - 1e-12);
      } else median = fam.quantile(p, 0.5);
      vals = { mean, median, sd: Math.sqrt(variance) };
    }
    const row = (label, item, key) => {
      if (!item) return null;
      const val = key && p ? vals[key] : undefined;
      return el('div', { class: 'ess-row' },
        el('div', { class: 'ess-label' }, label),
        item.tex ? el('div', { class: 'ess-formula' }, tex(`\\displaystyle ${item.tex}`),
          val !== undefined ? el('span', { class: 'ess-value' }, Number.isFinite(val) ? `= ${+val.toFixed(4)}` : '(undefined)') : null) : null,
        !item.tex && val !== undefined ? el('div', { class: 'ess-formula' },
          el('span', { class: 'ess-value', style: 'margin-left:0' }, Number.isFinite(val) ? `= ${+val.toFixed(4)} for these parameters` : '(undefined)')) : null,
        item.note ? el('div', { class: 'ess-note' }, ...noteParts(item.note)) : null);
    };
    essentials.replaceChildren(
      el('h4', {}, 'Distribution Essentials'),
      row(discrete ? 'PMF' : 'PDF', e.density),
      row('CDF', e.cdf),
      row('Mean', e.mean, 'mean'),
      row('Median', e.median, 'median'),
      row('Standard Deviation', e.sd, 'sd'));
  }

  // ── Generate Samples ───────────────────────────────────────────────────────
  const PREVIEW_ROWS = 30, PREVIEW_COLS = 12;
  let samples = null; // { columns: [Float64Array], title, file }

  async function generate() {
    genMsg.replaceChildren();
    const key = select.get();
    const fam = families[key];
    const p = panels[key].get();
    const err = (!fam.customInput && Object.values(p).some((v) => !Number.isFinite(v)) ? 'Please fill in every parameter.' : fam.check(p))
      || (!(Math.round(genN.get()) >= 1 && genN.get() <= 10000) ? 'Number of experiments must be between 1 and 10,000.' : null)
      || (!(Math.round(genSize.get()) >= 1 && genSize.get() <= 10000) ? 'Samples per experiment must be between 1 and 10,000.' : null);
    if (err) { genMsg.append(errorMessage(err)); return; }
    const N = Math.round(genN.get()), n = Math.round(genSize.get());
    const ok = await confirmLargeRun(genMsg, N * n,
      `${N.toLocaleString('en-US')} experiments × ${n.toLocaleString('en-US')} samples`);
    if (!ok) return;

    genBtn.disabled = true;
    genBtn.textContent = 'Running…';
    setTimeout(() => {
      try {
        const draw = fam.sample(p);
        const columns = Array.from({ length: N }, () => {
          const col = new Float64Array(n);
          for (let i = 0; i < n; i++) col[i] = draw();
          return col;
        });
        const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);
        samples = { columns, title: fam.title(p), file: `${key}_samples_${stamp}.csv` };
        showSamples();
      } catch (e) {
        genMsg.append(errorMessage(`Something went wrong: ${e.message}`));
        console.error(e);
      } finally {
        genBtn.disabled = false;
        genBtn.textContent = 'Run Experiments!';
      }
    }, 20);
  }

  // Continuous draws are rounded to 6 decimal places for readability
  const cell = (v) => (discrete ? v : +v.toFixed(6));

  function showSamples() {
    const { columns, title } = samples;
    const N = columns.length, n = columns[0].length;
    const nc = Math.min(N, PREVIEW_COLS), nr = Math.min(n, PREVIEW_ROWS);
    samplesInfo.innerHTML = `${N.toLocaleString('en-US')} experiment${N > 1 ? 's' : ''} × ` +
      `${n.toLocaleString('en-US')} sample${n > 1 ? 's' : ''} from the ${title}. ` +
      `Showing the first ${nr} row${nr > 1 ? 's' : ''}` +
      (N > nc ? ` and ${nc} of ${N.toLocaleString('en-US')} columns` : '') + '; the download has everything.';
    samplesTable.replaceChildren(el('table', { class: 'lab-table samples-table' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Sample'),
        ...Array.from({ length: nc }, (_, j) => el('th', {}, `Experiment ${j + 1}`)))),
      el('tbody', {}, ...Array.from({ length: nr }, (_, i) => el('tr', {}, el('td', {}, i + 1),
        ...Array.from({ length: nc }, (_, j) => el('td', {}, cell(columns[j][i]))))))));
    samplesWell.style.display = '';
    samplesWell.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function downloadSamples() {
    if (!samples) return;
    const { columns } = samples;
    const header = columns.map((_, j) => `Experiment_${j + 1}`);
    const rowsOut = Array.from({ length: columns[0].length }, (_, i) => columns.map((c) => cell(c[i])));
    downloadCSV(samples.file, [header, ...rowsOut]);
  }

  // P(X < x): the family's own rule, else F(⌈x⌉ − 1) for integer-valued
  // distributions, else F(x) for continuous ones
  function below(fam, p, x) {
    if (fam.below) return fam.below(p, x);
    return discrete ? fam.cdf(p, Math.ceil(x) - 1) : fam.cdf(p, x);
  }

  function drawProbabilities(fam, p) {
    const fmt = (v) => (Number.isFinite(v) ? clamp01(v).toFixed(3) : '');
    // Discrete: P(X ≥ v) = 1 − F(⌈v⌉ − 1); P(a ≤ X ≤ b) = F(b) − F(⌈a⌉ − 1)
    // Continuous: P(X ≥ v) = 1 − F(v);    P(a ≤ X ≤ b) = F(b) − F(a)
    const below_ = (v) => below(fam, p, v);
    const a = num(midLo), b = num(midHi);
    out.left.textContent = fmt(fam.cdf(p, num(leftIn)));
    out.right.textContent = fmt(1 - below_(num(rightIn)));
    out.middle.textContent = !(Number.isFinite(a) && Number.isFinite(b)) ? '' : a > b ? '0.000' : fmt(fam.cdf(p, b) - below_(a));
  }

  draw();
}

// Note text with $…$ segments typeset as math
const noteParts = (note) => note.split(/(\$[^$]+\$)/).filter(Boolean)
  .map((part) => (part.startsWith('$') ? tex(part.slice(1, -1)) : part));

const validShape = (s) => [s.x0, s.x1, s.y0, s.y1].every(Number.isFinite);

// Integer tick positions: every value for short ranges, else every 5, 10, or
// a round step giving about 10 labels (as in the original app)
function integerTicks(xs) {
  const lo = xs[0], hi = xs[xs.length - 1], range = hi - lo;
  let step;
  if (range <= 20) step = 1;
  else if (range <= 50) step = 5;
  else if (range <= 100) step = 10;
  else { const raw = range / 10; const mag = 10 ** Math.floor(Math.log10(raw)); step = Math.round(raw / mag) * mag; }
  return xs.filter((x) => x % step === 0);
}
