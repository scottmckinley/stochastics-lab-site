// Shared data loading for the Analysis tools.
//
// Files are read in the student's browser; nothing is uploaded anywhere.
// dataSource() gives a file chooser (and, when examples exist, a menu of
// built-in datasets); columnPicker() gives a column menu that refills when
// new data loads; dataPreview() renders the first rows.

import { el, selectInput, radioButtons } from './ui.js';

// Built-in example datasets offered next to the file chooser. To add one, put
// the CSV in data/ and list it here. `defaultFor` names the tools that load it
// when their page opens; `columns` gives each tool's starting column(s).
// For oneSample: { column, h0 } (h0 = starting null-hypothesis mean).
// Tools: oneSample, correlation, twoSample, relabel (same shape as twoSample). For twoSample, `mode` is 'columns'
// (compare `one` and `two`) or 'groups' (split `value` by `group`: g1 vs g2).
export const EXAMPLES = [
  {
    file: 'd1-volleyball.csv',
    label: 'NCAA D1 volleyball teams (hitting %, serve score, win %)',
    defaultFor: ['oneSample', 'correlation'],
    columns: { oneSample: { column: 'Hitting.Pct.', h0: 0.2 }, correlation: { x: 'Hitting.Pct.', y: 'Win.Pct' } },
  },
  {
    file: 'd2-volleyball.csv',
    label: 'NCAA D2 volleyball teams',
    columns: { oneSample: { column: 'Hitting.Pct.', h0: 0.2 }, correlation: { x: 'Hitting.Pct.', y: 'Win.Pct' } },
  },
  {
    file: 'volleyball-d1-d2.csv',
    label: 'NCAA D1 and D2 volleyball teams (with a Division column)',
    defaultFor: ['twoSample'],
    columns: {
      oneSample: { column: 'Hitting.Pct.', h0: 0.2 },
      correlation: { x: 'Hitting.Pct.', y: 'Win.Pct' },
      twoSample: {
        mode: 'groups', value: 'Hitting.Pct.', group: 'Division', g1: 'D1', g2: 'D2',
        one: 'KP', two: 'EP',
      },
      relabel: { mode: 'groups', value: 'Hitting.Pct.', group: 'Division', g1: 'D1', g2: 'D2' },
    },
  },
  {
    file: 'mlb-team-batting.csv',
    label: 'MLB team batting (runs, BA, OBP, SLG, …; AL and NL)',
    defaultFor: ['relabel'],
    columns: {
      oneSample: { column: 'R', h0: 700 },
      correlation: { x: 'OBP', y: 'R' },
      twoSample: { mode: 'groups', value: 'R', group: 'League', g1: 'AL', g2: 'NL', one: 'OBP', two: 'SLG' },
      relabel: { mode: 'groups', value: 'HR', group: 'League', g1: 'AL', g2: 'NL', one: 'OBP', two: 'SLG' },
    },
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
export function dataSource({ onLoad, tool }) {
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
    const start = EXAMPLES.find((e) => e.defaultFor?.includes(tool));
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

// ── Groups (one column split by a column of categories) ─────────────────────

const MAX_TEXT_LEVELS = 20;   // a text column with more distinct values is not a grouping
const MAX_NUMERIC_LEVELS = 6; // numeric codes such as 0/1 or 1/2/3

// Columns that can split the data into groups, each with its levels in order
// of first appearance and their counts: [{ name, levels: [{ value, count }] }].
// A column qualifies when it has 2 to 20 distinct values (2 to 6 for numbers)
// and at least one value repeats.
export function groupColumns(data) {
  if (!data) return [];
  const out = [];
  for (const c of data.columns) {
    const counts = new Map();
    let present = 0;
    for (const v of c.raw) {
      if (MISSING.has(v.toLowerCase())) continue;
      present++;
      counts.set(v, (counts.get(v) || 0) + 1);
    }
    const max = c.numeric ? MAX_NUMERIC_LEVELS : MAX_TEXT_LEVELS;
    if (counts.size >= 2 && counts.size <= max && counts.size < present) {
      out.push({ name: c.name, numeric: c.numeric, levels: [...counts].map(([value, count]) => ({ value, count })) });
    }
  }
  // Text groupings first: they are the usual case
  return out.sort((a, b) => a.numeric - b.numeric);
}

// A column that just numbers the rows (1, 2, 3, … or 0, 1, 2, …)
export function isRowIndex(col) {
  if (!col.numeric || col.values.length !== col.raw.length || col.values.length < 2) return false;
  const start = col.values[0];
  return (start === 0 || start === 1) && col.values.every((v, i) => v === start + i);
}

// Numeric columns worth analyzing by default: not row numbers, not `exclude`
export const analysisColumns = (data, exclude = []) => (data ? data.columns : [])
  .filter((c) => c.numeric && !isRowIndex(c) && !exclude.includes(c.name)).map((c) => c.name);

// Values of `valueName` in the rows where `groupName` equals `level`, and how
// many of those rows have no value.
export function splitByGroup(data, valueName, groupName, level) {
  const vc = data.columns.find((c) => c.name === valueName);
  const gc = data.columns.find((c) => c.name === groupName);
  if (!vc || !gc) return { values: [], missing: 0 };
  const nums = rowNumbers(vc);
  const values = [];
  let missing = 0;
  gc.raw.forEach((g, i) => {
    if (g !== level) return;
    if (Number.isFinite(nums[i])) values.push(nums[i]); else missing++;
  });
  return { values, missing };
}

// Value column + group column + the two groups to compare. Used by Two-sample
// analysis (and Random Relabeling). update(data, prefs) refills the menus;
// prefs = { value, group, g1, g2 } picks starting choices when they exist.
export function groupPicker({ onChange = () => {} } = {}) {
  const value = columnPicker('Value Column:');
  const group = selectInput('Group Column:', [{ value: '', label: '(load a file first)' }], '');
  const g1 = selectInput('Group 1:', [], '');
  const g2 = selectInput('Group 2:', [], '');
  let cols = [];

  const fillLevels = (prefs = {}) => {
    const col = cols.find((c) => c.name === group.get());
    const levels = col ? col.levels : [];
    for (const s of [g1, g2]) {
      s.input.replaceChildren(...(levels.length
        ? levels.map((l) => el('option', { value: l.value }, `${l.value} (${l.count})`))
        : [el('option', { value: '' }, '—')]));
    }
    const has = (v) => levels.some((l) => l.value === v);
    g1.set(has(prefs.g1) ? prefs.g1 : levels[0]?.value ?? '');
    g2.set(has(prefs.g2) ? prefs.g2 : levels.find((l) => l.value !== g1.get())?.value ?? '');
  };

  const update = (data, prefs = {}) => {
    cols = groupColumns(data);
    const groupName = cols.some((c) => c.name === prefs.group) ? prefs.group : cols[0]?.name ?? '';
    value.update(data, prefs.value ?? analysisColumns(data, cols.map((c) => c.name))[0]);
    group.input.replaceChildren(...(cols.length
      ? cols.map((c) => el('option', { value: c.name }, c.name))
      : [el('option', { value: '' }, data ? 'No column with a few categories found' : '(load a file first)')]));
    group.set(groupName);
    fillLevels(prefs);
  };

  group.input.addEventListener('change', () => { fillLevels(); onChange(); });
  [value.input, g1.input, g2.input].forEach((i) => i.addEventListener('change', onChange));

  return {
    node: el('div', {}, value.node, group.node, g1.node, g2.node),
    update,
    hasGroups: () => cols.length > 0,
    get: () => ({ value: value.get(), group: group.get(), g1: g1.get(), g2: g2.get() }),
  };
}

// ── Two samples, either way ──────────────────────────────────────────────────

// Values of a column, plus how many entries are missing. Blank cells after the
// column's last value don't count: they just mean this column is shorter than
// others in the file (e.g. two groups of different sizes side by side).
export function columnSample(col) {
  const nums = rowNumbers(col);
  let last = nums.length - 1;
  while (last >= 0 && !Number.isFinite(nums[last])) last--;
  const values = nums.filter(Number.isFinite);
  return { name: col.name, values, missing: last + 1 - values.length };
}

// "Compare: Two columns / One column split by a group column", with the menus
// for each. update(data, prefs) refills them (prefs as in EXAMPLES' twoSample);
// get(data) returns { samples: [{ name, values, missing }] ×2, names, valueLabel }
// or { error }.
export function comparisonPicker({ onChange = () => {} } = {}) {
  const mode = radioButtonsCompare();
  const colOne = columnPicker('Select Column 1:');
  const colTwo = columnPicker('Select Column 2:');
  const columnsBox = el('div', {}, colOne.node, colTwo.node);
  const groups = groupPicker({ onChange });
  const show = () => {
    const g = mode.get() === 'groups';
    columnsBox.hidden = g;
    groups.node.hidden = !g;
  };
  mode.onChange(() => { show(); onChange(); });
  [colOne.input, colTwo.input].forEach((i) => i.addEventListener('change', onChange));
  show();

  const update = (data, prefs = {}) => {
    const numeric = analysisColumns(data);
    colOne.update(data, prefs.one ?? numeric[0]);
    colTwo.update(data, prefs.two ?? numeric[1]);
    groups.update(data, prefs);
    if (data) mode.set(prefs.mode ?? (groups.hasGroups() ? 'groups' : 'columns'));
    show();
  };

  const get = (data) => {
    if (!data) return { error: 'Choose a CSV file first.' };
    if (mode.get() === 'groups') {
      const g = groups.get();
      if (!g.value || !g.group || !g.g1 || !g.g2) return { error: 'Choose a value column, a group column and two groups.' };
      const samples = [g.g1, g.g2].map((lvl) => ({ name: lvl, ...splitByGroup(data, g.value, g.group, lvl) }));
      let names = [`${g.group} = ${g.g1}`, `${g.group} = ${g.g2}`];
      if (g.g1 === g.g2) names = names.map((n, k) => `${n} (${k + 1})`);
      return { mode: 'groups', samples, names, valueLabel: g.value };
    }
    const c1 = data.columns.find((c) => c.name === colOne.get());
    const c2 = data.columns.find((c) => c.name === colTwo.get());
    if (!c1 || !c2) return { error: 'Choose two numeric columns.' };
    const names = c1.name === c2.name ? [`${c1.name} (1)`, `${c2.name} (2)`] : [c1.name, c2.name];
    return { mode: 'columns', samples: [columnSample(c1), columnSample(c2)], names, valueLabel: 'Value' };
  };

  return { node: el('div', {}, mode.node, columnsBox, groups.node), update, get, mode };
}

function radioButtonsCompare() {
  return radioButtons('Compare:', [
    { value: 'columns', label: 'Two columns' },
    { value: 'groups', label: 'One column split by a group column' },
  ], 'columns');
}
