import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import postcss from 'postcss';
import { hasFallback, literals, valueReferences } from '../scripts/style-policy.mjs';

test('flags literal colours including nested gradient stops', () => {
  const parts = literals('background', 'linear-gradient(#fff, rgb(0 0 0 / .5), var(--color-surface))');
  assert.deepEqual(parts.map(({ kind, value }) => [kind, value]), [
    ['palette', '#fff'],
    ['palette', 'rgb(0 0 0 / .5)'],
  ]);
  assert.deepEqual(literals('background', 'url("/logo.svg#mark") transparent'), []);
});

test('finds raw CSS lengths and typography in mixed declarations', () => {
  assert.deepEqual(literals('padding', 'clamp(var(--space-1rem), 4vw, 2rem) 0').map(({ value }) => value), ['4vw', '2rem']);
  assert.deepEqual(literals('font', '700 1rem/1.25 var(--font-family-body)').map(({ kind }) => kind), [
    'type-weight', 'type-size', 'type-leading',
  ]);
  assert.deepEqual(literals('z-index', '12').map(({ kind }) => kind), ['layer']);
});

test('resolves nested token references and identifies inline fallback values', () => {
  const value = 'var(--color-missing, var(--color-surface))';
  assert.deepEqual(valueReferences(value), ['--color-missing', '--color-surface']);
  assert.equal(hasFallback(value), true);
  assert.equal(hasFallback('color-mix(in srgb, var(--color-text) 30%, transparent)'), false);
});

function readStyles(name) {
  return postcss.parse(readFileSync(new URL(`../public/styles/${name}.css`, import.meta.url), 'utf8'));
}

function luminance(hex) {
  assert.match(hex, /^#[\da-f]{6}$/i);
  const [red, green, blue] = hex.slice(1).match(/../g).map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

test('keeps shared colour pairs readable in both reading themes', () => {
  const styles = readStyles('tokens');
  const collect = (selector) => Object.fromEntries(styles.nodes.find((rule) => rule.selector === selector)
    .nodes.filter((node) => node.type === 'decl').map(({ prop, value }) => [prop, value]));
  const light = collect(':root');
  const dark = { ...light, ...collect(':root[data-theme="dark"]') };
  const pairs = [
    ['on-navy', 'navy', 4.5],
    ['on-navy', 'navy-raised', 4.5],
    ['on-navy-muted', 'navy', 4.5],
    ['on-action', 'action-primary', 4.5],
    ['on-action', 'action-hover', 4.5],
    ['on-action', 'action-active', 4.5],
    ['on-action', 'action-secondary', 4.5],
    ['focus-on-navy', 'masthead', 3],
    ['danger-text', 'danger-surface', 4.5],
    ['danger-label', 'panel', 4.5],
    ['warning-text', 'panel', 4.5],
    ['muted', 'panel', 4.5],
    ['link', 'panel', 4.5],
    ['on-link', 'link', 4.5],
    ['on-link', 'link-hover', 4.5],
    ['focus', 'canvas', 3],
    ['control-border', 'surface', 3],
    ['control-border', 'canvas', 3],
  ];
  for (const [theme, tokens] of Object.entries({ light, dark })) {
    const resolve = (name) => {
      const value = tokens[name];
      const alias = value?.match(/^var\((--[a-z-]+)\)$/)?.[1];
      return alias ? resolve(alias) : value;
    };
    for (const [foreground, background, minimum] of pairs) {
      const first = luminance(resolve(`--color-${foreground}`));
      const second = luminance(resolve(`--color-${background}`));
      const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
      assert.ok(ratio >= minimum, `${theme} ${foreground} on ${background} has ${ratio.toFixed(2)}:1`);
    }
  }
});

test('keeps diagnostic captions and steps on fixed navy-surface ink', () => {
  const styles = readStyles('content');
  for (const selector of ['.technical-diagram figcaption strong', '.technical-diagram li strong']) {
    const rule = styles.nodes.find((node) => node.selector === selector);
    assert.equal(rule?.nodes.find((node) => node.prop === 'color')?.value, 'var(--color-on-navy)');
  }
});
