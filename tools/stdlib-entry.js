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
