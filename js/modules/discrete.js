// Discrete distribution calculator (port of server_discrete.R / ui_discrete.R).

import { mountCalculator } from '../lib/calculator.js';
import { dbinom, pbinom, dhyper, phyper, dpois, ppois } from '../vendor/stdlib.js';

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const whole = (...v) => v.every(Number.isInteger);

const FAMILIES = {
  binomial: {
    label: 'Binomial',
    params: [
      { key: 'n', label: 'Number of trials (n):', value: 10, min: 1, step: 1 },
      { key: 'p', label: 'Probability of success (p):', value: 0.25, min: 0, max: 1, step: 0.01 },
    ],
    check: ({ n, p }) => (!whole(n) || n < 1 ? 'n must be a positive whole number.' : p < 0 || p > 1 ? 'p must be between 0 and 1.' : null),
    title: ({ n, p }) => `Binomial Distribution (n = ${n}, p = ${p})`,
    support: ({ n }) => range(0, n),
    pmf: ({ n, p }, x) => dbinom(x, n, p),
    cdf: ({ n, p }, x) => pbinom(x, n, p),
    moments: ({ n, p }) => ({ mean: n * p, variance: n * p * (1 - p) }),
  },
  hypergeometric: {
    label: 'Hypergeometric',
    params: [
      { key: 'N', label: 'Total population size (N):', value: 50, min: 1, step: 1 },
      { key: 'K', label: 'Target group size (K):', value: 20, min: 0, step: 1 },
      { key: 'n', label: 'Number of selections (n):', value: 10, min: 1, step: 1 },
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
  },
  poisson: {
    label: 'Poisson',
    params: [{ key: 'mu', label: 'Mean parameter (μ):', value: 5, min: 0.1, step: 0.1 }],
    check: ({ mu }) => (mu <= 0 ? 'μ must be positive.' : null),
    title: ({ mu }) => `Poisson Distribution (μ = ${mu})`,
    // Mean ± 4 SD, but at least 0–15
    support: ({ mu }) => range(0, Math.max(15, Math.ceil(mu + 4 * Math.sqrt(mu)))),
    pmf: ({ mu }, x) => dpois(x, mu),
    cdf: ({ mu }, x) => ppois(x, mu),
    moments: ({ mu }) => ({ mean: mu, variance: mu }),
  },
  uniform: {
    label: 'Uniform (on selected integers)',
    params: [
      { key: 'min', label: 'Minimum:', value: 1, min: 0, step: 1 },
      { key: 'max', label: 'Maximum:', value: 10, min: 1, step: 1 },
    ],
    check: ({ min, max }) => (!whole(min, max) ? 'Minimum and maximum must be whole numbers.'
      : min > max ? 'Minimum cannot exceed maximum.' : null),
    title: ({ min, max }) => `Discrete Uniform Distribution (${min} to ${max})`,
    support: ({ min, max }) => range(min, max),
    pmf: ({ min, max }, x) => (Number.isInteger(x) && x >= min && x <= max ? 1 / (max - min + 1) : 0),
    cdf: ({ min, max }, x) => (x < min ? 0 : x >= max ? 1 : (Math.floor(x) - min + 1) / (max - min + 1)),
    moments: ({ min, max }) => ({ mean: (min + max) / 2, variance: ((max - min + 1) ** 2 - 1) / 12 }),
  },
};

export function mountDiscrete(root) {
  mountCalculator(root, {
    kind: 'discrete', families: FAMILIES, selected: 'binomial',
    calcDefaults: { left: 5, right: 5, lower: 2, upper: 8 },
  });
}
