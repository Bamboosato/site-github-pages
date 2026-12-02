import test from 'node:test';
import assert from 'node:assert/strict';
import { selectFeaturedApps, validateFeaturedAppIds } from '../src/lib/featured.ts';

const app = (appId, locale, updatedAt) => ({ data: { appId, locale, updatedAt, featured: false } });
const apps = ['ja', 'en'].flatMap((locale) => [
  app('a', locale, '2026-12-01'),
  app('b', locale, '2026-12-01'),
  app('c', locale, '2026-11-25'),
]);

test('both locales follow configured order rather than dates, IDs or legacy flags', () => {
  for (const locale of ['ja', 'en']) {
    const localized = apps.filter((app) => app.data.locale === locale);
    const picks = selectFeaturedApps(localized, ['b', 'a', 'c']);
    assert.deepEqual(picks.map((app) => app.data.appId), ['b', 'a', 'c']);
    assert.ok(picks.every((app) => app.data.locale === locale));
    assert.deepEqual(localized.map((app) => app.data.appId), ['a', 'b', 'c']);
  }
});

test('pick list accepts one to three translated entries and rejects malformed or missing IDs', () => {
  assert.deepEqual(validateFeaturedAppIds(['b'], apps), []);
  assert.deepEqual(validateFeaturedAppIds(['b', 'a', 'c'], apps), []);
  for (const bad of [[], ['a', 'b', 'c', 'd'], 'a', [12], [' '], ['a', 'a'], ['absent']]) {
    assert.notEqual(validateFeaturedAppIds(bad, apps).length, 0);
  }
  assert.notEqual(validateFeaturedAppIds(['c'], apps.filter((app) => !(app.data.appId === 'c' && app.data.locale === 'en'))).length, 0);
});
