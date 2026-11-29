// Bayes Diagnostic Test (port of server_experiments.R / ui_experiments.R).
//
// A population of 400 people is shown as a 20 × 20 grid, split into true and
// false positives and negatives; Bayes' rule gives the probability of the
// condition given the test result.

import { el, well, numericInput, selectInput, placeholder, errorMessage } from '../lib/ui.js';
import { loadPlotly, baseLayout } from '../lib/plots.js';

const plotConfig = { responsive: true, displayModeBar: false };
const TOTAL = 400, SIDE = 20;
const CATS = {
  tn: { color: '#4682b4', symbol: 'circle', label: 'No condition, negative test (true negative)' },
  fp: { color: '#ff0000', symbol: 'circle', label: 'No condition, positive test (false positive)' },
  tp: { color: '#cd0000', symbol: 'diamond', label: 'Has condition, positive test (true positive)' },
  fn: { color: '#8e44ad', symbol: 'diamond', label: 'Has condition, negative test (false negative)' },
};

export function mountBayesTest(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const prevalence = numericInput('Prevalence of condition in population (%):', 5, { min: 0.1, max: 99.9, step: 0.1 });
  const sensitivity = numericInput('Sensitivity of test (%):', 95, { min: 1, max: 100, step: 0.1 });
  const specificity = numericInput('Specificity of test (%):', 90, { min: 1, max: 100, step: 0.1 });
  const result = selectInput('Test Result:', [
    { value: 'positive', label: 'Positive result' },
    { value: 'negative', label: 'Negative result' },
  ], 'positive');
  const message = el('div');
  const btn = el('button', { type: 'button', class: 'btn btn-primary btn-run', onclick: () => { shown = true; draw(); } },
    'How should I interpret this result?');
  const help = (t) => el('span', { class: 'help-block' }, t);
  const side = well('Diagnostic Test Parameters', 'Enter the characteristics of the diagnostic test and population:',
    prevalence.node, sensitivity.node, specificity.node, result.node, btn, message, el('br'),
    help('Sensitivity: Probability of testing positive when condition is present'),
    help('Specificity: Probability of testing negative when condition is absent'));

  // ── Main panel ─────────────────────────────────────────────────────────────
  const grid = el('div', { style: 'height:500px' });
  grid.append(placeholder('Press “How should I interpret this result?” to begin.'));
  const legendItem = (c) => el('div', { class: 'bayes-legend-item' },
    el('span', { class: 'bayes-mark', style: `color:${c.color}` }, c.symbol === 'circle' ? '●' : '◆'), c.label);
  const legend = el('div', { class: 'bayes-legend' }, el('h5', {}, 'Legend:'),
    ...['tn', 'fp', 'tp', 'fn'].map((k) => legendItem(CATS[k])),
    el('div', { class: 'bayes-legend-key' }, '● = No condition', el('br'), '◆ = Has condition'));
  const prob = el('div'), explain = el('div', { class: 'bayes-explain' }), complement = el('div');
  const interpretation = el('div', { class: 'bayes-result', style: 'display:none' }, prob, explain, complement);
  const main = el('div', { class: 'g-col-12 g-col-lg-8' }, well('Population Visualization',
    'Each dot represents 0.25% of the tested population (400 people total):',
    el('div', { class: 'grid' }, el('div', { class: 'g-col-12 g-col-md-8' }, grid), el('div', { class: 'g-col-12 g-col-md-4' }, legend)),
    el('h4', {}, 'Bayesian Interpretation'), interpretation));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  // Shown after the first button press, then follows the inputs
  let shown = false;
  [prevalence, sensitivity, specificity].forEach((c) => c.input.addEventListener('input', () => shown && draw()));
  result.input.addEventListener('change', () => shown && draw());

  async function draw() {
    message.replaceChildren();
    const prevPct = prevalence.get(), sensPct = sensitivity.get(), specPct = specificity.get();
    const err = ![prevPct, sensPct, specPct].every(Number.isFinite) ? 'Please fill in all three percentages.'
      : !(prevPct > 0 && prevPct < 100) ? 'Prevalence must be between 0% and 100%.'
      : !(sensPct >= 0 && sensPct <= 100 && specPct >= 0 && specPct <= 100) ? 'Sensitivity and specificity must be between 0% and 100%.' : null;
    if (err) { message.append(errorMessage(err)); return; }
    const prev = prevPct / 100, sens = sensPct / 100, spec = specPct / 100;

    // Counts in a population of 400 (rounded, as in the original app)
    const has = Math.round(prev * TOTAL), no = TOTAL - has;
    const tp = Math.round(has * sens), fn = has - tp;
    const tn = Math.round(no * spec), fp = no - tn;

    // Fill the grid row by row from the bottom: TN, FP, TP, FN
    const order = [['tn', tn], ['fp', fp], ['tp', tp], ['fn', fn]];
    const pts = { tn: [], fp: [], tp: [], fn: [] };
    let idx = 0;
    for (const [k, count] of order) {
      for (let i = 0; i < count; i++, idx++) pts[k].push([(idx % SIDE) + 1, Math.floor(idx / SIDE) + 1]);
    }
    await loadPlotly();
    if (!grid.classList.contains('js-plotly-plot')) grid.replaceChildren();
    const traces = order.map(([k]) => ({
      type: 'scatter', mode: 'markers', name: CATS[k].label, x: pts[k].map((p) => p[0]), y: pts[k].map((p) => p[1]),
      marker: { color: CATS[k].color, symbol: CATS[k].symbol, size: CATS[k].symbol === 'circle' ? 12 : 14 },
      hovertemplate: `${CATS[k].label}<br>${pts[k].length} of 400 people<extra></extra>`,
    }));
    const axis = { range: [0.5, SIDE + 0.5], tickvals: [5, 10, 15, 20], gridcolor: '#e5e5e5', zeroline: false, fixedrange: true };
    window.Plotly.react(grid, traces, baseLayout({
      title: { text: `Population of 400 people (Prevalence: ${prevPct}%)`, font: { size: 13 } },
      margin: { l: 30, r: 10, t: 40, b: 30 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: { ...axis, constrain: 'domain' },
      yaxis: { ...axis, scaleanchor: 'x', scaleratio: 1, constrain: 'domain' },
    }), plotConfig);

    // Bayes' rule with the exact probabilities
    const pct = (v) => `${(v * 100).toFixed(1)}%`;
    if (result.get() === 'positive') {
      const ppv = (sens * prev) / (sens * prev + (1 - spec) * (1 - prev));
      prob.textContent = `The probability the subject HAS the condition is: ${pct(ppv)}`;
      explain.textContent = `This is because there are ${tp} true positives (red diamonds) out of the total number of positive tests ${tp + fp} (red diamonds + red circles)`;
      complement.textContent = `The probability the subject does NOT have the condition is: ${pct(1 - ppv)}`;
    } else {
      const npv = (spec * (1 - prev)) / (spec * (1 - prev) + (1 - sens) * prev);
      prob.textContent = `The probability the subject does NOT have the condition is: ${pct(npv)}`;
      explain.textContent = `This is because there are ${tn} true negatives (blue circles) out of the total number of negative tests ${tn + fn} (blue circles + purple diamonds)`;
      complement.textContent = `The probability the subject HAS the condition is: ${pct(1 - npv)}`;
    }
    interpretation.style.display = '';
  }
}
