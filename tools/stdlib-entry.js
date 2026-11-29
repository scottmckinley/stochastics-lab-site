// Entry point for the vendored stdlib bundle (js/vendor/stdlib.js).
// Add an export here and run `node build-vendor.mjs` to make another
// stdlib function available to the site.
export { default as rnorm } from '@stdlib/random-base-normal';
export { default as rbinom } from '@stdlib/random-base-binomial';
export { default as rhyper } from '@stdlib/random-base-hypergeometric';
export { default as rpois } from '@stdlib/random-base-poisson';
export { default as rbeta } from '@stdlib/random-base-beta';
export { default as rexp } from '@stdlib/random-base-exponential';
export { default as rgamma } from '@stdlib/random-base-gamma';
export { default as rt } from '@stdlib/random-base-t';
export { default as runif } from '@stdlib/random-base-uniform';
export { default as rdunif } from '@stdlib/random-base-discrete-uniform';
export { default as pnorm } from '@stdlib/stats-base-dists-normal-cdf';
export { default as pt } from '@stdlib/stats-base-dists-t-cdf';
// Calculator functions (PMF/PDF, CDF, quantile)
export { default as dbinom } from '@stdlib/stats-base-dists-binomial-pmf';
export { default as pbinom } from '@stdlib/stats-base-dists-binomial-cdf';
export { default as dhyper } from '@stdlib/stats-base-dists-hypergeometric-pmf';
export { default as phyper } from '@stdlib/stats-base-dists-hypergeometric-cdf';
export { default as dpois } from '@stdlib/stats-base-dists-poisson-pmf';
export { default as ppois } from '@stdlib/stats-base-dists-poisson-cdf';
export { default as dnorm } from '@stdlib/stats-base-dists-normal-pdf';
export { default as qnorm } from '@stdlib/stats-base-dists-normal-quantile';
export { default as dbeta } from '@stdlib/stats-base-dists-beta-pdf';
export { default as pbeta } from '@stdlib/stats-base-dists-beta-cdf';
export { default as qbeta } from '@stdlib/stats-base-dists-beta-quantile';
export { default as dexp } from '@stdlib/stats-base-dists-exponential-pdf';
export { default as pexp } from '@stdlib/stats-base-dists-exponential-cdf';
export { default as qexp } from '@stdlib/stats-base-dists-exponential-quantile';
export { default as dgamma } from '@stdlib/stats-base-dists-gamma-pdf';
export { default as pgamma } from '@stdlib/stats-base-dists-gamma-cdf';
export { default as qgamma } from '@stdlib/stats-base-dists-gamma-quantile';
export { default as dt } from '@stdlib/stats-base-dists-t-pdf';
export { default as qt } from '@stdlib/stats-base-dists-t-quantile';
export { default as dunif } from '@stdlib/stats-base-dists-uniform-pdf';
export { default as punif } from '@stdlib/stats-base-dists-uniform-cdf';
export { default as qunif } from '@stdlib/stats-base-dists-uniform-quantile';
