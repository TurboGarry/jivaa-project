import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProducts } from '../src/utils/catalog.js';
import { products } from '../src/data/mockData.js';

test('all products are available to catalog', () => {
  assert.equal(filterProducts(products).length, 16);
});

test('baby subcategory filter returns only baby diapers', () => {
  const result = filterProducts(products, { audience: 'baby', subcategory: 'diapers' });
  assert.equal(result.length, 2);
  assert.ok(result.every((p) => p.category === 'baby' && p.subcategory === 'diapers'));
});

test('search is case insensitive', () => {
  const result = filterProducts(products, { search: 'WIPES' });
  assert.ok(result.length > 0 && result.every((p) => p.name.toLowerCase().includes('wipes')));
});

test('in stock filter excludes zero-stock items', () => {
  const result = filterProducts(products, { inStock: true });
  assert.ok(result.every((p) => p.stock > 0));
});

test('price low to high sorting is ascending', () => {
  const result = filterProducts(products, { sort: 'price-low' });
  assert.deepEqual(result.map((p) => p.price), result.map((p) => p.price).sort((a, b) => a - b));
});

test('price range is respected', () => {
  const result = filterProducts(products, { maxPrice: 300 });
  assert.ok(result.every((p) => p.price <= 300));
});
