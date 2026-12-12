import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesQuery } from './search.js';

test('Türkçe harfler aramayı bozmaz', () => {
  const knife = 'YAKIN DÖVÜŞ SİLAHI';
  for (const query of ['silah', 'SİLAHI', 'yakın', 'yakin', ' dövüş ']) {
    assert.ok(matchesQuery(knife, query), query);
  }
});

test('İngilizce silah adları küçük harfle bulunur', () => {
  assert.ok(matchesQuery('ODIN', 'odin'));
  assert.ok(matchesQuery('VANDAL', ''));
  assert.ok(!matchesQuery('VANDAL', 'odin'));
});
