// Small helpers that build Shiny-style controls (wellPanel, numericInput,
// selectInput, radioButtons, actionButton) as plain DOM elements.

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'style') node.style.cssText = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c === undefined || c === null || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

// Gray panel with optional heading and description (Shiny's wellPanel)
export function well(title, description, ...children) {
  return el('div', { class: 'well' },
    title ? el('h4', { html: title }) : null,
    description ? el('p', { html: description }) : null,
    ...children);
}

let uid = 0;
const nextId = (base) => `${base}-${++uid}`;

// Numeric input. Returns { node, input, get(), set(v) }.
export function numericInput(label, value, { min, max, step } = {}) {
  const id = nextId('num');
  const input = el('input', {
    type: 'number', id, class: 'form-control', value,
    min, max, step: step ?? 'any',
  });
  const node = el('div', { class: 'lab-input' }, el('label', { for: id, html: label }), input);
  return {
    node, input,
    get: () => (input.value.trim() === '' ? NaN : Number(input.value)),
    set: (v) => { input.value = v; },
  };
}

// Select input. `choices` is either [{label, value}] or
// [{group, options: [{label, value}]}] for grouped menus.
export function selectInput(label, choices, selected) {
  const id = nextId('sel');
  const select = el('select', { id, class: 'form-select' });
  const addOption = (parent, o) =>
    parent.append(el('option', { value: o.value, selected: o.value === selected }, o.label));
  for (const c of choices) {
    if (c.group) {
      const g = el('optgroup', { label: c.group });
      c.options.forEach((o) => addOption(g, o));
      select.append(g);
    } else addOption(select, c);
  }
  const node = el('div', { class: 'lab-input' }, el('label', { for: id, html: label }), select);
  return { node, input: select, get: () => select.value, set: (v) => { select.value = v; } };
}

// Radio buttons. Returns { node, get(), set(v), onChange(fn) }. set() doesn't fire onChange.
export function radioButtons(label, choices, selected, { inline = false } = {}) {
  const name = nextId('radio');
  const inputs = [];
  const node = el('div', { class: inline ? 'radio-inline' : 'lab-input lab-radio' }, label ? el('label', {}, label) : null,
    ...choices.map((c) => {
      const id = nextId('opt');
      const input = el('input', { type: 'radio', name, id, value: c.value, checked: c.value === selected });
      inputs.push(input);
      return el(inline ? 'span' : 'div', {}, input, el('label', { for: id, html: c.label }));
    }));
  return {
    node,
    get: () => (inputs.find((i) => i.checked) || {}).value,
    onChange: (fn) => inputs.forEach((i) => i.addEventListener('change', fn)),
    set: (v) => inputs.forEach((i) => { i.checked = i.value === v; }),
  };
}

export function actionButton(label, onClick) {
  return el('button', { type: 'button', class: 'btn btn-primary btn-run', onclick: onClick }, label);
}

// Simple HTML table from rows of [label, value]
export function statTable(rows, headers = ['Statistic', 'Value']) {
  return el('table', { class: 'lab-table' },
    el('thead', {}, el('tr', {}, ...headers.map((h) => el('th', {}, h)))),
    el('tbody', {}, ...rows.map((r) => el('tr', {}, ...r.map((v) => el('td', {}, v))))));
}

export function placeholder(text) {
  return el('div', { class: 'lab-placeholder' }, text);
}

export function errorMessage(text) {
  return el('div', { class: 'lab-error' }, text);
}

// Total random draws above which a run asks for confirmation first.
// Roughly: 1 million draws takes well under a second on a laptop, but very
// large runs can freeze the page for a long time on phones and older computers.
export const LARGE_RUN_DRAWS = 1_000_000;

// Shows an inline "this is a big run" notice in `target` and resolves to
// true (Run anyway) or false (Cancel). Resolves true at once for small runs.
export function confirmLargeRun(target, draws, detail = '', threshold = LARGE_RUN_DRAWS) {
  if (draws <= threshold) return Promise.resolve(true);
  return new Promise((resolve) => {
    const done = (ok) => { box.remove(); resolve(ok); };
    const box = el('div', { class: 'lab-confirm' },
      el('p', { html: `This run draws <b>${draws.toLocaleString('en-US')}</b> random numbers${detail ? ` (${detail})` : ''}. ` +
        'That can take a long time, or freeze the page, on a phone or an older computer.' }),
      el('div', { class: 'lab-confirm-buttons' },
        el('button', { type: 'button', class: 'btn btn-warning btn-sm', onclick: () => done(true) }, 'Run anyway'),
        el('button', { type: 'button', class: 'btn btn-outline-secondary btn-sm', onclick: () => done(false) }, 'Cancel')));
    target.replaceChildren(box);
  });
}

// Checkbox. Returns { node, get(), onChange(fn) }.
export function checkboxInput(label, checked = false) {
  const id = nextId('chk');
  const input = el('input', { type: 'checkbox', id, class: 'form-check-input', checked });
  const node = el('div', { class: 'form-check lab-check' }, input, el('label', { for: id, class: 'form-check-label' }, label));
  return { node, get: () => input.checked, onChange: (fn) => input.addEventListener('change', fn) };
}

// Typeset a LaTeX string with KaTeX (loaded by Quarto on every page).
// Falls back to the raw LaTeX if KaTeX is unavailable.
export function tex(latex, { display = false } = {}) {
  const span = el('span', { class: 'lab-tex' });
  if (window.katex) {
    span.innerHTML = window.katex.renderToString(latex, { displayMode: display, throwOnError: false });
  } else {
    span.textContent = latex;
  }
  return span;
}
