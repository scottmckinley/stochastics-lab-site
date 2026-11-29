// Rebuilds the third-party JavaScript the site loads from js/vendor/.
//   cd tools && npm install && node build-vendor.mjs
import { build } from 'esbuild';
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('../js/vendor', { recursive: true });

await build({
  entryPoints: ['stdlib-entry.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  outfile: '../js/vendor/stdlib.js',
  legalComments: 'eof',
});

copyFileSync(
  'node_modules/plotly.js-cartesian-dist-min/plotly-cartesian.min.js',
  '../js/vendor/plotly-cartesian.min.js'
);
console.log('vendor bundle rebuilt');
