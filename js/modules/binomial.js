// Binomial Experiments (port of server_binomial_experiments.R / ui_binomial_experiments.R).
//
// Each experiment flips n coins with success probability θ. The random walk
// ("Plinko") shows each experiment's path of net successes; the panel below
// shows the distribution of the total number of successes.

import { el, well, numericInput, actionButton, errorMessage, placeholder, confirmLargeRun } from '../lib/ui.js';
import { countDistribution } from '../lib/countDistribution.js';
import { loadPlotly, COLORS, baseLayout, axisStyle } from '../lib/plots.js';
import { downloadCSV } from '../lib/stats.js';
import { dbinom, pbinom } from '../vendor/stdlib.js';

const MAX_PATHS = 500; // gray paths drawn (all experiments still count in the histogram)
const plotConfig = { responsive: true, displayModeBar: false };

export function mountBinomial(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const numExp = numericInput('Number of Experiments:', 1000, { min: 1, max: 10000, step: 1 });
  const nTrials = numericInput('Number of Trials per Experiment:', 30, { min: 1, max: 100, step: 1 });
  const theta = numericInput('Probability of success (θ):', 0.5, { min: 0.01, max: 0.99, step: 0.01 });
  const message = el('div');
  const runBtn = actionButton("Let's flip some coins!", () => run());
  const help = (t) => el('span', { class: 'help-block' }, t);
  const exportBtn = el('button', { type: 'button', class: 'btn btn-success btn-download', onclick: () => exportCSV() },
    'Export Results to CSV');
  const side = well('Simulation Parameters', 'Configure your binomial experiment:',
    numExp.node, nTrials.node, theta.node, runBtn, message, el('br'),
    help('Each experiment consists of multiple Bernoulli trials (coin flips).'),
    help('The histogram shows the distribution of total successes across experiments.'),
    help('The random walk shows individual experiment paths.'),
    el('br'), exportBtn);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const walkPlot = el('div', { style: 'height:400px' });
  walkPlot.append(placeholder('Press “Let\'s flip some coins!” to begin.'));
  const outcomes = countDistribution({
    xLabel: 'Number of Successes', unit: 'Successes',
    calcDefaults: { left: 15, right: 15, lower: 10, upper: 20 },
  });
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Random Walk Visualization',
      'Each path shows the cumulative successes through the trials. <b>Highlighted paths</b> show the first three experiments.',
      walkPlot),
    well('Distribution of Outcomes', 'Histogram and empirical CDF of the number of successes in each experiment:', outcomes.node));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  let results = null;

  // ── Simulation ─────────────────────────────────────────────────────────────
  async function run() {
    message.replaceChildren();
    const N = Math.round(numExp.get()), n = Math.round(nTrials.get()), p = theta.get();
    const err = !(N >= 1 && N <= 10000) ? 'Number of experiments must be between 1 and 10,000.'
      : !(n >= 1 && n <= 100) ? 'Number of trials must be between 1 and 100.'
      : !(p > 0 && p < 1) ? 'θ must be strictly between 0 and 1.' : null;
    if (err) { message.append(errorMessage(err)); return; }
    if (!(await confirmLargeRun(message, N * n, `${N.toLocaleString('en-US')} experiments × ${n} trials`))) return;

    runBtn.disabled = true;
    runBtn.textContent = 'Flipping…';
    setTimeout(async () => {
      try {
        results = simulate(N, n, p);
        await loadPlotly();
        drawWalk(results);
        const sd = Math.sqrt(n * p * (1 - p));
        await outcomes.update({
          values: results.successes,
          theory: { name: `Binomial(${n}, θ = ${p})`, pmf: (k) => dbinom(k, n, p), cdf: (k) => pbinom(k, n, p),
            mean: n * p, sd, support: [0, n] },
          xRange: [-0.5, n + 0.5],
          dtick: Math.max(1, Math.floor(n / 10)),
        });
      } catch (e) {
        message.append(errorMessage(`Something went wrong: ${e.message}`));
        console.error(e);
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = "Let's flip some coins!";
      }
    }, 20);
  }

  function simulate(N, n, p) {
    const successes = new Array(N);
    const paths = [];                   // net-success paths of the first MAX_PATHS experiments
    const visited = new Set();          // lattice points (net, trial) reached by any experiment
    for (let i = 0; i < N; i++) {
      let x = 0;
      const path = i < MAX_PATHS ? [0] : null;
      visited.add(`0,0`);
      for (let t = 1; t <= n; t++) {
        if (Math.random() < p) x++;
        const net = 2 * x - t;          // successes − failures
        visited.add(`${net},${t}`);
        if (path) path.push(net);
      }
      successes[i] = x;
      if (path) paths.push(path);
    }
    return { N, n, p, successes, paths, visited };
  }

  // ── Drawing ────────────────────────────────────────────────────────────────
  // Paths run from the top (trial 0) to the bottom (trial n); x is the net
  // number of successes. The bars at the bottom show where all experiments ended.
  function drawWalk(r) {
    if (!walkPlot.classList.contains('js-plotly-plot')) walkPlot.replaceChildren(); // first run: drop the placeholder
    const { n, N } = r;
    const yOf = (t) => n - t;
    const gx = [], gy = [];
    r.paths.forEach((path) => { path.forEach((net, t) => { gx.push(net); gy.push(yOf(t)); }); gx.push(null); gy.push(null); });
    const nodes = [...r.visited].map((s) => s.split(',').map(Number));
    // Final positions, scaled so the tallest bar is n/4 high
    const finals = new Map();
    r.successes.forEach((x) => { const net = 2 * x - n; finals.set(net, (finals.get(net) || 0) + 1); });
    const fx = [...finals.keys()], maxF = Math.max(...finals.values());
    const traces = [
      { type: 'bar', x: fx, y: fx.map((k) => (finals.get(k) / maxF) * (n / 4)), width: 1, base: 0,
        marker: { color: COLORS.steelblue, opacity: 0.5 }, customdata: fx.map((k) => finals.get(k)),
        hovertemplate: 'Net successes %{x}<br>%{customdata} experiments<extra></extra>' },
      { type: 'scatter', mode: 'lines', x: gx, y: gy, line: { color: 'rgba(128,128,128,0.4)', width: 1 }, hoverinfo: 'skip' },
      { type: 'scatter', mode: 'markers', x: nodes.map((d) => d[0]), y: nodes.map((d) => yOf(d[1])),
        marker: { color: 'rgba(0,0,0,0.35)', size: 2.5 }, hoverinfo: 'skip' },
    ];
    [COLORS.steelblue, COLORS.coral, '#cd0000'].slice(0, r.paths.length).forEach((c, i) => traces.push({
      type: 'scatter', mode: 'lines', x: r.paths[i], y: r.paths[i].map((_, t) => yOf(t)), line: { color: c, width: 2 },
      hovertemplate: `Experiment ${i + 1}<br>net %{x} after trial %{customdata}<extra></extra>`,
      customdata: r.paths[i].map((_, t) => t),
    }));
    const note = N > MAX_PATHS ? `Showing paths for the first ${MAX_PATHS} of ${N.toLocaleString('en-US')} experiments; the bars count all of them.` : null;
    window.Plotly.react(walkPlot, traces, baseLayout({
      title: note ? { text: note, font: { size: 11 } } : undefined,
      margin: { l: 20, r: 20, t: note ? 35 : 10, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'Net Successes (Successes − Failures)' }, range: [-n - 0.5, n + 0.5] }),
      yaxis: { visible: false, range: [-0.3, n + 0.5] },
    }), plotConfig);
  }

  function exportCSV() {
    if (!results) { message.replaceChildren(errorMessage('Run the experiments first, then export.')); return; }
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);
    downloadCSV(`binomial_results_${stamp}.csv`, [['Successes'], ...results.successes.map((x) => [x])]);
  }
}
