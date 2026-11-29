// Shared population-distribution picker, sampler and true moments.
// Used by the CLT, LLN and (X,Y) experiments.
//
// To add a distribution: add an entry to CATALOG (label, params with defaults,
// sample, moments). The picker, validation and sampling pick it up automatically.

import { el, numericInput, selectInput, radioButtons } from './ui.js';
import { rnorm, rbinom, rhyper, rpois, rbeta, rexp, rgamma, rt, runif, rdunif } from '../vendor/stdlib.js';

const CUSTOM_MAX_K = 20;

export const CATALOG = {
  // ── Discrete ──
  bernoulli: {
    label: 'Bernoulli', discrete: true,
    params: [{ key: 'p', label: 'Probability of success (θ):', value: 0.5, min: 0, max: 1, step: 0.01 }],
    check: ({ p }) => (p < 0 || p > 1 ? 'θ must be between 0 and 1.' : null),
    sample: ({ p }) => () => (Math.random() < p ? 1 : 0),
    moments: ({ p }) => ({ mu: p, sigma: Math.sqrt(p * (1 - p)) }),
  },
  binomial: {
    label: 'Binomial', discrete: true,
    params: [
      { key: 'n', label: 'Number of trials (n):', value: 100, min: 1, step: 1 },
      { key: 'p', label: 'Probability of success (θ):', value: 0.5, min: 0, max: 1, step: 0.01 },
    ],
    check: ({ n, p }) => (!Number.isInteger(n) || n < 1 ? 'n must be a positive integer.'
      : p < 0 || p > 1 ? 'θ must be between 0 and 1.' : null),
    sample: ({ n, p }) => () => rbinom(n, p),
    moments: ({ n, p }) => ({ mu: n * p, sigma: Math.sqrt(n * p * (1 - p)) }),
  },
  geometric: {
    label: 'Geometric', discrete: true,
    // start = 1: X is the trial number of the first success
    // start = 0: X counts the failures before the first success
    params: [
      { key: 'p', label: 'Probability of success (θ):', value: 0.25, min: 0, max: 1, step: 0.01 },
      { key: 'start', label: 'Minimum value:', value: 1, choices: [
        { value: 1, label: '1 &nbsp;<span class="text-muted">(trial number of the first success)</span>' },
        { value: 0, label: '0 &nbsp;<span class="text-muted">(failures before the first success)</span>' },
      ] },
    ],
    check: ({ p }) => (p <= 0 || p > 1 ? 'θ must be greater than 0 and at most 1.' : null),
    // Inversion: the number of failures is ⌊ln U / ln(1 − θ)⌋
    sample: ({ p, start }) => () => (p === 1 ? start : start + Math.floor(Math.log(1 - Math.random()) / Math.log(1 - p))),
    moments: ({ p, start }) => ({ mu: start + (1 - p) / p, sigma: Math.sqrt(1 - p) / p }),
  },
  hypergeometric: {
    label: 'Hypergeometric', discrete: true,
    params: [
      { key: 'N', label: 'Total population size (N):', value: 50, min: 1, step: 1 },
      { key: 'K', label: 'Target group size (K):', value: 20, min: 0, step: 1 },
      { key: 'n', label: 'Number of selections (n):', value: 10, min: 1, step: 1 },
    ],
    check: ({ N, K, n }) => (![N, K, n].every(Number.isInteger) ? 'N, K and n must be whole numbers.'
      : K > N ? 'K cannot exceed N.' : n > N ? 'n cannot exceed N.' : n < 1 ? 'n must be at least 1.' : null),
    sample: ({ N, K, n }) => () => rhyper(N, K, n),
    moments: ({ N, K, n }) => ({
      mu: (n * K) / N,
      sigma: N > 1 ? Math.sqrt(n * (K / N) * ((N - K) / N) * ((N - n) / (N - 1))) : 0,
    }),
  },
  poisson: {
    label: 'Poisson', discrete: true,
    params: [{ key: 'mu', label: 'Mean parameter (μ):', value: 5, min: 0.1, step: 0.1 }],
    check: ({ mu }) => (mu <= 0 ? 'μ must be positive.' : null),
    sample: ({ mu }) => () => rpois(mu),
    moments: ({ mu }) => ({ mu, sigma: Math.sqrt(mu) }),
  },
  uniform: {
    label: 'Uniform (integers)', discrete: true,
    params: [
      { key: 'min', label: 'Minimum:', value: 1, min: 0, step: 1 },
      { key: 'max', label: 'Maximum:', value: 10, min: 1, step: 1 },
    ],
    check: ({ min, max }) => (!Number.isInteger(min) || !Number.isInteger(max) ? 'Minimum and maximum must be whole numbers.'
      : min > max ? 'Minimum cannot exceed maximum.' : null),
    sample: ({ min, max }) => () => rdunif(min, max),
    moments: ({ min, max }) => ({ mu: (min + max) / 2, sigma: Math.sqrt(((max - min + 1) ** 2 - 1) / 12) }),
  },
  custom: {
    label: 'Custom', discrete: true, params: [], // values/weights come from the custom table
    check: ({ values, weights }) => {
      if (values.some(Number.isNaN)) return 'Custom distribution: every value must be filled in.';
      if (weights.some(Number.isNaN)) return 'Custom distribution: every weight must be filled in.';
      if (weights.some((w) => w < 0)) return 'Custom distribution: weights cannot be negative.';
      if (!(weights.reduce((a, b) => a + b, 0) > 0)) return 'Custom distribution: weights must have a positive sum.';
      return null;
    },
    sample: ({ values, weights }) => {
      const total = weights.reduce((a, b) => a + b, 0);
      const cum = [];
      weights.reduce((acc, w, i) => (cum[i] = acc + w / total), 0);
      return () => {
        const u = Math.random();
        for (let i = 0; i < cum.length; i++) if (u < cum[i]) return values[i];
        return values[values.length - 1];
      };
    },
    moments: ({ values, weights }) => {
      const total = weights.reduce((a, b) => a + b, 0);
      const p = weights.map((w) => w / total);
      const mu = p.reduce((a, pi, i) => a + pi * values[i], 0);
      const v = p.reduce((a, pi, i) => a + pi * (values[i] - mu) ** 2, 0);
      return { mu, sigma: Math.sqrt(v) };
    },
  },
  // ── Continuous ──
  normal: {
    label: 'Normal',
    params: [
      { key: 'mean', label: 'Mean (μ):', value: 0 },
      { key: 'sd', label: 'Standard Deviation (σ):', value: 1, min: 0.01 },
    ],
    check: ({ sd }) => (sd <= 0 ? 'σ must be positive.' : null),
    sample: ({ mean, sd }) => () => rnorm(mean, sd),
    moments: ({ mean, sd }) => ({ mu: mean, sigma: sd }),
  },
  beta: {
    label: 'Beta',
    params: [
      { key: 'a', label: 'a:', value: 2, min: 0.01, step: 0.1 },
      { key: 'b', label: 'b:', value: 5, min: 0.01, step: 0.1 },
    ],
    check: ({ a, b }) => (a <= 0 || b <= 0 ? 'a and b must be positive.' : null),
    sample: ({ a, b }) => () => rbeta(a, b),
    moments: ({ a, b }) => ({ mu: a / (a + b), sigma: Math.sqrt((a * b) / ((a + b) ** 2 * (a + b + 1))) }),
  },
  exponential: {
    label: 'Exponential',
    params: [{ key: 'lambda', label: 'Rate (λ):', value: 1, min: 0.01, step: 0.1 }],
    check: ({ lambda }) => (lambda <= 0 ? 'λ must be positive.' : null),
    sample: ({ lambda }) => () => rexp(lambda),
    moments: ({ lambda }) => ({ mu: 1 / lambda, sigma: 1 / lambda }),
  },
  gamma: {
    label: 'Gamma',
    params: [
      { key: 'alpha', label: 'Shape (α):', value: 2, min: 0.01, step: 0.1 },
      { key: 'lambda', label: 'Rate (λ):', value: 1, min: 0.01, step: 0.1 },
    ],
    check: ({ alpha, lambda }) => (alpha <= 0 || lambda <= 0 ? 'α and λ must be positive.' : null),
    sample: ({ alpha, lambda }) => () => rgamma(alpha, lambda),
    moments: ({ alpha, lambda }) => ({ mu: alpha / lambda, sigma: Math.sqrt(alpha) / lambda }),
  },
  t: {
    label: 't-Distribution',
    params: [{ key: 'df', label: 'Degrees of Freedom:', value: 5, min: 1 }],
    check: ({ df }) => (df <= 0 ? 'Degrees of freedom must be positive.' : null),
    sample: ({ df }) => () => rt(df),
    moments: ({ df }) => ({ mu: df > 1 ? 0 : NaN, sigma: df > 2 ? Math.sqrt(df / (df - 2)) : NaN }),
  },
  cont_uniform: {
    label: 'Uniform',
    params: [
      { key: 'min', label: 'Minimum:', value: 0 },
      { key: 'max', label: 'Maximum:', value: 1 },
    ],
    check: ({ min, max }) => (min >= max ? 'Minimum must be less than maximum.' : null),
    sample: ({ min, max }) => () => runif(min, max),
    moments: ({ min, max }) => ({ mu: (min + max) / 2, sigma: (max - min) / Math.sqrt(12) }),
  },
  triangular: {
    label: 'Triangular',
    params: [
      { key: 'min', label: 'Minimum:', value: 0 },
      { key: 'mode', label: 'Mode:', value: 0.5 },
      { key: 'max', label: 'Maximum:', value: 1 },
    ],
    check: ({ min, mode, max }) => (min >= max ? 'Minimum must be less than maximum.'
      : mode < min || mode > max ? 'Mode must lie between minimum and maximum.' : null),
    sample: ({ min: a, mode: c, max: b }) => {
      const fc = (c - a) / (b - a);
      return () => {
        const u = Math.random();
        return u < fc ? a + Math.sqrt(u * (b - a) * (c - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - c));
      };
    },
    moments: ({ min: a, mode: c, max: b }) => ({
      mu: (a + b + c) / 3,
      sigma: Math.sqrt((a * a + b * b + c * c - a * b - a * c - b * c) / 18),
    }),
  },
};

const GROUPS = [
  { group: 'Discrete', keys: ['bernoulli', 'binomial', 'geometric', 'hypergeometric', 'poisson', 'uniform', 'custom'] },
  { group: 'Continuous', keys: ['normal', 'beta', 'exponential', 'gamma', 't', 'cont_uniform', 'triangular'] },
];

// Custom discrete table: number of values, then a values/weights table.
// Weights need not sum to one; they are normalized when sampling.
export function customDiscreteInput() {
  const k = numericInput('Number of values:', 5, { min: 1, max: CUSTOM_MAX_K, step: 1 });
  const tableHolder = el('div');
  const sumCell = el('td', { style: 'text-align:center' }, '');
  let rows = []; // [{val, wt}] input elements, kept so typed entries survive resizing

  const updateSum = () => {
    const w = rows.map((r) => (r.wt.value.trim() === '' ? NaN : Number(r.wt.value)));
    sumCell.textContent = w.some(Number.isNaN) ? '—' : String(+w.reduce((a, b) => a + b, 0).toFixed(6));
  };
  const render = () => {
    let n = Math.round(k.get());
    if (!(n >= 1)) return;
    n = Math.min(n, CUSTOM_MAX_K);
    while (rows.length < n) {
      const i = rows.length + 1;
      const val = el('input', { type: 'number', class: 'form-control', value: i, step: 'any' });
      const wt = el('input', { type: 'number', class: 'form-control', value: 1, min: 0, step: 'any', oninput: updateSum });
      rows.push({ val, wt });
    }
    const shown = rows.slice(0, n);
    tableHolder.replaceChildren(el('table', { class: 'custom-dist-table' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Values'), el('th', {}, 'Weights'))),
      el('tbody', {},
        ...shown.map((r) => el('tr', {}, el('td', {}, r.val), el('td', {}, r.wt))),
        el('tr', { class: 'custom-dist-sum' }, el('td', {}, 'Sum of Weights'), sumCell))));
    updateSum();
  };
  k.input.addEventListener('input', render);
  render();

  const node = el('div', {}, k.node, tableHolder);
  const get = () => {
    const n = Math.min(Math.round(k.get()), CUSTOM_MAX_K);
    const num = (x) => (x.value.trim() === '' ? NaN : Number(x.value));
    const shown = rows.slice(0, n >= 1 ? n : 0);
    return { values: shown.map((r) => num(r.val)), weights: shown.map((r) => num(r.wt)) };
  };
  // Keep the sum in sync after the table is rebuilt
  const observer = new MutationObserver(updateSum);
  observer.observe(tableHolder, { childList: true });
  return { node, get };
}

// Radio buttons for a parameter that takes one of a few values
function choiceControl(label, choices, value) {
  const r = radioButtons(label, choices.map((c) => ({ value: String(c.value), label: c.label })), String(value));
  r.node.classList.add('dist-choice');
  return { node: r.node, get: () => Number(r.get()) };
}

// Builds the "Population Distribution" controls inside `container`.
// Returns { getSpec() } where a spec is { dist, params }.
// `defaults` overrides starting values per distribution,
// e.g. { uniform: { max: 6 } } for a die.
export function distributionPicker(container, { selected = 'bernoulli', defaults = {} } = {}) {
  const select = selectInput('Choose Distribution:',
    GROUPS.map((g) => ({ group: g.group, options: g.keys.map((key) => ({ value: key, label: CATALOG[key].label })) })),
    selected);
  container.append(select.node);

  const panels = {};
  for (const [key, d] of Object.entries(CATALOG)) {
    const panel = el('div', { style: 'display:none' });
    if (key === 'custom') {
      const custom = customDiscreteInput();
      panel.append(custom.node);
      panels[key] = { panel, get: custom.get };
    } else {
      const start = (p) => (defaults[key] && p.key in defaults[key] ? defaults[key][p.key] : p.value);
      // Numeric inputs, or radio buttons for a parameter with `choices`
      const inputs = d.params.map((p) => ({ key: p.key, ctl: p.choices
        ? choiceControl(p.label, p.choices, start(p))
        : numericInput(p.label, start(p), p) }));
      inputs.forEach((i) => panel.append(i.ctl.node));
      panels[key] = { panel, get: () => Object.fromEntries(inputs.map((i) => [i.key, i.ctl.get()])) };
    }
    container.append(panel);
  }
  const show = () => {
    for (const [key, p] of Object.entries(panels)) p.panel.style.display = key === select.get() ? '' : 'none';
  };
  select.input.addEventListener('change', show);
  show();

  return {
    getSpec: () => ({ dist: select.get(), params: panels[select.get()].get() }),
    onChange: (fn) => select.input.addEventListener('change', fn),
  };
}

// Returns an error message for an unusable spec, or null if it is fine.
export function validateSpec({ dist, params }) {
  const d = CATALOG[dist];
  if (dist !== 'custom' && Object.values(params).some((v) => !Number.isFinite(v)))
    return 'Please fill in every distribution parameter.';
  return d.check ? d.check(params) : null;
}

// Returns a function n => Float64Array of n draws.
export function makeSampler({ dist, params }) {
  const draw = CATALOG[dist].sample(params);
  return (n) => {
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) out[i] = draw();
    return out;
  };
}

// True mean and SD ({ mu, sigma }); NaN where undefined (e.g. t with df ≤ 2).
export function trueMoments({ dist, params }) {
  return CATALOG[dist].moments(params);
}

export const isDiscrete = ({ dist }) => Boolean(CATALOG[dist].discrete);
