// "Distribution of Outcomes" panel shared by experiments whose result is a
// count (Binomial Experiments, Poisson Arrivals): histogram of the counts with
// the selected region in coral, empirical CDF with proportion guides,
// simulation vs. theory tables, and left/middle/right proportions.
//
// The theoretical distribution can be overlaid subtly: a thin tick across each
// bar at its expected count, and a dashed step for the theoretical CDF.

import { el, radioButtons, checkboxInput, statTable, placeholder } from './ui.js';
import { loadPlotly, COLORS, baseLayout, axisStyle } from './plots.js';
import { mean, sd, extent } from './stats.js';
import { linkedInput } from './calculator.js';

const plotConfig = { responsive: true, displayModeBar: false };
const GUIDE = { color: 'rgba(255,127,80,0.4)', width: 1.5 };
const THEORY = '#555555';

// options: { xLabel, unit, calcDefaults: { left, right, lower, upper } }
// update(result) takes { values, theory: { name, pmf(k), cdf(k), mean, sd, support: [lo, hi] },
//                        xRange?: [lo, hi], dtick? }
export function countDistribution({ xLabel, unit, calcDefaults }) {
  const histPlot = el('div', { style: 'height:280px' });
  const ecdfPlot = el('div', { style: 'height:280px' });
  const showTheory = checkboxInput('Show the theoretical distribution', true);
  const simTable = el('div');
  const theoTable = el('div');

  const calcType = radioButtons(null, [
    { label: 'Left Tail', value: 'left' },
    { label: 'Middle Interval', value: 'middle' },
    { label: 'Right Tail', value: 'right' },
  ], 'left', { inline: true });
  // Each value is a box in the formula plus a slider spanning the plotted
  // counts (same control as the calculators); typing redraws after a pause,
  // dragging redraws every frame
  let timer = null, framePending = false;
  const onInput = (how) => {
    if (how === 'drag') {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(() => { framePending = false; refresh(); });
    } else { clearTimeout(timer); timer = setTimeout(refresh, 150); }
  };
  const query = (v, ariaLabel, limit) => linkedInput({ value: v, step: 1, onChange: onInput, ariaLabel, limit });
  const leftIn = query(calcDefaults.left, 'x for Prop(X ≤ x)');
  const rightIn = query(calcDefaults.right, 'x for Prop(X ≥ x)');
  // The interval's sliders can't cross
  const midLo = query(calcDefaults.lower, 'lower end of the interval', () => [-Infinity, midHi.get()]);
  const midHi = query(calcDefaults.upper, 'upper end of the interval', () => [midLo.get(), Infinity]);
  const sliderRow = (...items) => el('div', { class: 'calc-sliders' },
    ...items.map(([lab, c]) => el('div', { class: 'calc-slider' }, lab ? el('span', { class: 'calc-slider-label' }, lab) : null, c.slider)));
  const out = { left: el('span', { class: 'calc-result' }), middle: el('span', { class: 'calc-result' }), right: el('span', { class: 'calc-result' }) };
  const rows = {
    left: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( X ≤ ', leftIn.box, ' ) = ', out.left), sliderRow([null, leftIn])),
    middle: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( ', midLo.box, ' ≤ X ≤ ', midHi.box, ' ) = ', out.middle),
      sliderRow(['lower', midLo], ['upper', midHi])),
    right: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( X ≥ ', rightIn.box, ' ) = ', out.right), sliderRow([null, rightIn])),
  };
  calcType.onChange(() => refresh());
  showTheory.onChange(() => refresh());

  const node = el('div', {},
    histPlot, showTheory.node, ecdfPlot, el('br'),
    el('div', { class: 'grid' },
      el('div', { class: 'g-col-12 g-col-md-3' }, el('h5', {}, 'Simulation Results'), simTable),
      el('div', { class: 'g-col-12 g-col-md-3' }, el('h5', {}, 'Theoretical Distribution'), theoTable),
      el('div', { class: 'g-col-12 g-col-md-6' }, el('h5', {}, 'Proportion Calculations'),
        calcType.node, ...Object.values(rows))));
  [histPlot, ecdfPlot].forEach((d) => d.replaceChildren(placeholder('Run the experiments to see the results.')));
  showRows();

  let result = null;
  const num = (c) => c.get();
  function showRows() {
    for (const [k, r] of Object.entries(rows)) r.style.display = k === calcType.get() ? '' : 'none';
  }
  function selected() {
    switch (calcType.get()) {
      case 'left': { const v = num(leftIn); return (x) => x <= v; }
      case 'right': { const v = num(rightIn); return (x) => x >= v; }
      default: { const a = num(midLo), b = num(midHi); return (x) => x >= a && x <= b; }
    }
  }

  async function update(r) {
    result = r;
    await loadPlotly();
    [histPlot, ecdfPlot].forEach((d) => { if (!d.classList.contains('js-plotly-plot')) d.replaceChildren(); });
    simTable.replaceChildren(statTable([
      ['Sample Mean', mean(r.values).toFixed(3)],
      ['Sample Std Dev', r.values.length > 1 ? sd(r.values).toFixed(3) : '—'],
    ]));
    theoTable.replaceChildren(statTable([
      ['Expected Value', r.theory.mean.toFixed(3)],
      ['Standard Deviation', r.theory.sd.toFixed(3)],
    ]));
    refresh();
  }

  function refresh() {
    showRows();
    if (!result) return;
    const { values, theory } = result;
    const N = values.length;
    const [obsLo, obsHi] = extent(values);
    const [thLo, thHi] = theory.support;
    const xRange = result.xRange || [Math.min(obsLo, thLo) - 0.6, Math.max(obsHi, thHi) + 0.6];
    const sel = selected();
    const withTheory = showTheory.get();
    // Sliders span the whole counts shown on the plot
    [leftIn, rightIn, midLo, midHi].forEach((c) => c.setBase(Math.ceil(xRange[0]), Math.floor(xRange[1])));

    // Histogram
    const counts = new Map();
    for (const v of values) counts.set(v, (counts.get(v) || 0) + 1);
    const ks = [...counts.keys()].sort((a, b) => a - b);
    const traces = [{
      type: 'bar', x: ks, y: ks.map((k) => counts.get(k)), width: 0.8, showlegend: false,
      marker: { color: ks.map((k) => (sel(k) ? COLORS.coral : COLORS.steelblue)), opacity: 0.7 },
      text: ks.map((k) => `${unit}: ${k}<br>Count: ${counts.get(k)}`), textposition: 'none',
      hovertemplate: '%{text}<extra></extra>',
    }];
    const shapes = [];
    if (withTheory) {
      const tk = [];
      for (let k = thLo; k <= thHi; k++) tk.push(k);
      const expected = tk.map((k) => N * theory.pmf(k));
      tk.forEach((k, i) => shapes.push({ type: 'line', x0: k - 0.4, x1: k + 0.4, y0: expected[i], y1: expected[i],
        line: { color: THEORY, width: 2 } }));
      traces.push(
        // invisible points give the ticks a hover label
        { type: 'scatter', mode: 'markers', x: tk, y: expected, marker: { size: 10, opacity: 0 }, showlegend: false,
          hovertemplate: `${unit}: %{x}<br>Expected count: %{y:.1f}<extra></extra>` },
        // legend entry
        { type: 'scatter', mode: 'lines', x: [null], y: [null], line: { color: THEORY, width: 2 },
          name: `Expected count under ${theory.name}` });
    }
    window.Plotly.react(histPlot, traces, baseLayout({
      margin: { l: 55, r: 20, t: withTheory ? 30 : 10, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      showlegend: withTheory,
      legend: { orientation: 'h', x: 1, xanchor: 'right', y: 1.02, yanchor: 'bottom', font: { size: 11 } },
      xaxis: axisStyle({ title: { text: xLabel }, range: xRange, dtick: result.dtick }),
      yaxis: axisStyle({ title: { text: 'Count' }, rangemode: 'tozero' }),
      shapes,
    }), plotConfig);

    // Empirical CDF: flat steps (no vertical jumps), extended to the axis edges
    const F = ks.reduce((acc, k, i) => { acc.push((i ? acc[i - 1] : 0) + counts.get(k) / N); return acc; }, []);
    const sx = [xRange[0], ks[0], null], sy = [0, 0, null];
    ks.forEach((k, i) => { sx.push(k, i < ks.length - 1 ? ks[i + 1] : xRange[1], null); sy.push(F[i], F[i], null); });
    const ecdfTraces = [
      { type: 'scatter', mode: 'lines', x: sx, y: sy, line: { color: COLORS.steelblue, width: 1.5 }, hoverinfo: 'skip', showlegend: false },
      { type: 'scatter', mode: 'markers', x: ks, y: F, marker: { color: COLORS.steelblue, size: 4 }, showlegend: false,
        text: ks.map((k, i) => `${unit}: ${k}<br>F: ${F[i].toFixed(3)}`), hovertemplate: '%{text}<extra></extra>' },
    ];
    if (withTheory) {
      const tx = [], ty = [];
      for (let k = Math.ceil(xRange[0]); k <= xRange[1]; k++) { tx.push(k); ty.push(theory.cdf(k)); }
      ecdfTraces.push({ type: 'scatter', mode: 'lines', x: tx, y: ty, line: { shape: 'hv', color: THEORY, width: 1.2, dash: 'dash' },
        name: `${theory.name} CDF`, hoverinfo: 'skip' });
    }
    // Guides: Prop(X ≤ x) for upper ends, Prop(X < x) for lower ends
    const below = (q) => values.filter((v) => v < q).length / N;
    const atMost = (q) => values.filter((v) => v <= q).length / N;
    const g = [];
    const seg = (x0, y0, x1, y1, line = GUIDE) => g.push({ type: 'line', x0, y0, x1, y1, line });
    const edge = xRange[0];
    const L = (x, y) => { seg(edge, y, x, y); seg(x, 0, x, y); };
    let lo = 0, hi = 1;
    if (calcType.get() === 'left') { hi = atMost(num(leftIn)); L(num(leftIn), hi); }
    else if (calcType.get() === 'right') { lo = below(num(rightIn)); L(num(rightIn), lo); seg(edge, 1, xRange[1], 1); }
    else { lo = below(num(midLo)); hi = atMost(num(midHi)); L(num(midLo), lo); L(num(midHi), hi); }
    seg(edge, lo, edge, Math.max(lo, hi), { color: COLORS.coral, width: 3 });
    window.Plotly.react(ecdfPlot, ecdfTraces, baseLayout({
      margin: { l: 55, r: 20, t: withTheory ? 30 : 10, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      showlegend: withTheory,
      legend: { orientation: 'h', x: 1, xanchor: 'right', y: 1.02, yanchor: 'bottom', font: { size: 11 } },
      xaxis: axisStyle({ title: { text: xLabel }, range: xRange, dtick: result.dtick }),
      yaxis: axisStyle({ title: { text: 'Empirical CDF' }, range: [-0.02, 1.02], tickvals: [0, 0.25, 0.5, 0.75, 1] }),
      shapes: g.filter((s) => [s.x0, s.x1, s.y0, s.y1].every(Number.isFinite)),
    }), plotConfig);

    // Proportions
    const a = num(midLo), b = num(midHi);
    const prop = (pred) => (values.filter(pred).length / N).toFixed(3);
    out.left.textContent = Number.isFinite(num(leftIn)) ? prop((v) => v <= num(leftIn)) : '';
    out.right.textContent = Number.isFinite(num(rightIn)) ? prop((v) => v >= num(rightIn)) : '';
    out.middle.textContent = !(Number.isFinite(a) && Number.isFinite(b)) ? '' : a > b ? '0.000' : prop((v) => v >= a && v <= b);
  }

  return { node, update };
}
