// Discrete distribution calculator (port of server_discrete.R / ui_discrete.R).

import { mountCalculator } from '../lib/calculator.js';
import { dbinom, pbinom, dhyper, phyper, dpois, ppois, rbinom, rhyper, rpois, rdunif } from '../vendor/stdlib.js';
import { customDiscreteInput } from '../lib/distributions.js';

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const whole = (...v) => v.every(Number.isInteger);

const FAMILIES = {
  binomial: {
    label: 'Binomial',
    params: [
      { key: 'n', label: 'Number of trials (n):', value: 10, min: 1, step: 1, slider: [1, 100] },
      { key: 'p', label: 'Probability of success (θ):', value: 0.25, min: 0, max: 1, step: 0.01, slider: [0, 1] },
    ],
    check: ({ n, p }) => (!whole(n) || n < 1 ? 'n must be a positive whole number.' : p < 0 || p > 1 ? 'θ must be between 0 and 1.' : null),
    title: ({ n, p }) => `Binomial Distribution (n = ${n}, θ = ${p})`,
    support: ({ n }) => range(0, n),
    pmf: ({ n, p }, x) => dbinom(x, n, p),
    cdf: ({ n, p }, x) => pbinom(x, n, p),
    moments: ({ n, p }) => ({ mean: n * p, variance: n * p * (1 - p) }),
    sample: ({ n, p }) => () => rbinom(n, p),
  },
  geometric: {
    label: 'Geometric',
    // start = 1: X counts trials up to and including the first success
    // start = 0: X counts failures before the first success
    params: [
      { key: 'p', label: 'Probability of success (θ):', value: 0.25, min: 0, max: 1, step: 0.01, slider: [0.01, 1] },
      { key: 'start', label: 'Minimum value:', value: 1, choices: [
        { value: 1, label: '1 &nbsp;<span class="text-muted">(trials until the first success)</span>' },
        { value: 0, label: '0 &nbsp;<span class="text-muted">(failures before the first success)</span>' },
      ] },
    ],
    check: ({ p }) => (p <= 0 || p > 1 ? 'θ must be greater than 0 and at most 1.' : null),
    title: ({ p, start }) => `Geometric Distribution (θ = ${p}, minimum ${start})`,
    // Up to the 99.9th percentile, but at least 15 values
    support: ({ p, start }) => {
      const k999 = p === 1 ? 0 : Math.ceil(Math.log(0.001) / Math.log(1 - p));
      return range(start, start + Math.max(15, k999));
    },
    pmf: ({ p, start }, x) => (Number.isInteger(x) && x >= start ? p * (1 - p) ** (x - start) : 0),
    cdf: ({ p, start }, x) => (x < start ? 0 : 1 - (1 - p) ** (Math.floor(x) - start + 1)),
    moments: ({ p, start }) => ({ mean: (1 - p) / p + start, variance: (1 - p) / p ** 2 }),
    // Inversion: the number of failures is ⌊ln U / ln(1 − θ)⌋
    sample: ({ p, start }) => () => (p === 1 ? start : start + Math.floor(Math.log(1 - Math.random()) / Math.log(1 - p))),
  },
  hypergeometric: {
    label: 'Hypergeometric',
    params: [
      { key: 'N', label: 'Total population size (N):', value: 50, min: 1, step: 1, slider: [1, 200] },
      { key: 'K', label: 'Target group size (K):', value: 20, min: 0, step: 1, slider: [0, (p) => p.N] },
      { key: 'n', label: 'Number of selections (n):', value: 10, min: 1, step: 1, slider: [1, (p) => p.N] },
    ],
    check: ({ N, K, n }) => (!whole(N, K, n) ? 'N, K and n must be whole numbers.'
      : K > N || n > N ? 'K ≤ N and n ≤ N required.' : K < 0 || n < 1 ? 'K must be at least 0 and n at least 1.' : null),
    title: ({ N, K, n }) => `Hypergeometric Distribution (N = ${N}, K = ${K}, n = ${n})`,
    support: ({ N, K, n }) => range(Math.max(0, n - (N - K)), Math.min(n, K)),
    pmf: ({ N, K, n }, x) => dhyper(x, N, K, n),
    cdf: ({ N, K, n }, x) => phyper(x, N, K, n),
    moments: ({ N, K, n }) => {
      const p = K / N;
      return { mean: n * p, variance: N > 1 ? (n * p * (1 - p) * (N - n)) / (N - 1) : 0 };
    },
    sample: ({ N, K, n }) => () => rhyper(N, K, n),
  },
  poisson: {
    label: 'Poisson',
    params: [{ key: 'mu', label: 'Mean parameter (μ):', value: 5, min: 0.1, step: 0.1, slider: [0.1, 30] }],
    check: ({ mu }) => (mu <= 0 ? 'μ must be positive.' : null),
    title: ({ mu }) => `Poisson Distribution (μ = ${mu})`,
    // Mean ± 4 SD, but at least 0–15
    support: ({ mu }) => range(0, Math.max(15, Math.ceil(mu + 4 * Math.sqrt(mu)))),
    pmf: ({ mu }, x) => dpois(x, mu),
    cdf: ({ mu }, x) => ppois(x, mu),
    moments: ({ mu }) => ({ mean: mu, variance: mu }),
    sample: ({ mu }) => () => rpois(mu),
  },
  uniform: {
    label: 'Uniform (on selected integers)',
    params: [
      { key: 'min', label: 'Minimum:', value: 1, min: 0, step: 1, slider: [0, (p) => p.max] },
      { key: 'max', label: 'Maximum:', value: 10, min: 1, step: 1, slider: [(p) => p.min, 100] },
    ],
    check: ({ min, max }) => (!whole(min, max) ? 'Minimum and maximum must be whole numbers.'
      : min > max ? 'Minimum cannot exceed maximum.' : null),
    title: ({ min, max }) => `Discrete Uniform Distribution (${min} to ${max})`,
    support: ({ min, max }) => range(min, max),
    pmf: ({ min, max }, x) => (Number.isInteger(x) && x >= min && x <= max ? 1 / (max - min + 1) : 0),
    cdf: ({ min, max }, x) => (x < min ? 0 : x >= max ? 1 : (Math.floor(x) - min + 1) / (max - min + 1)),
    moments: ({ min, max }) => ({ mean: (min + max) / 2, variance: ((max - min + 1) ** 2 - 1) / 12 }),
    sample: ({ min, max }) => () => rdunif(min, max),
  },
  custom: {
    label: 'Custom',
    // Values and weights come from a table; weights need not sum to 1
    customInput: customDiscreteInput,
    check: ({ values, weights }) => {
      if (!values.length) return 'Choose at least one value.';
      if (values.some(Number.isNaN)) return 'every value must be filled in.';
      if (weights.some(Number.isNaN)) return 'every weight must be filled in.';
      if (weights.some((w) => w < 0)) return 'weights cannot be negative.';
      if (!(weights.reduce((a, b) => a + b, 0) > 0)) return 'weights must have a positive sum.';
      return null;
    },
    title: () => 'Custom Distribution',
    support: (p) => custom(p).xs,
    pmf: (p, x) => { const c = custom(p); const i = c.xs.indexOf(x); return i < 0 ? 0 : c.probs[i]; },
    cdf: (p, x) => custom(p).probs.reduce((a, q, i) => a + (custom(p).xs[i] <= x ? q : 0), 0),
    below: (p, x) => custom(p).probs.reduce((a, q, i) => a + (custom(p).xs[i] < x ? q : 0), 0),
    moments: (p) => {
      const { xs, probs } = custom(p);
      const mean = xs.reduce((a, x, i) => a + x * probs[i], 0);
      return { mean, variance: xs.reduce((a, x, i) => a + (x - mean) ** 2 * probs[i], 0) };
    },
    sample: (p) => {
      const { xs, probs } = custom(p);
      const cum = [];
      probs.reduce((acc, q, i) => (cum[i] = acc + q), 0);
      return () => {
        const u = Math.random();
        const i = cum.findIndex((c) => u < c);
        return xs[i < 0 ? xs.length - 1 : i];
      };
    },
  },
};

// Custom distribution: merge repeated values, sort, and normalize the weights
function custom({ values, weights }) {
  const total = weights.reduce((a, b) => a + b, 0);
  const merged = new Map();
  values.forEach((v, i) => merged.set(v, (merged.get(v) || 0) + weights[i] / total));
  const xs = [...merged.keys()].sort((a, b) => a - b);
  return { xs, probs: xs.map((x) => merged.get(x)) };
}

// Formulas for the Distribution Essentials box (LaTeX; $…$ in notes is typeset)
const ESSENTIALS = {
  binomial: {
    density: { tex: String.raw`P(X=k)=\binom{n}{k}\theta^{k}(1-\theta)^{n-k},\quad k=0,1,\dots,n` },
    cdf: { tex: String.raw`P(X\le k)=\sum_{j=0}^{k}\binom{n}{j}\theta^{j}(1-\theta)^{n-j}`, note: 'No simpler closed form: add up the PMF.' },
    mean: { tex: String.raw`\mu=n\theta` },
    median: { tex: String.raw`\lfloor n\theta\rfloor\ \text{or}\ \lceil n\theta\rceil`, note: 'The median is always one of these two whole numbers.' },
    sd: { tex: String.raw`\sigma=\sqrt{n\theta(1-\theta)}` },
  },
  // The formulas depend on whether X starts at 1 (trials) or 0 (failures)
  geometric: ({ start }) => (start === 0 ? {
    density: { tex: String.raw`P(X=k)=\theta(1-\theta)^{k},\quad k=0,1,2,\dots`, note: '$X$ counts the failures before the first success.' },
    cdf: { tex: String.raw`P(X\le k)=1-(1-\theta)^{k+1}`, note: 'The only way to have $X > k$ is to fail $k+1$ times in a row.' },
    mean: { tex: String.raw`\mu=\frac{1-\theta}{\theta}` },
    median: { tex: String.raw`\left\lceil \frac{\ln 2}{-\ln(1-\theta)}\right\rceil-1` },
    sd: { tex: String.raw`\sigma=\frac{\sqrt{1-\theta}}{\theta}` },
  } : {
    density: { tex: String.raw`P(X=k)=\theta(1-\theta)^{k-1},\quad k=1,2,3,\dots`, note: '$X$ counts the trials up to and including the first success.' },
    cdf: { tex: String.raw`P(X\le k)=1-(1-\theta)^{k}`, note: 'The only way to have $X > k$ is to fail the first $k$ trials.' },
    mean: { tex: String.raw`\mu=\frac{1}{\theta}` },
    median: { tex: String.raw`\left\lceil \frac{\ln 2}{-\ln(1-\theta)}\right\rceil` },
    sd: { tex: String.raw`\sigma=\frac{\sqrt{1-\theta}}{\theta}` },
  }),
  hypergeometric: {
    density: { tex: String.raw`P(X=k)=\dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}` },
    cdf: { tex: null, note: 'No simple closed form: add up the PMF.' },
    mean: { tex: String.raw`\mu=n\,\frac{K}{N}` },
    median: { tex: null, note: 'No simple formula; it is close to the mean.' },
    sd: { tex: String.raw`\sigma=\sqrt{n\,\frac{K}{N}\cdot\frac{N-K}{N}\cdot\frac{N-n}{N-1}}` },
  },
  poisson: {
    density: { tex: String.raw`P(X=k)=\frac{e^{-\mu}\mu^{k}}{k!},\quad k=0,1,2,\dots` },
    cdf: { tex: String.raw`P(X\le k)=e^{-\mu}\sum_{j=0}^{k}\frac{\mu^{j}}{j!}` },
    mean: { tex: String.raw`\mu` },
    median: { tex: String.raw`\approx\left\lfloor \mu+\tfrac{1}{3}-\tfrac{1}{50\mu}\right\rfloor`, note: 'A very accurate approximation (there is no exact closed form). The value shown is the exact median.' },
    sd: { tex: String.raw`\sigma=\sqrt{\mu}` },
  },
  uniform: {
    density: { tex: String.raw`P(X=k)=\frac{1}{b-a+1},\quad k=a,\dots,b`, note: 'Here $a$ is the minimum and $b$ the maximum.' },
    cdf: { tex: String.raw`P(X\le k)=\frac{k-a+1}{b-a+1},\quad a\le k\le b` },
    mean: { tex: String.raw`\mu=\frac{a+b}{2}` },
    median: { tex: String.raw`\frac{a+b}{2}`, note: 'When $a+b$ is odd, both middle values are medians; the value shown is the smaller one.' },
    sd: { tex: String.raw`\sigma=\sqrt{\frac{(b-a+1)^2-1}{12}}` },
  },
  custom: {
    density: { tex: String.raw`P(X=x_i)=\frac{w_i}{\sum_j w_j}`, note: 'Each value $x_i$ gets its weight $w_i$ divided by the total weight.' },
    cdf: { tex: String.raw`P(X\le x)=\sum_{x_i\le x}P(X=x_i)` },
    mean: { tex: String.raw`\mu=\sum_i x_i\,P(X=x_i)` },
    median: { tex: String.raw`\min\{x : P(X\le x)\ge \tfrac12\}`, note: 'The smallest value whose cumulative probability reaches one half.' },
    sd: { tex: String.raw`\sigma=\sqrt{\sum_i (x_i-\mu)^2\,P(X=x_i)}` },
  },
};
Object.entries(ESSENTIALS).forEach(([k, e]) => { FAMILIES[k].essentials = e; });

export function mountDiscrete(root) {
  mountCalculator(root, {
    kind: 'discrete', families: FAMILIES, selected: 'binomial',
    calcDefaults: { left: 5, right: 5, lower: 2, upper: 8 },
  });
}
