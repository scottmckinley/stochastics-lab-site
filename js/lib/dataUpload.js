// Shared data loading for the Analysis tools.
//
// Files are read in the student's browser; nothing is uploaded anywhere.
// dataSource() gives a file chooser (and, when examples exist, a menu of
// built-in datasets); columnPicker() gives a column menu that refills when
// new data loads; dataPreview() renders the first rows.

import { el, selectInput } from './ui.js';

// Built-in example datasets offered next to the file chooser. To add one, put
// the CSV in data/ and list it here. `default: true` loads it when an Analysis
// page opens; `columns` gives each tool's starting column(s).
export const EXAMPLES = [
  {
    file: 'd1-volleyball.csv',
    label: 'NCAA D1 volleyball teams (hitting %, serve score, win %)',
    default: true,
    columns: { oneSample: 'Win.Pct', correlation: { x: 'Hitting.Pct.', y: 'Win.Pct' } },
  },
  {
    file: 'mlb-team-batting.csv',
    label: 'MLB team batting (runs, BA, OBP, SLG, …)',
    columns: { oneSample: 'R', correlation: { x: 'OBP', y: 'R' } },
  },
];

const MAX_BYTES = 20 * 1024 * 1024;
const MISSING = new Set(['', 'na', 'n/a', 'nan', 'null', 'none', '.', '-']);

// ── CSV parsing ──────────────────────────────────────────────────────────────

// Guess the separator from the first line: comma, semicolon or tab
function detectDelimiter(text) {
  const firstLine = text.slice(0, text.search(/\r?\n|$/));
  const count = (ch) => firstLine.split(ch).length - 1;
  const best = [',', ';', '\t'].map((d) => [d, count(d)]).sort((a, b) => b[1] - a[1])[0];
  return best[1] > 0 ? best[0] : ',';
}

// RFC 4180-style parsing: quoted fields, doubled quotes, separators and line
// breaks inside quotes, CRLF or LF line endings
export function parseCSV(text) {
  text = text.replace(/^﻿/, ''); // byte-order mark from Excel
  const delim = detectDelimiter(text);
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === delim) { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  // Drop completely blank lines
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

// Turns parsed rows into { columns, rows, warnings }. A column is numeric when
// every non-missing entry is a number.
export function buildTable(rawRows, name) {
  if (rawRows.length < 2) throw new Error('The file needs a header row and at least one row of data.');
  const width = Math.max(...rawRows.map((r) => r.length));
  const seen = new Map();
  const headers = Array.from({ length: width }, (_, j) => {
    let h = (rawRows[0][j] ?? '').trim() || `Column ${j + 1}`;
    if (seen.has(h)) { seen.set(h, seen.get(h) + 1); h = `${h} (${seen.get(h)})`; } else seen.set(h, 1);
    return h;
  });
  const body = rawRows.slice(1).map((r) => Array.from({ length: width }, (_, j) => (r[j] ?? '').trim()));
  const warnings = [];
  const columns = headers.map((h, j) => {
    const raw = body.map((r) => r[j]);
    const isMissing = (v) => MISSING.has(v.toLowerCase());
    const present = raw.filter((v) => !isMissing(v));
    const bad = present.filter((v) => !Number.isFinite(Number(v)));
    const numeric = present.length > 0 && bad.length === 0;
    // Mostly numbers with a few stray entries: tell the student why it's text
    if (bad.length && present.length - bad.length >= 2 * bad.length) {
      warnings.push(`“${h}” was treated as text because ${bad.length === 1 ? 'one entry isn’t' : `${bad.length} entries aren’t`} a number (e.g. “${bad[0]}”).`);
    }
    return {
      name: h, numeric, raw,
      values: numeric ? raw.filter((v) => !isMissing(v)).map(Number) : null,
      missing: raw.filter(isMissing).length,
    };
  });
  return { name, columns, rows: body, nRows: body.length, warnings, defaults: {} };
}

// One entry per row of the file: the number, or NaN where the entry is missing
// or not a number. Keeps rows lined up when pairing two columns.
export const rowNumbers = (col) =>
  col.raw.map((v) => (MISSING.has(v.toLowerCase()) ? NaN : Number(v)));

// ── UI pieces ────────────────────────────────────────────────────────────────

// File chooser (+ example menu). Calls onLoad(data) whenever new data arrives.
export function dataSource({ onLoad }) {
  const id = `file-${Math.random().toString(36).slice(2)}`;
  const file = el('input', { type: 'file', id, class: 'form-control', accept: '.csv,.CSV,.txt,.tsv' });
  const status = el('div', { class: 'data-status' });
  let current = null;

  const show = (data) => {
    current = data;
    const nNum = data.columns.filter((c) => c.numeric).length;
    status.replaceChildren(
      el('div', { class: 'data-ok' }, `Loaded “${data.name}”: ${data.nRows.toLocaleString('en-US')} rows, ` +
        `${data.columns.length} column${data.columns.length === 1 ? '' : 's'} (${nNum} numeric).`),
      ...data.warnings.map((w) => el('div', { class: 'data-warn' }, w)));
    onLoad(data);
  };
  // A failed load clears the previous data so nothing stale stays on screen
  const fail = (msg) => { status.replaceChildren(el('div', { class: 'lab-error' }, msg)); current = null; onLoad(null); };
  const load = (text, name, example) => {
    try {
      const data = buildTable(parseCSV(text), name);
      if (example) data.defaults = example.columns || {};
      show(data);
    } catch (e) { fail(`Couldn’t read “${name}”: ${e.message}`); }
  };
  const loadExample = async (e) => {
    try {
      const res = await fetch(new URL(`../../data/${e.file}`, import.meta.url));
      if (!res.ok) throw new Error(res.statusText);
      load(await res.text(), e.label, e);
    } catch (err) { fail(`Couldn’t load the example: ${err.message}`); }
  };

  file.addEventListener('change', () => {
    const f = file.files[0];
    if (!f) return;
    if (f.size > MAX_BYTES) { fail('That file is larger than 20 MB. Please use a smaller file.'); return; }
    f.text().then((t) => load(t, f.name), () => fail('The file could not be read.'));
  });

  const parts = [el('div', { class: 'lab-input' }, el('label', { for: id }, 'Choose CSV File:'), file)];
  if (EXAMPLES.length) {
    const start = EXAMPLES.find((e) => e.default);
    const ex = selectInput('Or use an example dataset:',
      [{ value: '', label: '—' }, ...EXAMPLES.map((e) => ({ value: e.file, label: e.label }))], start ? start.file : '');
    ex.input.addEventListener('change', () => {
      const e = EXAMPLES.find((x) => x.file === ex.get());
      if (e) { file.value = ''; loadExample(e); }
    });
    // Choosing a file of your own clears the example menu
    file.addEventListener('change', () => { ex.set(''); });
    parts.push(ex.node);
    if (start) setTimeout(() => loadExample(start), 0);
  }
  parts.push(status);
  return { node: el('div', {}, ...parts), get: () => current };
}

// Column menu. filter(column) chooses which columns appear (e.g. numeric only).
// update(data, preferred) selects `preferred` when that column exists.
export function columnPicker(label, { filter = (c) => c.numeric, empty = 'No numeric columns found' } = {}) {
  const sel = selectInput(label, [{ value: '', label: '(load a file first)' }], '');
  const update = (data, preferred) => {
    const cols = data ? data.columns.filter(filter) : [];
    sel.input.replaceChildren(...(cols.length
      ? cols.map((c) => el('option', { value: c.name }, c.name))
      : [el('option', { value: '' }, data ? empty : '(load a file first)')]));
    sel.input.value = cols.some((c) => c.name === preferred) ? preferred : cols.length ? cols[0].name : '';
  };
  return { node: sel.node, input: sel.input, get: () => sel.get(), update };
}

// Table of the first rows of the data, all columns
export function dataPreview(data, n = 10) {
  return el('table', { class: 'lab-table preview-table' },
    el('thead', {}, el('tr', {}, ...data.columns.map((c) => el('th', {}, c.name)))),
    el('tbody', {}, ...data.rows.slice(0, n).map((r) => el('tr', {}, ...r.map((v) => el('td', {}, v === '' ? 'NA' : v))))));
}
