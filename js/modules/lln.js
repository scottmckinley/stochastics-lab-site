// Laws of Large Numbers experiment (port of server_wlln.R / ui_wlln.R).
//
// Each experiment draws n samples and records x̄. Running averages of the first
// experiments illustrate the strong law; the histogram / ECDF of x̄ across
// experiments, with proportions within ε of μ, illustrate the weak law.

import { el, well, numericInput, radioButtons, actionButton, statTable, placeholder, errorMessage, confirmLargeRun } from '../lib/ui.js';
import { distributionPicker, validateSpec, makeSampler, trueMoments } from '../lib/distributions.js';
import { mean, sd, quantile, downloadCSV } from '../lib/stats.js';
import { loadPlotly, COLORS, baseLayout, axisStyle } from '../lib/plots.js';
import { pnorm } from '../vendor/stdlib.js';
import { linkedInput } from '../lib/calculator.js';

const MAX_PATHS = 100;          // running-average paths drawn
const MAX_POINTS_PER_PATH = 1500; // thin long paths so plots stay responsive
const plotConfig = { responsive: true, displayModeBar: false };
const fmt3 = (v) => (Number.isFinite(v) ? v.toFixed(3) : 'undefined');

// The CLT approximation x̄ ≈ N(μ, σ²/n): returns its SD, or null if μ or σ is undefined
const normalSE = (r) => (Number.isFinite(r.mu) && Number.isFinite(r.sigma) && r.sigma > 0
  ? r.sigma / Math.sqrt(r.n) : null);
const normalLabel = 'N(μ, σ²/n)';
const legendTop = { orientation: 'h', x: 1, xanchor: 'right', y: 1.02, yanchor: 'bottom', bgcolor: 'rgba(0,0,0,0)' };
const curveX = ([lo, hi], k = 400) => Array.from({ length: k + 1 }, (_, i) => lo + ((hi - lo) * i) / k);

export function mountLLN(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const popWell = well('Population Distribution',
    "Choose the distribution from which each experiment's samples are drawn.");
  const picker = distributionPicker(popWell, { selected: 'uniform', defaults: { uniform: { min: 1, max: 6 } } });

  const numExp = numericInput('Number of Experiments:', 1000, { min: 1, max: 10000, step: 10 });
  const nSamp = numericInput('Number of Samples per Experiment:', 50, { min: 1, max: 10000, step: 1 });
  const eps = numericInput('Tolerance (ε):', 0.25, { min: 0, step: 0.05 });
  const message = el('div');
  const runBtn = actionButton('Run Experiments!', () => run());
  const help = (html) => el('span', { class: 'help-block', html });
  const downloadBtn = el('button', { type: 'button', class: 'btn btn-success btn-download', onclick: () => exportCSV() },
    'Export Results to CSV');
  const runWell = well(null, null, numExp.node, nSamp.node, eps.node, runBtn, message, el('br'),
    help('Each experiment draws n samples and records their average x̄.'),
    help('<b>Weak Law:</b> as n grows, x̄ concentrates around the true mean μ: for any ε &gt; 0, ' +
      'the proportion of experiments with |x̄ − μ| &gt; ε shrinks toward zero.'),
    help('<b>Strong Law:</b> each individual running-average path converges to μ: eventually it ' +
      'enters the band μ ± ε and stays there.'),
    help("With <b>Fixed Scale</b> the horizontal axis stays fixed to the population's range, so try " +
      'increasing the number of samples per experiment and watch the histogram narrow. Switch to ' +
      '<b>Zoom In</b> to see the shape of the distribution of x̄ emerge.'),
    el('br'), downloadBtn);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const pathsPlot = el('div', { style: 'height:400px' });
  const histPlot = el('div', { style: 'height:280px' });
  const ecdfPlot = el('div', { style: 'height:280px' });
  const simTable = el('div');
  const theoTable = el('div');

  // Proportion calculations
  const calcType = radioButtons(null, [
    { label: 'Within ε of μ', value: 'eps' },
    { label: 'Left Tail', value: 'left' },
    { label: 'Middle Interval', value: 'middle' },
    { label: 'Right Tail', value: 'right' },
  ], 'eps', { inline: true });
  // Proportion inputs: a box in the formula plus a slider spanning the x̄ axis
  // currently shown (same control as the calculators)
  let timer = null, framePending = false;
  const onQuery = (how) => {
    if (how === 'drag') {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(() => { framePending = false; refresh({ paths: false }); });
    } else { clearTimeout(timer); timer = setTimeout(() => refresh({ paths: false }), 150); }
  };
  const query = (v, ariaLabel, limit) => linkedInput({ value: v, step: 0.01, onChange: onQuery, ariaLabel, limit });
  const leftVal = query(3, 'x for Prop(x̄ ≤ x)'), rightVal = query(4, 'x for Prop(x̄ ≥ x)');
  // The interval's sliders can't cross
  const midLo = query(3, 'lower end of the interval', () => [-Infinity, midHi.get()]);
  const midHi = query(4, 'upper end of the interval', () => [midLo.get(), Infinity]);
  const sliderRow = (...items) => el('div', { class: 'calc-sliders' },
    ...items.map(([lab, sl]) => el('div', { class: 'calc-slider' }, lab ? el('span', { class: 'calc-slider-label' }, lab) : null, sl)));
  // ε slider, kept in sync with the Tolerance (ε) box in the sidebar
  const epsSlider = el('input', { type: 'range', class: 'form-range', 'aria-label': 'tolerance ε', min: 0, max: 1, step: 0.01 });
  epsSlider.addEventListener('input', () => {
    const st = Number(epsSlider.step);
    eps.set(+Number(epsSlider.value).toFixed(Math.max(0, -Math.floor(Math.log10(st) + 1e-9))));
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(() => { framePending = false; refresh(); });
  });
  const out = { eps: el('span', { class: 'calc-result' }), left: el('span', { class: 'calc-result' }),
    middle: el('span', { class: 'calc-result' }), right: el('span', { class: 'calc-result' }) };
  const epsShown = el('span');
  const rows = {
    eps: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( |x̄ − μ| ≤ ε = ', epsShown, ' ) = ', out.eps),
      sliderRow(['ε', epsSlider])),
    left: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( x̄ ≤ ', leftVal.box, ' ) = ', out.left), sliderRow([null, leftVal.slider])),
    middle: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( ', midLo.box, ' ≤ x̄ ≤ ', midHi.box, ' ) = ', out.middle),
      sliderRow(['lower', midLo.slider], ['upper', midHi.slider])),
    right: el('div', {}, el('div', { class: 'calc-row' }, 'Prop( x̄ ≥ ', rightVal.box, ' ) = ', out.right), sliderRow([null, rightVal.slider])),
  };
  const showCalcRow = () => Object.entries(rows).forEach(([k, r]) => { r.style.display = k === calcType.get() ? '' : 'none'; });
  showCalcRow();

  // Histogram/ECDF scale: the population's fixed range, or zoomed to the x̄ values
  const scale = radioButtons(null, [
    { label: 'Fixed Scale', value: 'fixed' },
    { label: 'Zoom In', value: 'zoom' },
  ], 'fixed', { inline: true });

  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Running Averages',
      "Each path shows the running average of one experiment's samples as more samples are drawn. " +
      '<b>Highlighted paths</b> show the first three experiments. The dashed line marks μ and the ' +
      'dotted lines mark μ ± ε.', pathsPlot),
    well('Distribution of Sample Means',
      'Histogram and empirical CDF of the sample mean x̄ from each experiment. ' +
      '<b>Fixed Scale</b> keeps the population\'s range so you can watch x̄ converge to μ; ' +
      '<b>Zoom In</b> centers on μ and spans all the sample means, to show the shape of their distribution. ' +
      'The dashed curves show the normal approximation N(μ, σ²/n) from the Central Limit Theorem ' +
      '(the density appears under Zoom In).',
      scale.node, histPlot, ecdfPlot, el('br'),
      el('div', { class: 'grid' },
        el('div', { class: 'g-col-12 g-col-md-3' }, el('h5', {}, 'Simulation Results'), simTable),
        el('div', { class: 'g-col-12 g-col-md-3' }, el('h5', {}, 'Theoretical Distribution'), theoTable),
        el('div', { class: 'g-col-12 g-col-md-6' }, el('h5', {}, 'Proportion Calculations'),
          calcType.node, ...Object.values(rows)))));

  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, popWell, runWell), main));
  [pathsPlot, histPlot, ecdfPlot].forEach((t) => t.replaceChildren(placeholder('Press “Run Experiments!” to begin.')));

  let results = null;

  // Changing ε or the proportion settings updates the plots without re-running
  // ({ paths: false } skips the running-average plot, which only depends on ε)
  const refresh = ({ paths = true } = {}) => {
    epsShown.textContent = Number.isFinite(eps.get()) ? String(eps.get()) : '?';
    showCalcRow();
    if (!results) return;
    syncSliders(results);
    if (paths) drawPaths(results);
    drawHistogram(results);
    drawEcdf(results);
    drawProportions(results);
  };
  eps.input.addEventListener('input', refresh);
  calcType.onChange(refresh);
  scale.onChange(refresh);
  refresh();

  // Slider ranges follow the x̄ axis shown (Fixed Scale or Zoom In); the ε
  // slider runs from 0 to the distance from μ to the edge of that axis
  function syncSliders(r) {
    const [lo, hi] = histView(r).range;
    const step = 10 ** Math.floor(Math.log10((hi - lo) / 200 || 1));
    [leftVal, rightVal, midLo, midHi].forEach((c) => { c.setStep(step); c.setBase(lo, hi); });
    const center = Number.isFinite(r.mu) ? r.mu : (lo + hi) / 2;
    const e = eps.get();
    const eMax = Math.max(Math.max(center - lo, hi - center), Number.isFinite(e) ? e : 0);
    epsSlider.step = step;
    epsSlider.max = +(Math.ceil(eMax / step - 1e-9) * step).toFixed(12);
    if (Number.isFinite(e)) epsSlider.value = e;
    epsSlider.disabled = !Number.isFinite(r.mu);
  }

  // ── Simulation ─────────────────────────────────────────────────────────────
  async function run() {
    message.replaceChildren();
    const spec = picker.getSpec();
    const N = Math.round(numExp.get());
    const n = Math.round(nSamp.get());
    const err = validateSpec(spec)
      || (!(N >= 1 && N <= 10000) ? 'Number of experiments must be between 1 and 10,000.' : null)
      || (!(n >= 1 && n <= 10000) ? 'Samples per experiment must be between 1 and 10,000.' : null);
    if (err) { message.append(errorMessage(err)); return; }
    const draws = N * n;
    const ok = await confirmLargeRun(message, draws,
      `${N.toLocaleString('en-US')} experiments × ${n.toLocaleString('en-US')} samples`);
    if (!ok) return;

    runBtn.disabled = true;
    runBtn.textContent = 'Running…';
    setTimeout(async () => {
      try {
        results = simulate(spec, N, n);
        await loadPlotly();
        // Remove the "Press Run" placeholder on the first run only; afterwards
        // Plotly.react updates the existing plots in place.
        [pathsPlot, histPlot, ecdfPlot].forEach((t) => {
          if (!t.classList.contains('js-plotly-plot')) t.replaceChildren();
        });
        refresh();
        drawTables(results);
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
    const xbars = new Float64Array(N);
    const paths = [];
    const stride = Math.max(1, Math.ceil(n / MAX_POINTS_PER_PATH));
    for (let i = 0; i < N; i++) {
      const samp = draw(n);
      xbars[i] = mean(samp);
      if (i < MAX_PATHS) {
        const k = [], avg = [];
        let sum = 0;
        for (let j = 0; j < n; j++) {
          sum += samp[j];
          if (j % stride === 0 || j === n - 1) { k.push(j + 1); avg.push(sum / (j + 1)); }
        }
        paths.push({ k, avg });
      }
    }
    // Fixed axis: central 99% of the population (one observation), padded 5%
    const pop = draw(20000);
    let xr = [quantile(pop, 0.005), quantile(pop, 0.995)];
    if (xr[1] - xr[0] === 0) xr = [xr[0] - 0.5, xr[1] + 0.5];
    const pad = 0.05 * (xr[1] - xr[0]);
    xr = [xr[0] - pad, xr[1] + pad];
    const { mu, sigma } = trueMoments(spec);
    return { xbars, paths, n, mu, sigma, xRange: xr };
  }

  // Interval selected by the proportion calculation, or null
  function selectedInterval(r) {
    const num = (c) => c.get();
    switch (calcType.get()) {
      case 'eps': {
        const e = eps.get();
        return Number.isFinite(r.mu) && Number.isFinite(e) ? [r.mu - e, r.mu + e] : null;
      }
      case 'left': return Number.isFinite(num(leftVal)) ? [-Infinity, num(leftVal)] : null;
      case 'right': return Number.isFinite(num(rightVal)) ? [num(rightVal), Infinity] : null;
      case 'middle': return Number.isFinite(num(midLo)) && Number.isFinite(num(midHi)) ? [num(midLo), num(midHi)] : null;
      default: return null;
    }
  }

  // ── Drawing ────────────────────────────────────────────────────────────────
  function hline(y, dash, color = 'black', width = 1.5) {
    return { type: 'line', xref: 'paper', x0: 0, x1: 1, y0: y, y1: y, line: { color, dash, width } };
  }
  function vline(x, dash = 'dash') {
    return { type: 'line', yref: 'paper', y0: 0, y1: 1, x0: x, x1: x, line: { color: 'black', dash, width: 1 } };
  }

  function drawPaths(r) {
    const asLines = r.n > 1;
    const gx = [], gy = [];
    r.paths.forEach((p) => { gx.push(...p.k, null); gy.push(...p.avg, null); });
    const traces = [{
      x: gx, y: gy, type: 'scatter', mode: asLines ? 'lines' : 'markers',
      line: { color: 'rgba(128,128,128,0.4)', width: 1 }, marker: { color: 'rgba(128,128,128,0.4)' },
      hoverinfo: 'skip',
    }];
    if (asLines) {
      [COLORS.steelblue, COLORS.coral, '#cd0000'].slice(0, r.paths.length).forEach((c, i) => traces.push({
        x: r.paths[i].k, y: r.paths[i].avg, type: 'scatter', mode: 'lines', line: { color: c, width: 2 },
        hovertemplate: `Experiment ${i + 1}<br>after %{x} samples: %{y:.4f}<extra></extra>`,
      }));
    }
    const shapes = [];
    if (Number.isFinite(r.mu)) {
      shapes.push(hline(r.mu, 'dash'));
      const e = eps.get();
      if (Number.isFinite(e) && e > 0) shapes.push(hline(r.mu - e, 'dot', COLORS.coral), hline(r.mu + e, 'dot', COLORS.coral));
    }
    const shown = r.paths.length;
    window.Plotly.react(pathsPlot, traces, baseLayout({
      title: shown < r.xbars.length ? { text: `Showing the first ${shown} of ${r.xbars.length} experiments`, font: { size: 11 } } : undefined,
      margin: { l: 60, r: 20, t: shown < r.xbars.length ? 35 : 15, b: 45 },
      xaxis: axisStyle({ title: { text: 'Number of Samples Drawn' } }),
      yaxis: axisStyle({ title: { text: 'Running Average' }, range: r.xRange }),
      shapes,
    }), plotConfig);
  }

  // Axis range and histogram breaks for the selected scale
  function histView(r) {
    if (scale.get() !== 'zoom') {
      return { range: r.xRange, breaks: histogramBreaks(r.xbars, r.n, r.mu, r.xRange) };
    }
    // Center on μ (or the median of the x̄ values when μ does not exist) and
    // extend symmetrically to cover every sample mean; 41 bins, middle one on μ
    const sorted = Float64Array.from(r.xbars).sort();
    const center = Number.isFinite(r.mu) ? r.mu : sorted[Math.floor(sorted.length / 2)];
    let half = Math.max(center - sorted[0], sorted[sorted.length - 1] - center);
    if (!(half > 0)) half = Number.isFinite(r.sigma) && r.sigma > 0 ? 3 * r.sigma / Math.sqrt(r.n) : 0.5;
    const nb = 41;
    const binW = (2 * half) / nb;
    half += binW; // room so the extreme values sit inside the outer bins
    const range = [center - half, center + half];
    return { range, breaks: histogramBreaks(r.xbars, r.n, center, range, nb) };
  }

  function drawHistogram(r) {
    const { range: xRange, breaks } = histView(r);
    const nb = breaks.length - 1;
    const counts = new Array(nb).fill(0);
    const lo = breaks[0], hi = breaks[nb];
    let nOut = 0;
    for (const x of r.xbars) {
      if (x < xRange[0] || x > xRange[1]) nOut++;
      if (x < lo || x > hi) continue;
      // Right-closed bins (a, b], first bin closed on the left too (like R's hist)
      const w = breaks[1] - breaks[0];
      let j = Math.ceil((x - lo) / w - 1e-9) - 1;
      j = Math.min(nb - 1, Math.max(0, j));
      counts[j]++;
    }
    const iv = selectedInterval(r);
    const bars = { x: [], y: [], color: [], text: [] };
    const w = breaks[1] - breaks[0];
    for (let j = 0; j < nb; j++) {
      if (!counts[j]) continue;
      const mid = (breaks[j] + breaks[j + 1]) / 2;
      bars.x.push(mid);
      bars.y.push(counts[j]);
      bars.color.push(iv && mid >= iv[0] && mid <= iv[1] ? COLORS.coral : COLORS.steelblue);
      bars.text.push(`x̄ in [${+breaks[j].toPrecision(4)}, ${+breaks[j + 1].toPrecision(4)})<br>Count: ${counts[j]}`);
    }
    const traces = [{
      type: 'bar', x: bars.x, y: bars.y, width: w * 0.9, text: bars.text, textposition: 'none',
      marker: { color: bars.color, opacity: 0.7 }, hovertemplate: '%{text}<extra></extra>', showlegend: false,
    }];
    // Zoom In: overlay the N(μ, σ²/n) density, scaled to expected counts per bin
    const se = normalSE(r);
    const withCurve = scale.get() === 'zoom' && se;
    if (withCurve) {
      const x = curveX(xRange);
      const scaleBy = r.xbars.length * w / (se * Math.sqrt(2 * Math.PI));
      traces.push({
        type: 'scatter', mode: 'lines', x, y: x.map((v) => scaleBy * Math.exp(-0.5 * ((v - r.mu) / se) ** 2)),
        line: { color: 'black', dash: 'dash', width: 1.5 }, name: normalLabel, hoverinfo: 'skip',
      });
    }
    window.Plotly.react(histPlot, traces, baseLayout({
      title: nOut ? { text: `${nOut} sample mean${nOut > 1 ? 's fall' : ' falls'} outside the plotted range`, font: { size: 11 }, x: 0.05 } : undefined,
      showlegend: Boolean(withCurve),
      legend: legendTop,
      margin: { l: 55, r: 20, t: nOut || withCurve ? 35 : 15, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'Sample Mean (x̄)' }, range: xRange }),
      yaxis: axisStyle({ title: { text: 'Count' } }),
      shapes: Number.isFinite(r.mu) ? [vline(r.mu)] : [],
    }), plotConfig);
  }

  function drawEcdf(r) {
    const { range: xRange } = histView(r);
    const [xLo, xHi] = xRange;
    const sorted = Float64Array.from(r.xbars).sort();
    const N = sorted.length;
    const xs = [], F = [];
    for (let i = 0; i < N; i++) {
      if (i < N - 1 && sorted[i + 1] === sorted[i]) continue; // keep last of ties
      xs.push(sorted[i]);
      F.push((i + 1) / N);
    }
    const traces = [
      { x: [xLo, ...xs, xHi], y: [0, ...F, F[F.length - 1]], type: 'scatter', mode: 'lines',
        line: { shape: 'hv', color: COLORS.steelblue, width: 1.5 }, hoverinfo: 'skip' },
      { x: xs, y: F, type: 'scatter', mode: 'markers', marker: { color: COLORS.steelblue, size: 3 },
        text: xs.map((x, i) => `x̄: ${+x.toPrecision(4)}<br>F(x̄): ${F[i].toFixed(3)}`),
        hovertemplate: '%{text}<extra></extra>', showlegend: false },
    ];
    // N(μ, σ²/n) CDF for comparison (extra points near μ keep it smooth when σ/√n is tiny)
    const se = normalSE(r);
    if (se) {
      const x = [...curveX(xRange), ...curveX([r.mu - 5 * se, r.mu + 5 * se])]
        .filter((v) => v >= xLo && v <= xHi).sort((a, b) => a - b);
      traces.push({
        type: 'scatter', mode: 'lines', x, y: x.map((v) => pnorm(v, r.mu, se)),
        line: { color: 'black', dash: 'dash', width: 1.5 }, name: normalLabel, hoverinfo: 'skip',
      });
    }
    traces[0].showlegend = false;
    const shapes = [];
    const iv = selectedInterval(r);
    if (iv) {
      const guide = { color: 'rgba(255,127,80,0.4)', width: 1.5 };
      const seg = (x0, y0, x1, y1, line = guide) => shapes.push({ type: 'line', x0, y0, x1, y1, line });
      // F(a−) = Prop(x̄ < a) for the lower end, F(b) = Prop(x̄ ≤ b) for the upper end
      const lowerVal = Number.isFinite(iv[0]) ? r.xbars.filter((x) => x < iv[0]).length / N : 0;
      const upperVal = Number.isFinite(iv[1]) ? r.xbars.filter((x) => x <= iv[1]).length / N : 1;
      if (Number.isFinite(iv[0])) { seg(xLo, lowerVal, iv[0], lowerVal); seg(iv[0], 0, iv[0], lowerVal); }
      if (Number.isFinite(iv[1])) { seg(xLo, upperVal, iv[1], upperVal); seg(iv[1], 0, iv[1], upperVal); }
      else seg(xLo, 1, xHi, 1);
      seg(xLo, lowerVal, xLo, Math.max(lowerVal, upperVal), { color: COLORS.coral, width: 3 });
    }
    if (Number.isFinite(r.mu)) shapes.push(vline(r.mu));
    window.Plotly.react(ecdfPlot, traces, baseLayout({
      showlegend: Boolean(se),
      legend: legendTop,
      margin: { l: 55, r: 20, t: se ? 35 : 15, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'Sample Mean (x̄)' }, range: xRange }),
      yaxis: axisStyle({ title: { text: 'Empirical CDF' }, range: [-0.02, 1.02], tickvals: [0, 0.25, 0.5, 0.75, 1] }),
      shapes,
    }), plotConfig);
  }

  function drawTables(r) {
    simTable.replaceChildren(statTable([
      ['Mean of x̄', mean(r.xbars).toFixed(3)],
      ['Std Dev of x̄', r.xbars.length > 1 ? sd(r.xbars).toFixed(3) : '—'],
    ]));
    theoTable.replaceChildren(statTable([
      ['μ', fmt3(r.mu)],
      ['σ / √n', fmt3(r.sigma / Math.sqrt(r.n))],
    ]));
  }

  function drawProportions(r) {
    const prop = (pred) => (r.xbars.filter(pred).length / r.xbars.length).toFixed(3);
    const num = (c) => c.get();
    const e = eps.get();
    out.eps.textContent = !Number.isFinite(r.mu) ? 'undefined (μ does not exist)'
      : Number.isFinite(e) ? prop((x) => Math.abs(x - r.mu) <= e) : '';
    out.left.textContent = Number.isFinite(num(leftVal)) ? prop((x) => x <= num(leftVal)) : '';
    out.right.textContent = Number.isFinite(num(rightVal)) ? prop((x) => x >= num(rightVal)) : '';
    const a = num(midLo), b = num(midHi);
    out.middle.textContent = !(Number.isFinite(a) && Number.isFinite(b)) ? '' : a > b ? '0.000' : prop((x) => x >= a && x <= b);
  }

  function exportCSV() {
    if (!results) { message.replaceChildren(errorMessage('Run the experiments first, then export.')); return; }
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);
    downloadCSV(`wlln_results_${stamp}.csv`,
      [['Experiment', 'SampleMean'], ...Array.from(results.xbars, (x, i) => [i + 1, x])]);
  }
}

// Histogram breaks: an odd number of equal bins, symmetric about μ, with μ at
// the center of the middle bin, covering the fixed plotting range.
// Integer-valued populations put every x̄ on the lattice k/n; there the bin
// width is a whole number of lattice steps and bin edges fall halfway between
// lattice points, so every bin holds the same number of possible values.
function histogramBreaks(xbars, n, mu, xr, targetBins = 61) {
  let center = Number.isFinite(mu) ? mu : (xr[0] + xr[1]) / 2;
  let half = Math.max(center - xr[0], xr[1] - center);
  let width = (2 * half) / targetBins;
  const onLattice = (v) => Math.abs(v * n - Math.round(v * n)) < 1e-8;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  if (Array.from(xbars).every(onLattice)) {
    const step = 1 / n;
    let m = Math.max(1, Math.round(width / step)); // lattice steps per bin
    if (m === 1) {
      if (onLattice(center + step / 2)) {
        // μ halfway between two possible values: μ is the middle edge
        const k = Math.ceil(Math.max(center - xr[0], xr[1] - center) / step);
        return range(-k, k).map((i) => center + step * i);
      }
      center = Math.round(center * n) / n;
    } else if (onLattice(center)) {
      if (m % 2 === 0) m += 1;
    } else if (onLattice(center + step / 2)) {
      if (m % 2 === 1) m += 1;
    } else {
      center = m % 2 === 1 ? Math.round(center * n) / n : (Math.floor(center * n) + 0.5) / n;
    }
    width = m * step;
    half = Math.max(center - xr[0], xr[1] - center);
  }
  const k = Math.ceil(half / width - 0.5);
  return range(-k, k + 1).map((i) => center + width * (i - 0.5));
}
