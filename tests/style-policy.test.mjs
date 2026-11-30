import assert from 'node:assert/strict';
import { test } from 'node:test';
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
