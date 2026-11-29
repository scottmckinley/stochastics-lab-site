// Poisson Arrivals (port of server_poisson_arrivals.R / ui_poisson_arrivals.R).
//
// Each experiment draws N ~ Poisson(λt) arrivals and places them uniformly on
// [0, t]. The first five processes are shown as arrival times; the panel below
// shows the distribution of N across experiments.

import { el, well, numericInput, actionButton, errorMessage, placeholder, confirmLargeRun } from '../lib/ui.js';
import { countDistribution } from '../lib/countDistribution.js';
import { loadPlotly, COLORS, baseLayout, axisStyle } from '../lib/plots.js';
import { beeswarmOffsets, downloadCSV } from '../lib/stats.js';
import { rpois, dpois, ppois } from '../vendor/stdlib.js';

const SHOWN = 5;
const plotConfig = { responsive: true, displayModeBar: false };

export function mountPoisson(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const rate = numericInput('Arrival Rate (λ):', 5, { min: 0.1, step: 0.1 });
  const duration = numericInput('Time Duration (t):', 10, { min: 0.1, step: 0.1 });
  const numExp = numericInput('Number of Experiments:', 1000, { min: 1, max: 10000, step: 1 });
  const message = el('div');
  const runBtn = actionButton('Simulate Arrivals!', () => run());
  const help = (t) => el('span', { class: 'help-block' }, t);
  const exportBtn = el('button', { type: 'button', class: 'btn btn-success btn-download', onclick: () => exportCSV() },
    'Export Results to CSV');
  const side = well('Simulation Parameters', 'Configure your Poisson arrival process:',
    rate.node, duration.node, numExp.node, runBtn, message, el('br'),
    help('Each experiment draws N ~ Poisson(λt) arrivals, then places N uniform arrival times on [0, t] and sorts them.'),
    help('The histogram shows the distribution of total arrival counts across experiments.'),
    el('br'), exportBtn);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const procPlot = el('div', { style: 'height:360px' });
  procPlot.append(placeholder('Press “Simulate Arrivals!” to begin.'));
  const outcomes = countDistribution({
    xLabel: 'Number of Arrivals', unit: 'Arrivals',
    calcDefaults: { left: 50, right: 50, lower: 40, upper: 60 },
  });
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Example Processes', `The first ${SHOWN} Poisson process realizations. Each dot marks an arrival on [0, t].`, procPlot),
    well('Distribution of Outcomes', 'Histogram and empirical CDF of the number of arrivals in each experiment:', outcomes.node));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  let results = null;

  async function run() {
    message.replaceChildren();
    const lam = rate.get(), t = duration.get(), N = Math.round(numExp.get());
    const err = !(lam > 0) ? 'The arrival rate λ must be positive.'
      : !(t > 0) ? 'The time duration t must be positive.'
      : !(N >= 1 && N <= 10000) ? 'Number of experiments must be between 1 and 10,000.' : null;
    if (err) { message.append(errorMessage(err)); return; }
    // About λt draws per experiment
    if (!(await confirmLargeRun(message, Math.round(N * lam * t),
      `${N.toLocaleString('en-US')} experiments × about ${+(lam * t).toFixed(1)} arrivals each`))) return;

    runBtn.disabled = true;
    runBtn.textContent = 'Simulating…';
    setTimeout(async () => {
      try {
        const mu = lam * t;
        const counts = Array.from({ length: N }, () => rpois(mu));
        // Arrival times only matter for the processes that are drawn
        const shown = counts.slice(0, SHOWN).map((k) => Array.from({ length: k }, () => Math.random() * t).sort((a, b) => a - b));
        results = { lam, t, N, mu, counts, shown };
        await loadPlotly();
        drawProcesses(results);
        await outcomes.update({
          values: counts,
          theory: { name: `Poisson(λt = ${+mu.toFixed(4)})`, pmf: (k) => dpois(k, mu), cdf: (k) => ppois(k, mu),
            mean: mu, sd: Math.sqrt(mu), support: poissonSupport(mu) },
        });
      } catch (e) {
        message.append(errorMessage(`Something went wrong: ${e.message}`));
        console.error(e);
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = 'Simulate Arrivals!';
      }
    }, 20);
  }

  // One row per process; overlapping arrivals are spread vertically within the row
  function drawProcesses(r) {
    if (!procPlot.classList.contains('js-plotly-plot')) procPlot.replaceChildren();
    const rows = r.shown.length;
    const traces = r.shown.map((times, i) => {
      const off = times.length ? beeswarmOffsets(times, [0, r.t], 0.012) : [];
      const maxOff = Math.max(1, ...Array.from(off, Math.abs));
      const y = Array.from(off, (o) => rows - i + (o / maxOff) * 0.3);
      return { type: 'scatter', mode: 'markers', x: times, y, marker: { color: COLORS.steelblue, opacity: 0.7, size: 7 },
        hovertemplate: `Process ${i + 1}<br>arrival at t = %{x:.3f}<extra></extra>` };
    });
    window.Plotly.react(procPlot, traces, baseLayout({
      margin: { l: 130, r: 20, t: 10, b: 45 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: 'Time' }, range: [0, r.t] }),
      yaxis: axisStyle({
        range: [0.4, rows + 0.6], tickvals: r.shown.map((_, i) => rows - i),
        ticktext: r.shown.map((times, i) => `Process ${i + 1}: N = ${times.length}`), fixedrange: true,
      }),
    }), plotConfig);
  }

  function exportCSV() {
    if (!results) { message.replaceChildren(errorMessage('Run the simulation first, then export.')); return; }
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);
    downloadCSV(`poisson_arrivals_${stamp}.csv`, [['Experiment', 'Arrivals'], ...results.counts.map((k, i) => [i + 1, k])]);
  }
}

// Range of counts holding all but 0.1% of the Poisson(μ) probability
function poissonSupport(mu) {
  // Start a few SDs from the mean so large λt doesn't need a long search
  let lo = Math.max(0, Math.floor(mu - 5 * Math.sqrt(mu)));
  while (ppois(lo, mu) < 0.0005) lo++;
  let hi = Math.max(lo, Math.floor(mu + 2 * Math.sqrt(mu)));
  while (ppois(hi, mu) < 0.9995) hi++;
  return [lo, hi];
}
