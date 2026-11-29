// 2x2 Contingency / Fisher's exact test (port of server_exact.R / ui_exact.R).
//
// Under the null hypothesis (Outcome YES equally likely in both groups), the
// number of YES outcomes in the Treatment group is Hypergeometric: a population
// of N participants, K of whom had YES, of which n are in the Treatment group.

import { el, well, numericInput, radioButtons, placeholder } from '../lib/ui.js';
import { loadPlotly, COLORS, baseLayout, axisStyle } from '../lib/plots.js';
import { dhyper, phyper } from '../vendor/stdlib.js';

const plotConfig = { responsive: true, displayModeBar: false };
const RED3 = '#cd0000';

export function mountContingency(root) {
  // ── Sidebar ────────────────────────────────────────────────────────────────
  const tYes = numericInput('Treatment Group, Outcome YES', 20, { min: 0, step: 1 });
  const tNo = numericInput('Treatment Group, Outcome NO', 25, { min: 0, step: 1 });
  const cYes = numericInput('Control Group, Outcome YES', 30, { min: 0, step: 1 });
  const cNo = numericInput('Control Group, Outcome NO', 12, { min: 0, step: 1 });
  const alt = radioButtons('Alternative Hypothesis', [
    { label: 'Treatment Group is LESS LIKELY to have Outcome YES', value: 'less' },
    { label: 'Treatment Group is MORE LIKELY to have Outcome YES', value: 'more' },
  ], 'less');
  const inputError = el('div');
  const showBtn = el('button', { type: 'button', class: 'btn btn-primary btn-run', onclick: () => { shown = true; draw(); } },
    'Display Null Hypothesis Distribution');
  const params = el('div', { class: 'contingency-params' });
  const side = el('div', {},
    well('2x2 Contingencies', 'Testing the null hypothesis that YES outcomes are equally likely for both the treatment and control groups.',
      el('h4', {}, 'Experimental Data'),
      el('div', { class: 'grid contingency-grid' },
        el('div', { class: 'g-col-6' }, tYes.node, cYes.node),
        el('div', { class: 'g-col-6' }, tNo.node, cNo.node)),
      inputError, alt.node, showBtn),
    el('span', { class: 'help-block' }, 'For clinical trials, let Group 1 be the treatment group and Group 2 the control group. ' +
      'Condition 1 might be the condition of having the disease, while Condition 2 corresponds to not having the disease.'),
    params);

  // ── Main panel ─────────────────────────────────────────────────────────────
  const plot = el('div', { style: 'height:400px' });
  plot.append(placeholder('Press “Display Null Hypothesis Distribution” to begin.'));
  const verdict = el('div', { class: 'assessment-text' });
  const assessment = el('div', { class: 'assessment', style: 'display:none' },
    el('h6', {}, 'Hypothesis Test Assessment'), verdict);
  const main = el('div', { class: 'g-col-12 g-col-lg-8' },
    well(null, null, el('h4', { style: 'text-align:center' }, 'Distribution of the null hypothesis'), plot, assessment));
  root.replaceChildren(el('div', { class: 'grid', style: 'align-items:start' },
    el('div', { class: 'g-col-12 g-col-lg-4' }, side), main));

  // The plot appears after the first button press, then follows the inputs
  let shown = false;
  [tYes, tNo, cYes, cNo].forEach((c) => c.input.addEventListener('input', () => { summarize(); if (shown) draw(); }));
  alt.onChange(() => shown && draw());
  summarize();

  function counts() {
    const v = [tYes, tNo, cYes, cNo].map((c) => c.get());
    if (v.some((x) => !Number.isFinite(x))) return { error: 'Please fill in all four counts.' };
    if (v.some((x) => x < 0)) return { error: 'Number of outcomes cannot be negative.' };
    if (v.some((x) => !Number.isInteger(x))) return { error: 'Counts must be whole numbers.' };
    const [a, b, c, d] = v; // treatment yes/no, control yes/no
    return { a, N: a + b + c + d, K: a + c, n: a + b };
  }

  // Hypergeometric parameters, shown under the inputs
  function summarize() {
    const r = counts();
    inputError.replaceChildren();
    if (r.error) {
      inputError.append(el('div', { class: 'input-warning' }, el('b', {}, '⚠ Invalid Input'), el('div', {}, r.error)));
      params.replaceChildren();
      return;
    }
    params.innerHTML = r.N > 0 ? `<b>Hypergeometric parameters</b><br>Total participants (N): ${r.N}<br>` +
      `Participants with Outcome YES (K): ${r.K}<br>Number of participants in Treatment Group (n): ${r.n}` : '';
  }

  async function draw() {
    const r = counts();
    if (r.error || r.N === 0) return;
    const { a, N, K, n } = r;
    // Support: values with probability above the 0.01% and 99.99% quantiles
    const kMin = Math.max(0, n - (N - K)), kMax = Math.min(n, K);
    let lo = kMin; while (lo < kMax && phyper(lo, N, K, n) < 0.0001) lo++;
    let hi = lo; while (hi < kMax && phyper(hi, N, K, n) < 0.9999) hi++;
    const xs = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const pmf = xs.map((x) => dhyper(x, N, K, n));
    // One-sided p-value: probability of a result at least as extreme as a
    const inTail = (x) => (alt.get() === 'less' ? x <= a : x >= a);
    let pValue = 0;
    for (let x = kMin; x <= kMax; x++) if (inTail(x)) pValue += dhyper(x, N, K, n);
    pValue = Math.min(1, pValue);
    const pShown = +pValue.toFixed(4);

    await loadPlotly();
    if (!plot.classList.contains('js-plotly-plot')) plot.replaceChildren();
    window.Plotly.react(plot, [{
      type: 'bar', x: xs, y: pmf, width: 0.9,
      marker: { color: xs.map((x) => (inTail(x) ? RED3 : COLORS.steelblue)), line: { color: 'black', width: 1 } },
      hovertemplate: 'x: %{x}<br>probability: %{y:.4f}<extra></extra>',
    }], baseLayout({
      title: { text: 'YES outcomes appearing in Treatment group', font: { size: 14 } },
      margin: { l: 60, r: 20, t: 45, b: 50 },
      hoverlabel: { bgcolor: 'white' },
      xaxis: axisStyle({ title: { text: `p-value of the experimental outcome: ${pShown}` }, range: [lo - 0.6, hi + 0.6] }),
      yaxis: axisStyle({ title: { text: 'Probability' }, rangemode: 'tozero' }),
      shapes: [{ type: 'line', x0: a, x1: a, yref: 'paper', y0: 0, y1: 1, line: { color: RED3, width: 1.5 } }],
    }), plotConfig);

    assessment.style.display = '';
    verdict.textContent = pShown <= 0.05
      ? 'Using a significance level 0.05, we can REJECT the null hypothesis that the likelihood of Outcome YES is the same for the treatment and control groups.'
      : 'Using a significance level 0.05, we FAIL TO REJECT the null hypothesis that the likelihood of Outcome YES is the same for the treatment and control groups.';
  }
}
