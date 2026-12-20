// Contract for the /dashboard client string pipeline (2026-12-19 0-B1).
//
// dashboard.template.astro ships the keys in dashboardClientKeys, resolved for
// the page's language, as #dashboard-i18n; src/scripts/dashboard/shared.js
// t() reads it. This test keeps that pipeline honest:
//   - every shipped key has a real (non-empty) value in all 13 languages,
//     so no page silently falls back to en / the key name;
//   - {placeholders} match en, so t(key, vars) fills the same slots everywhere;
//   - every t('literal') a dashboard script calls is actually shipped;
//   - the first-screen scripts no longer pick strings with `isEn ?`.
//
// Needs --experimental-strip-types (imports src/i18n/dashboard.ts).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import { dashboardUI, dashboardClientKeys } from '../src/i18n/dashboard.ts';
import { ENABLED_LANGUAGE_CODES } from '../src/config/languages.mjs';

const ROOT = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, ROOT), 'utf8');
const LANGS = [...ENABLED_LANGUAGE_CODES];
const MIGRATED_SCRIPTS = ['shared', 'vitals', 'activity', 'footer'].map(
  (n) => `src/scripts/dashboard/${n}.js`,
);

// ui.ts can't be imported under plain Node (extensionless imports), so read
// the string literals each language block defines inline (categoryConfig.*
// lives there). Spread members (...dashboardUI.en) are covered by importing
// dashboardUI directly.
function uiInlineStrings() {
  const file = ts.createSourceFile(
    'ui.ts',
    read('src/i18n/ui.ts'),
    ts.ScriptTarget.Latest,
    true,
  );
  const unquote = (s) => s.replace(/^['"]|['"]$/g, '');
  const out = {};
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(file) === 'ui') {
      let init = node.initializer;
      while (
        init &&
        (ts.isAsExpression(init) || ts.isSatisfiesExpression(init))
      )
        init = init.expression;
      if (init && ts.isObjectLiteralExpression(init)) {
        for (const langProp of init.properties) {
          if (
            !ts.isPropertyAssignment(langProp) ||
            !ts.isObjectLiteralExpression(langProp.initializer)
          )
            continue;
          const lang = unquote(langProp.name.getText(file));
          out[lang] = {};
          for (const p of langProp.initializer.properties) {
            if (
              ts.isPropertyAssignment(p) &&
              (ts.isStringLiteral(p.initializer) ||
                ts.isNoSubstitutionTemplateLiteral(p.initializer))
            )
              out[lang][unquote(p.name.getText(file))] = p.initializer.text;
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  return out;
}

const uiInline = uiInlineStrings();
// Same layering as ui.ts: the dashboard spread first, inline keys after.
const dictFor = (lang) => ({
  ...(dashboardUI[lang] || {}),
  ...(uiInline[lang] || {}),
});
const placeholders = (s) =>
  [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test('dashboard i18n covers exactly the enabled languages', () => {
  assert.deepEqual(Object.keys(dashboardUI).sort(), [...LANGS].sort());
});

test('client key list is non-empty and has no duplicates', () => {
  assert.ok(dashboardClientKeys.length > 0);
  assert.equal(new Set(dashboardClientKeys).size, dashboardClientKeys.length);
});

test('every client key has a non-empty value in all 13 languages', () => {
  const missing = [];
  for (const lang of LANGS) {
    const dict = dictFor(lang);
    for (const key of dashboardClientKeys) {
      const v = dict[key];
      if (typeof v !== 'string' || v.trim() === '')
        missing.push(`${lang}:${key}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('client strings use the same {placeholders} as en', () => {
  const en = dictFor('en');
  const mismatched = [];
  for (const lang of LANGS) {
    const dict = dictFor(lang);
    for (const key of dashboardClientKeys) {
      if (typeof dict[key] !== 'string') continue;
      const want = placeholders(en[key]).join(',');
      const got = placeholders(dict[key]).join(',');
      if (want !== got)
        mismatched.push(`${lang}:${key} {${got}} ≠ en {${want}}`);
    }
  }
  assert.deepEqual(mismatched, []);
});

test("every literal t('…') in dashboard scripts is a shipped client key", () => {
  const dir = new URL('src/scripts/dashboard/', ROOT);
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.m?js$/.test(f))
    .map((f) => `src/scripts/dashboard/${f}`)
    .concat('src/scripts/dashboard-client.js');
  const shipped = new Set(dashboardClientKeys);
  const unknown = [];
  // Drop block comments and whole-line // comments so usage examples in
  // comments don't count as calls.
  const code = (s) =>
    s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  for (const f of files) {
    // Only whole-literal keys: t('a.b') / t('a.b', vars). A concatenated key
    // (t('categoryConfig.' + id)) is covered by listing every id explicitly.
    for (const m of code(read(f)).matchAll(
      /\bt\(\s*(['"`])([^'"`$]+)\1\s*[,)]/g,
    )) {
      if (!shipped.has(m[2])) unknown.push(`${f}: ${m[2]}`);
    }
  }
  assert.deepEqual(unknown, []);
});

test('first-screen scripts no longer pick strings with isEn ?', () => {
  for (const f of MIGRATED_SCRIPTS) {
    // \s* also catches the ternary split across lines (`isEn\n ? …`).
    const hits = read(f).match(/\bisEn\s*\?/g) || [];
    assert.equal(hits.length, 0, `${f} still has ${hits.length} isEn ternary`);
  }
});

test('template ships the client keys as #dashboard-i18n', () => {
  const tpl = read('src/templates/dashboard.template.astro');
  assert.match(
    tpl,
    /import \{ dashboardClientKeys \} from '\.\.\/i18n\/dashboard'/,
  );
  assert.match(tpl, /id="dashboard-i18n"/);
  assert.match(tpl, /type="application\/json"/);
  // The `<` escape keeps a value from closing the script element.
  assert.match(tpl, /replace\(\s*\/<\/g/);
});
