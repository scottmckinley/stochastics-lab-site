// Bayesian Prevalence (port of server_bayes_binomial.R / ui_bayes_binomial.R).
// Beta–Binomial conjugate analysis of a prevalence θ: a Beta(a, b) prior and
// k positives / m negatives give a Beta(a + k, b + m) posterior. Updates live.

import { el, well, placeholder, errorMessage } from '../lib/ui.js';
import { round } from '../lib/stats.js';
import { loadPlotly, baseLayout, axisStyle, plotConfig } from '../lib/plots.js';
import { linkedInput } from '../lib/calculator.js';
import { dbeta, qbeta } from '../vendor/stdlib.js';

const PRIOR = '#2E86C1';
const POST = '#E74C3C';
const f3 = (x) => (Number.isFinite(x) ? x.toFixed(3) : 'NA');
const pc = (x) => (Number.isFinite(x) ? `${(x * 100).toFixed(1)}%` : 'NA');

// Summary of a Beta(a, b) distribution, with the central interval at `level`
export function betaSummary(a, b, level) {
  const mean = a / (a + b);
  const variance = (a * b) / ((a + b) ** 2 * (a + b + 1));
  // Mode: interior peak when a, b > 1; otherwise the density is highest at an
  // end (0 or 1), except the uniform (a = b = 1) and U-shaped (a, b < 1) cases
  const mode = a > 1 && b > 1 ? (a - 1) / (a + b - 2)
    : a === 1 && b === 1 ? NaN
      : a <= 1 && b >= 1 ? 0
        : a >= 1 && b <= 1 ? 1 : NaN;
  const tail = (1 - level) / 2;
  return { mean, variance, sd: Math.sqrt(variance), mode, lo: qbeta(tail, a, b), hi: qbeta(1 - tail, a, b) };
}

export function mountBayesPrevalence(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const onChange = () => update();
  const a = linkedInput({ label: 'Prior <i>a</i>:', value: 1, step: 0.1, min: 0, onChange });
  const b = linkedInput({ label: 'Prior <i>b</i>:', value: 1, step: 0.1, min: 0, onChange });
  const pos = linkedInput({ label: 'Number of Positive Outcomes:', value: 10, step: 1, min: 0, onChange });
  const neg = linkedInput({ label: 'Number of Negative Outcomes:', value: 40, step: 1, min: 0, onChange });
  a.setBase(0, 20); b.setBase(0, 20);
  pos.setBase(0, 100); neg.setBase(0, 100);
  const obsLine = el('p', { class: 'small', style: 'margin-top:0.5rem' });
  const inputError = el('div');
  const side = well('Bayesian Analysis Parameters', null,
    el('p', {}, 'Use Beta–Binomial conjugate analysis to estimate a prevalence θ (the proportion of positives in the population), with its uncertainty.'),
    el('h5', {}, 'Prior Distribution: Beta(a, b)'),
    el('p', { class: 'small text-muted' }, 'Express your belief about θ before seeing the data.'),
    a.node, b.node,
    el('p', { class: 'small text-muted' }, 'The prior acts like a earlier positives and b earlier negatives, so larger values express stronger prior beliefs; ' +
      'the prior mean is a / (a + b). a = b = 1 gives a uniform prior (every value of θ equally likely). ' +
      'a = b = 0 is the non-informative prior: it adds no earlier outcomes, so the posterior mean equals the observed proportion. ' +
      'It is improper (not a probability distribution), so it has no curve to draw.'),
    el('h5', { style: 'margin-top:1rem' }, 'Observed Data'),
    pos.node, neg.node, obsLine, inputError);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const plot = el('div', { style: 'height:400px' }, placeholder('Loading…'));
  const priorBox = el('div', { class: 'belief-box belief-prior' });
  const postBox = el('div', { class: 'belief-box belief-post' });
  const level = linkedInput({ label: 'Credibility Level:', value: 0.95, step: 0.01, min: 0.01, max: 0.99, onChange });
  level.setBase(0.5, 0.99);
  const ciText = el('div');
  const statsTable = el('div');
  const top = el('div', { class: 'g-col-12 g-col-lg-8' },
    well('Prior and Posterior Distributions', null, plot,
      el('div', { class: 'grid', style: 'margin-top:0.75rem' },
        el('div', { class: 'g-col-12 g-col-md-6' }, priorBox),
        el('div', { class: 'g-col-12 g-col-md-6' }, postBox))));
  root.replaceChildren(
    el('div', { class: 'grid', style: 'align-items:start' }, el('div', { class: 'g-col-12 g-col-lg-4' }, side), top),
    el('div', { class: 'grid', style: 'align-items:start' },
      el('div', { class: 'g-col-12 g-col-md-6' }, well('Credible Interval', null, level.node, ciText)),
      el('div', { class: 'g-col-12 g-col-md-6' }, well('Summary Statistics', null, statsTable))),
    well('Interpretation Guide', null, el('ul', {}, ...[
      ['Prior distribution:', 'your belief about the prevalence θ before seeing the data.'],
      ['Posterior distribution:', 'your updated belief about θ after combining the prior with the observed data.'],
      ['Credible interval:', 'a range that contains θ with the stated probability, according to the posterior.'],
      ['Posterior mean:', 'a point estimate of θ after updating.'],
      ['Effective sample size:', 'a + b + (number of observations): the prior counts as if it were a + b earlier observations.'],
    ].map(([h, t]) => el('li', {}, el('b', {}, h), ` ${t}`)))));

  async function update() {
    const [pa, pb, k, m, lv] = [a.get(), b.get(), pos.get(), neg.get(), level.get()];
    const problems = [];
    if (!(pa >= 0) || !(pb >= 0)) problems.push('Prior a and b must be 0 or more.');
    if (!(k >= 0) || !(m >= 0) || !Number.isInteger(k) || !Number.isInteger(m)) problems.push('The numbers of outcomes must be whole numbers, 0 or more.');
    if (!(lv > 0 && lv < 1)) problems.push('The credibility level must be between 0 and 1.');
    inputError.replaceChildren(...problems.map((t) => errorMessage(t)));
    const n = k + m;
    obsLine.textContent = problems.length || n === 0 ? (n === 0 ? 'No outcomes observed yet: the posterior equals the prior.' : '')
      : `Observed proportion: ${round(k / n)} (${(100 * k / n).toFixed(2)}%) out of ${n} total outcomes.`;
    if (problems.length) return;

    const A = pa + k, B = pb + m;
    const lvlText = `${+(lv * 100).toFixed(1)}%`;
    // a = 0 or b = 0 is an improper prior: no density, mean or interval. The
    // posterior is proper once a + k > 0 and b + m > 0.
    const improperPrior = pa === 0 || pb === 0;
    const priorText = `Beta(${round(pa)}, ${round(pb)})`;
    const improperNote = `${priorText}<br/>Improper prior: not a probability distribution, so it has no mean, ` +
      `credible interval or curve.${pa === 0 && pb === 0 ? '<br/>It adds no earlier outcomes: the posterior mean equals the observed proportion.' : ''}`;
    if (A === 0 || B === 0) {
      const need = A === 0 && B === 0 ? 'at least one positive and one negative outcome'
        : A === 0 ? 'at least one positive outcome (or a > 0)' : 'at least one negative outcome (or b > 0)';
      inputError.replaceChildren(errorMessage(`With this prior the posterior is improper too. It needs ${need}.`));
      priorBox.replaceChildren(el('h6', {}, 'Your Prior Belief'), el('div', { class: 'belief-body', html: improperPrior ? improperNote : priorText }));
      postBox.replaceChildren(el('h6', {}, 'Your Posterior Belief'), el('div', { class: 'belief-body' }, 'Improper: no posterior distribution yet.'));
      [ciText, statsTable].forEach((x) => x.replaceChildren());
      window.Plotly?.purge(plot);
      plot.replaceChildren(placeholder(`The posterior is improper: it needs ${need}.`));
      return;
    }
    const prior = improperPrior ? null : betaSummary(pa, pb, lv), post = betaSummary(A, B, lv);

    // Belief boxes
    const belief = (title, s, params) => [
      el('h6', {}, title),
      el('div', { class: 'belief-body', html:
        `${params}<br/>Mean: ${f3(s.mean)} (${pc(s.mean)})<br/>— ${lvlText} credible interval —<br/>` +
        `Lower: ${f3(s.lo)} (${pc(s.lo)})<br/>Upper: ${f3(s.hi)} (${pc(s.hi)})` }),
    ];
    priorBox.replaceChildren(...(improperPrior
      ? [el('h6', {}, 'Your Prior Belief'), el('div', { class: 'belief-body', html: improperNote })]
      : belief('Your Prior Belief', prior, priorText)));
    postBox.replaceChildren(...belief('Your Posterior Belief', post, `Beta(${round(A)}, ${round(B)})`));

    ciText.replaceChildren(
      el('p', { html: `<b>${lvlText} credible interval for θ:</b> [${round(post.lo)}, ${round(post.hi)}]` }),
      el('p', {}, `Interpretation: given the prior and the data, there is a ${lvlText} probability that the prevalence θ ` +
        `lies between ${round(post.lo)} and ${round(post.hi)}. This is the central interval of the posterior, ` +
        'shaded in the plot.'));
    const modeText = Number.isFinite(post.mode) ? round(post.mode) : 'no single peak';
    statsTable.replaceChildren(el('table', { class: 'lab-table', style: 'width:100%' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Parameter'), el('th', {}, 'Value'))),
      el('tbody', {}, ...[
        ['Prior Mean', improperPrior ? 'none (improper prior)' : round(prior.mean)],
        ['Posterior Mean', round(post.mean)],
        ['Posterior Mode', modeText],
        ['Posterior SD', round(post.sd)],
        ['Posterior Variance', round(post.variance, 6)],
        ['Effective Sample Size', round(A + B, 1)],
      ].map(([p, v]) => el('tr', {}, el('td', {}, p), el('td', {}, v))))));

    // Densities on a grid that avoids the endpoints (a density can be infinite there)
    await loadPlotly();
    if (!plot.classList.contains('js-plotly-plot')) plot.replaceChildren();
    const N = 801;
    const xs = Array.from({ length: N }, (_, i) => 0.0005 + (0.999 * i) / (N - 1));
    const yPrior = improperPrior ? [] : xs.map((x) => dbeta(x, pa, pb));
    const yPost = xs.map((x) => dbeta(x, A, B));
    const inside = xs.filter((x) => x >= post.lo && x <= post.hi);
    const band = [post.lo, ...inside, post.hi];
    // Axis height: a Beta density with a < 1 (or b < 1) is unbounded at 0 (or 1),
    // so leave that end out and let the spike run off the top
    const peak = (ys, p, q) => Math.max(...ys.filter((y, i) => Number.isFinite(y)
      && !(p < 1 && xs[i] < 0.02) && !(q < 1 && xs[i] > 0.98)));
    const postMax = peak(yPost, A, B);
    const priorMax = improperPrior ? 0 : peak(yPrior, pa, pb);
    const yMax = 1.08 * Math.max(postMax, Math.min(priorMax, 1.6 * postMax));
    const traces = [
      { type: 'scatter', mode: 'lines', x: band, y: band.map((x) => dbeta(x, A, B)), fill: 'tozeroy',
        fillcolor: 'rgba(231,76,60,0.18)', line: { width: 0 }, hoverinfo: 'skip', name: `${lvlText} credible interval` },
      improperPrior
        // Improper prior: nothing to draw, but keep it in the legend
        ? { type: 'scatter', mode: 'lines', x: [null], y: [null], name: `Prior: ${priorText}, improper (no curve)`,
          line: { color: PRIOR, width: 2.5, dash: 'dot' }, hoverinfo: 'skip' }
        : { type: 'scatter', mode: 'lines', x: xs, y: yPrior, name: `Prior: ${priorText}`,
          line: { color: PRIOR, width: 2.5 }, hovertemplate: 'θ = %{x:.3f}<br>prior density %{y:.3f}<extra></extra>' },
      { type: 'scatter', mode: 'lines', x: xs, y: yPost, name: `Posterior: Beta(${round(A)}, ${round(B)})`,
        line: { color: POST, width: 2.5 }, hovertemplate: 'θ = %{x:.3f}<br>posterior density %{y:.3f}<extra></extra>' },
    ];
    const shapes = n > 0 ? [{ type: 'line', x0: k / n, x1: k / n, yref: 'paper', y0: 0, y1: 1, line: { color: '#666', width: 1.5, dash: 'dot' } }] : [];
    window.Plotly.react(plot, traces, baseLayout({
      title: { text: 'Prior vs Posterior Distribution', font: { size: 14 } },
      margin: { l: 55, r: 20, t: 70, b: 45 },
      showlegend: true, legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: 1.02, yanchor: 'bottom' },
      xaxis: axisStyle({ title: { text: 'Prevalence θ' }, range: [0, 1] }),
      yaxis: axisStyle({ title: { text: 'Density' }, range: [0, yMax] }),
      shapes,
      annotations: n > 0 ? [{ x: k / n, yref: 'paper', y: 1, yanchor: 'top', xanchor: k / n > 0.8 ? 'right' : 'left',
        showarrow: false, text: ' observed proportion ', font: { size: 11, color: '#555' } }] : [],
    }), { ...plotConfig });
  }

  update();
}
