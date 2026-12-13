import test from 'node:test';
import assert from 'node:assert/strict';
import { damageRows } from './damage.js';

test('mesafe yazılır, hasar tam sayıya yuvarlanır', () => {
  const ranges = [
    { rangeStartMeters: 0, rangeEndMeters: 30, headDamage: 95, bodyDamage: 38, legDamage: 32.3 },
    { rangeStartMeters: 30, rangeEndMeters: 50, headDamage: 77.5, bodyDamage: 31, legDamage: 26.35 },
  ];
  assert.deepEqual(damageRows(ranges), [
    { distance: '0–30 m', head: 95, body: 38, leg: 32 },
    { distance: '30–50 m', head: 78, body: 31, leg: 26 },
  ]);
});

test('veri yoksa satır üretilmez', () => {
  assert.deepEqual(damageRows(undefined), []);
});
