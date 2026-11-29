import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const books = JSON.parse(readFileSync(new URL('data/books.json', root), 'utf8'));

test('the author portfolio contains exactly six distinct books', () => {
  assert.equal(books.length, 6);
  assert.equal(new Set(books.map(book => book.slug)).size, 6);
  assert.equal(new Set(books.map(book => book.title)).size, 6);
  for (const book of books) assert.match(book.slug, /^[a-z]+(?:-[a-z]+)*$/);
});
test('both series have a complete three-book reading order', () => {
  assert.deepEqual([...new Set(books.map(book => book.series))].sort(), ['City Hearts', 'Harborlight']);
  for (const series of ['Harborlight', 'City Hearts']) assert.deepEqual(books.filter(book => book.series === series).map(book => book.position).sort(), [1, 2, 3]);
});
test('every book has its own real image and downloadable original excerpt', () => {
  const imageHashes = [];
  for (const book of books) {
    const cover = new URL(`public/images/${book.slug}.webp`, root);
    assert.ok(statSync(cover).size > 10000, `${book.title} cover is missing or empty`);
    imageHashes.push(createHash('sha256').update(readFileSync(cover)).digest('hex'));
    assert.ok(book.opening.join(' ').split(/\s+/).length >= 150, `${book.title} needs a meaningful excerpt`);
    const sample = readFileSync(new URL(`public/samples/${book.slug}-opening.txt`, root), 'utf8');
    assert.ok(sample.includes(book.title));
    assert.ok(sample.includes(book.opening[0]));
    assert.ok(book.description.length >= 3);
  }
  assert.equal(new Set(imageHashes).size, 6, 'each cover must be different');
});
test('the reading quiz has a book for every setting and feeling combination', () => {
  for (const series of ['Harborlight', 'City Hearts']) {
    for (const feeling of ['A second chance', 'A little spark', 'Something warm & familiar']) {
      assert.equal(books.filter(book => book.series === series && book.mood === feeling).length, 1);
    }
  }
});
