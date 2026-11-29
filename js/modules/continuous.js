// Continuous distribution calculator (port of server_continuous.R / ui_continuous.R).

import { mountCalculator } from '../lib/calculator.js';
import {
  dnorm, pnorm, qnorm, dbeta, pbeta, qbeta, dexp, pexp, qexp, dgamma, pgamma, qgamma,
  dt, pt, qt, dunif, punif, qunif, rnorm, rbeta, rexp, rgamma, rt, runif,
} from '../vendor/stdlib.js';

// Triangular distribution on [a, b] with mode c
const tri = {
  pdf: (a, c, b, x) => (x < a || x > b ? 0
    : x < c ? (2 * (x - a)) / ((b - a) * (c - a))
    : x > c ? (2 * (b - x)) / ((b - a) * (b - c))
    : 2 / (b - a)),
  cdf: (a, c, b, x) => (x <= a ? 0
    : x <= c ? (x - a) ** 2 / ((b - a) * (c - a))
    : x < b ? 1 - (b - x) ** 2 / ((b - a) * (b - c))
    : 1),
  quantile: (a, c, b, q) => (q <= (c - a) / (b - a)
    ? a + Math.sqrt(q * (b - a) * (c - a))
    : b - Math.sqrt((1 - q) * (b - a) * (b - c))),
};

const FAMILIES = {
  normal: {
    label: 'Normal',
    params: [
      { key: 'mean', label: 'Mean (μ):', value: 0, step: 0.1, slider: [-10, 10] },
      { key: 'sd', label: 'Standard Deviation (σ):', value: 1, min: 0.01, step: 0.1, slider: [0.1, 10] },
    ],
    check: ({ sd }) => (sd <= 0 ? 'σ must be positive.' : null),
    title: ({ mean, sd }) => `Normal Distribution (μ = ${mean}, σ = ${sd})`,
    range: ({ mean, sd }) => [mean - 4 * sd, mean + 4 * sd],
    pdf: ({ mean, sd }, x) => dnorm(x, mean, sd),
    cdf: ({ mean, sd }, x) => pnorm(x, mean, sd),
    quantile: ({ mean, sd }, q) => qnorm(q, mean, sd),
    moments: ({ mean, sd }) => ({ mean, variance: sd * sd }),
    sample: ({ mean, sd }) => () => rnorm(mean, sd),
  },
  beta: {
    label: 'Beta',
    params: [
      { key: 'a', label: 'a:', value: 2, min: 0.01, step: 0.1, slider: [0.1, 20] },
      { key: 'b', label: 'b:', value: 5, min: 0.01, step: 0.1, slider: [0.1, 20] },
    ],
    check: ({ a, b }) => (a <= 0 || b <= 0 ? 'a and b must be positive.' : null),
    title: ({ a, b }) => `Beta Distribution (a = ${a}, b = ${b})`,
    range: () => [0, 1],
    pdf: ({ a, b }, x) => dbeta(x, a, b),
    cdf: ({ a, b }, x) => pbeta(x, a, b),
    quantile: ({ a, b }, q) => qbeta(q, a, b),
    moments: ({ a, b }) => ({ mean: a / (a + b), variance: (a * b) / ((a + b) ** 2 * (a + b + 1)) }),
    sample: ({ a, b }) => () => rbeta(a, b),
  },
  exponential: {
    label: 'Exponential',
    params: [{ key: 'lambda', label: 'Rate (λ):', value: 1, min: 0.01, step: 0.1, slider: [0.1, 10] }],
    check: ({ lambda }) => (lambda <= 0 ? 'λ must be positive.' : null),
    title: ({ lambda }) => `Exponential Distribution (λ = ${lambda})`,
    range: ({ lambda }) => [0, qexp(0.999, lambda)],
    pdf: ({ lambda }, x) => dexp(x, lambda),
    cdf: ({ lambda }, x) => pexp(x, lambda),
    quantile: ({ lambda }, q) => qexp(q, lambda),
    moments: ({ lambda }) => ({ mean: 1 / lambda, variance: 1 / lambda ** 2 }),
    sample: ({ lambda }) => () => rexp(lambda),
  },
  gamma: {
    label: 'Gamma',
    params: [
      { key: 'alpha', label: 'Shape (α):', value: 2, min: 0.01, step: 0.1, slider: [0.1, 20] },
      { key: 'lambda', label: 'Rate (λ):', value: 1, min: 0.01, step: 0.1, slider: [0.1, 10] },
    ],
    check: ({ alpha, lambda }) => (alpha <= 0 || lambda <= 0 ? 'α and λ must be positive.' : null),
    title: ({ alpha, lambda }) => `Gamma Distribution (α = ${alpha}, λ = ${lambda})`,
    range: ({ alpha, lambda }) => [0, qgamma(0.999, alpha, lambda)],
    pdf: ({ alpha, lambda }, x) => dgamma(x, alpha, lambda),
    cdf: ({ alpha, lambda }, x) => pgamma(x, alpha, lambda),
    quantile: ({ alpha, lambda }, q) => qgamma(q, alpha, lambda),
    moments: ({ alpha, lambda }) => ({ mean: alpha / lambda, variance: alpha / lambda ** 2 }),
    sample: ({ alpha, lambda }) => () => rgamma(alpha, lambda),
  },
  t: {
    label: 't-Distribution',
    params: [{ key: 'df', label: 'Degrees of Freedom:', value: 5, min: 1, step: 1, slider: [1, 50] }],
    check: ({ df }) => (df <= 0 ? 'Degrees of freedom must be positive.' : null),
    title: ({ df }) => `t-Distribution (df = ${df})`,
    // ±4 SD when the variance exists; otherwise the central 95%
    range: ({ df }) => { const h = df > 2 ? 4 * Math.sqrt(df / (df - 2)) : qt(0.975, df); return [-h, h]; },
    pdf: ({ df }, x) => dt(x, df),
    cdf: ({ df }, x) => pt(x, df),
    quantile: ({ df }, q) => qt(q, df),
    moments: ({ df }) => ({ mean: df > 1 ? 0 : NaN, variance: df > 2 ? df / (df - 2) : NaN }),
    sample: ({ df }) => () => rt(df),
  },
  uniform: {
    label: 'Uniform',
    params: [
      { key: 'min', label: 'Minimum:', value: 0, step: 0.1, slider: [-10, (p) => p.max] },
      { key: 'max', label: 'Maximum:', value: 1, step: 0.1, slider: [(p) => p.min, 10] },
    ],
    check: ({ min, max }) => (min >= max ? 'Minimum must be less than maximum.' : null),
    title: ({ min, max }) => `Uniform Distribution (${min} to ${max})`,
    range: ({ min, max }) => { const pad = (max - min) * 0.1; return [min - pad, max + pad]; },
    pdf: ({ min, max }, x) => dunif(x, min, max),
    cdf: ({ min, max }, x) => punif(x, min, max),
    quantile: ({ min, max }, q) => qunif(q, min, max),
    moments: ({ min, max }) => ({ mean: (min + max) / 2, variance: (max - min) ** 2 / 12 }),
    sample: ({ min, max }) => () => runif(min, max),
  },
  triangular: {
    label: 'Triangular',
    params: [
      { key: 'min', label: 'Minimum:', value: 0, step: 0.1, slider: [-10, (p) => p.mode] },
      { key: 'mode', label: 'Mode:', value: 0.5, step: 0.01, slider: [(p) => p.min, (p) => p.max] },
      { key: 'max', label: 'Maximum:', value: 1, step: 0.1, slider: [(p) => p.mode, 10] },
    ],
    check: ({ min, mode, max }) => (min >= max ? 'Minimum must be less than maximum.'
      : mode < min || mode > max ? 'Mode must lie between minimum and maximum.' : null),
    title: ({ min, mode, max }) => `Triangular Distribution (min = ${min}, mode = ${mode}, max = ${max})`,
    range: ({ min, max }) => { const pad = (max - min) * 0.1; return [min - pad, max + pad]; },
    pdf: ({ min, mode, max }, x) => tri.pdf(min, mode, max, x),
    cdf: ({ min, mode, max }, x) => tri.cdf(min, mode, max, x),
    quantile: ({ min, mode, max }, q) => tri.quantile(min, mode, max, q),
    moments: ({ min: a, mode: c, max: b }) => ({ mean: (a + b + c) / 3, variance: (a * a + b * b + c * c - a * b - a * c - b * c) / 18 }),
    sample: ({ min, mode, max }) => () => tri.quantile(min, mode, max, Math.random()),
  },
};

// Formulas for the Distribution Essentials box (LaTeX; $…$ in notes is typeset)
const ESSENTIALS = {
  normal: {
    density: { tex: String.raw`f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}` },
    cdf: { tex: String.raw`F(x)=\Phi\!\left(\frac{x-\mu}{\sigma}\right)`, note: '$\\Phi$ is the standard normal CDF. It has no closed form, which is why we use tables or software.' },
    mean: { tex: String.raw`\mu` },
    median: { tex: String.raw`\mu` },
    sd: { tex: String.raw`\sigma` },
  },
  beta: {
    density: { tex: String.raw`f(x)=\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)},\quad 0\le x\le 1`, note: '$B(a,b)=\\Gamma(a)\\Gamma(b)/\\Gamma(a+b)$ makes the total area 1.' },
    cdf: { tex: null, note: 'No simple closed form (it is the regularized incomplete beta function).' },
    mean: { tex: String.raw`\mu=\frac{a}{a+b}` },
    median: { tex: String.raw`\approx\frac{a-\frac13}{a+b-\frac23}`, note: 'An approximation, good when $a, b \\ge 1$ (there is no closed form). The value shown is the exact median.' },
    sd: { tex: String.raw`\sigma=\sqrt{\frac{ab}{(a+b)^2(a+b+1)}}` },
  },
  exponential: {
    density: { tex: String.raw`f(x)=\lambda e^{-\lambda x},\quad x\ge 0` },
    cdf: { tex: String.raw`F(x)=1-e^{-\lambda x}` },
    mean: { tex: String.raw`\mu=\frac{1}{\lambda}` },
    median: { tex: String.raw`\frac{\ln 2}{\lambda}` },
    sd: { tex: String.raw`\sigma=\frac{1}{\lambda}` },
  },
  gamma: {
    density: { tex: String.raw`f(x)=\frac{\lambda^{\alpha}x^{\alpha-1}e^{-\lambda x}}{\Gamma(\alpha)},\quad x\ge 0` },
    cdf: { tex: null, note: 'No simple closed form in general. For whole-number $\\alpha$, $F(x)=1-\\sum_{j=0}^{\\alpha-1}e^{-\\lambda x}\\frac{(\\lambda x)^j}{j!}$: the chance of at least $\\alpha$ Poisson arrivals (rate $\\lambda$) by time $x$.' },
    mean: { tex: String.raw`\mu=\frac{\alpha}{\lambda}` },
    median: { tex: String.raw`\approx\frac{\alpha-\frac13}{\lambda}`, note: 'An approximation for $\\alpha \\ge 1$ (there is no closed form). The value shown is the exact median.' },
    sd: { tex: String.raw`\sigma=\frac{\sqrt{\alpha}}{\lambda}` },
  },
  t: {
    density: { tex: String.raw`f(x)=\frac{\Gamma\!\left(\frac{\nu+1}{2}\right)}{\sqrt{\nu\pi}\,\Gamma\!\left(\frac{\nu}{2}\right)}\left(1+\frac{x^2}{\nu}\right)^{-\frac{\nu+1}{2}}`, note: '$\\nu$ is the degrees of freedom.' },
    cdf: { tex: null, note: 'No simple closed form.' },
    mean: { tex: String.raw`\mu=0`, note: 'Exists only when $\\nu > 1$.' },
    median: { tex: String.raw`0` },
    sd: { tex: String.raw`\sigma=\sqrt{\frac{\nu}{\nu-2}}`, note: 'Exists only when $\\nu > 2$.' },
  },
  uniform: {
    density: { tex: String.raw`f(x)=\frac{1}{b-a},\quad a\le x\le b`, note: 'Here $a$ is the minimum and $b$ the maximum.' },
    cdf: { tex: String.raw`F(x)=\frac{x-a}{b-a},\quad a\le x\le b` },
    mean: { tex: String.raw`\mu=\frac{a+b}{2}` },
    median: { tex: String.raw`\frac{a+b}{2}` },
    sd: { tex: String.raw`\sigma=\frac{b-a}{\sqrt{12}}` },
  },
  triangular: {
    density: { tex: String.raw`f(x)=\begin{cases}\dfrac{2(x-a)}{(b-a)(c-a)} & a\le x\le c\\[6pt] \dfrac{2(b-x)}{(b-a)(b-c)} & c< x\le b\end{cases}`, note: 'Here $a$ is the minimum, $c$ the mode and $b$ the maximum.' },
    cdf: { tex: String.raw`F(x)=\begin{cases}\dfrac{(x-a)^2}{(b-a)(c-a)} & a\le x\le c\\[6pt] 1-\dfrac{(b-x)^2}{(b-a)(b-c)} & c< x\le b\end{cases}` },
    mean: { tex: String.raw`\mu=\frac{a+b+c}{3}` },
    median: { tex: String.raw`\begin{cases}a+\sqrt{\frac{(b-a)(c-a)}{2}} & c\ge\frac{a+b}{2}\\[4pt] b-\sqrt{\frac{(b-a)(b-c)}{2}} & c<\frac{a+b}{2}\end{cases}` },
    sd: { tex: String.raw`\sigma=\sqrt{\frac{a^2+b^2+c^2-ab-ac-bc}{18}}` },
  },
};
Object.entries(ESSENTIALS).forEach(([k, e]) => { FAMILIES[k].essentials = e; });

export function mountContinuous(root) {
  mountCalculator(root, {
    kind: 'continuous', families: FAMILIES, selected: 'normal',
    calcDefaults: { left: 0.5, right: 0.5, lower: 0, upper: 1 },
  });
}
