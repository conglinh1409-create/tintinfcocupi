import test from 'node:test';
import assert from 'node:assert/strict';
import { NEWS_ARTICLES } from '../data/newsData';
import {
  countByCategory,
  filterAndSortArticles,
  stripVietnameseDiacritics,
  validateSubscriptionForm,
} from './newsLogic';

test('stripVietnameseDiacritics removes accents and handles đ/Đ cleanly', () => {
  assert.equal(stripVietnameseDiacritics('Bảo trì định kỳ'), 'bao tri dinh ky');
  assert.equal(stripVietnameseDiacritics('Mùa thẻ Đợt 4'), 'mua the dot 4');
});

test('filterAndSortArticles filters by category and diacritic-insensitive search query', () => {
  const maintenance = filterAndSortArticles(NEWS_ARTICLES, {
    category: 'maintenance',
    query: 'bao tri',
    savedOnly: false,
    savedIds: [],
    sortBy: 'newest',
  });
  assert.equal(maintenance.length, 1);
  assert.equal(maintenance[0].id, 'maintenance-dec-03-scheduled');

  const iconSearch = filterAndSortArticles(NEWS_ARTICLES, {
    category: 'all',
    query: 'icon',
    savedOnly: false,
    savedIds: [],
    sortBy: 'newest',
  });
  assert.ok(iconSearch.length >= 2);
  assert.ok(iconSearch.some((a) => a.id === 'cards-icon-the-moment-w4'));
});

test('filterAndSortArticles supports savedOnly and pinned sort order', () => {
  const savedOnly = filterAndSortArticles(NEWS_ARTICLES, {
    category: 'all',
    query: '',
    savedOnly: true,
    savedIds: ['event-weekend-golden-hour'],
    sortBy: 'newest',
  });
  assert.equal(savedOnly.length, 1);
  assert.equal(savedOnly[0].id, 'event-weekend-golden-hour');

  const pinnedFirst = filterAndSortArticles(NEWS_ARTICLES, {
    category: 'all',
    query: '',
    savedOnly: false,
    savedIds: [],
    sortBy: 'pinned',
  });
  assert.equal(pinnedFirst[0].isPinned, true);
});

test('countByCategory tallies every category accurately', () => {
  const counts = countByCategory(NEWS_ARTICLES);
  assert.equal(counts.all, NEWS_ARTICLES.length);
  assert.equal(
    counts.update + counts.event + counts.cards + counts.maintenance + counts.esports,
    NEWS_ARTICLES.length
  );
});

test('validateSubscriptionForm enforces valid email and at least one topic', () => {
  const invalidEmpty = validateSubscriptionForm({ email: '', topics: ['update'] });
  assert.equal(invalidEmpty.valid, false);
  assert.ok(invalidEmpty.emailError);

  const invalidFormat = validateSubscriptionForm({ email: 'not-an-email', topics: ['update'] });
  assert.equal(invalidFormat.valid, false);
  assert.ok(invalidFormat.emailError);

  const noTopics = validateSubscriptionForm({ email: 'coach@fc.vn', topics: [] });
  assert.equal(noTopics.valid, false);
  assert.ok(noTopics.topicsError);

  const valid = validateSubscriptionForm({ email: 'coach@fc.vn', topics: ['update', 'event'] });
  assert.equal(valid.valid, true);
  assert.equal(valid.emailError, undefined);
  assert.equal(valid.topicsError, undefined);
});
