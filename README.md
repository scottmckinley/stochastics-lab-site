# The Stochastics Laboratory

Interactive probability and statistics tools for the classroom, built with
[Quarto](https://quarto.org) and JavaScript. All sampling runs in the
student's browser, so the site is a set of static files served by Cloudflare.

## Day-to-day editing (in RStudio)

- **Preview:** open the project in RStudio and run `quarto preview` in the
  Terminal (or click **Render** on any page). The site opens in a browser and
  refreshes as you save.
- **Write notes on a tool:** open its page, e.g. `experiments/clt.qmd`, and
  write under the `## Notes` heading. Ordinary Markdown and `$math$` work.
  Callout boxes:

  ```markdown
  ::: {.callout-tip}
  ## Try this
  Your text...
  :::
  ```

  Other styles: `callout-note`, `callout-warning`, `callout-important`.
- **Publish:** commit and push to `main`. GitHub Actions renders the site and
  deploys it to Cloudflare, usually within about two minutes.

## Where things live

| Path | What it is |
|---|---|
| `_quarto.yml` | Site settings and the navigation menus |
| `index.qmd` | Home page |
| `calculator/`, `experiments/`, `analysis/` | One page per tool (URL = folder/file name) |
| `styles/lab.scss` | Look and feel (matches the original Shiny app) |
| `js/modules/` | Code for each interactive tool |
| `js/lib/` | Shared code: controls, distributions, statistics, plotting |
| `js/vendor/` | Bundled third-party libraries (stdlib-js, Plotly). Rebuilt with `tools/` |
| `wrangler.jsonc` | Cloudflare deployment settings |

You never need to edit anything under `js/` to change a page's text.

## Adding a new tool page

1. Create the page, e.g. `experiments/new-tool.qmd`.
2. Add it to the matching menu in `_quarto.yml`.
3. The interactive part is a small block that loads a module from
   `js/modules/`; see `experiments/clt.qmd` for the pattern.

## Rebuilding the vendored libraries

Only needed to add another stdlib function or update Plotly:

```sh
cd tools
npm install
node build-vendor.mjs
```
