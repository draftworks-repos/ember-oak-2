import test from 'node:test';
import assert from 'node:assert/strict';
import { getOpenStatus, formatHour12 } from './hours';
import {
  DEFAULT_MENU_FILTERS,
  countActiveFilters,
  filterAndSortDishes,
  formatRupees,
} from './menuFilter';
import {
  buildWhatsAppUrl,
  buildOrderMessage,
  buildReservationMessage,
  validateReservation,
} from './whatsapp';
import { MENU_ITEMS } from '../data/menu';

test('formatHour12 converts 24h values properly', () => {
  assert.equal(formatHour12(0), '12 AM');
  assert.equal(formatHour12(11), '11 AM');
  assert.equal(formatHour12(12), '12 PM');
  assert.equal(formatHour12(23), '11 PM');
});

test('getOpenStatus reflects 11 AM - 11 PM daily hours', () => {
  const morningClosed = new Date('2026-12-24T10:30:00');
  assert.equal(getOpenStatus(morningClosed, 11, 23).isOpen, false);
  assert.equal(getOpenStatus(morningClosed, 11, 23).label, 'Closed');

  const middayOpen = new Date('2026-12-24T11:00:00');
  assert.equal(getOpenStatus(middayOpen, 11, 23).isOpen, true);
  assert.equal(getOpenStatus(middayOpen, 11, 23).label, 'Open now');

  const lateNightClosed = new Date('2026-12-24T23:00:00');
  assert.equal(getOpenStatus(lateNightClosed, 11, 23).isOpen, false);
});

test('MENU_ITEMS contains exactly 16 dishes', () => {
  assert.equal(MENU_ITEMS.length, 16);
});

test('filterAndSortDishes handles multi-select category, spice, dietary, price, and search', () => {
  const vegStarters = filterAndSortDishes(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    categories: ['Starters'],
    dietary: 'veg',
  });
  assert.ok(vegStarters.length > 0);
  assert.ok(vegStarters.every((d) => d.category === 'Starters' && d.dietary === 'veg'));

  const fieryGrill = filterAndSortDishes(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    categories: ['From the Grill'],
    spices: ['Fiery'],
  });
  assert.equal(fieryGrill.length, 2);

  const under400 = filterAndSortDishes(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    priceBand: 'under-400',
    sort: 'price-asc',
  });
  assert.ok(under400.length > 0);
  assert.ok(under400.every((d) => d.price < 400));
  for (let i = 1; i < under400.length; i += 1) {
    assert.ok(under400[i].price >= under400[i - 1].price);
  }

  const biryaniSearch = filterAndSortDishes(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    search: 'biryani',
  });
  assert.equal(biryaniSearch.length, 1);
  assert.equal(biryaniSearch[0].id, 'dum-biryani');
});

test('countActiveFilters counts all non-default filter selections', () => {
  assert.equal(countActiveFilters(DEFAULT_MENU_FILTERS), 0);
  assert.equal(
    countActiveFilters({
      ...DEFAULT_MENU_FILTERS,
      categories: ['Starters', 'Drinks'],
      spices: ['Fiery'],
      dietary: 'veg',
      priceBand: 'under-400',
      sort: 'price-desc',
      search: 'tikka',
    }),
    7
  );
});

test('formatRupees formats INR prices cleanly', () => {
  assert.equal(formatRupees(620), '₹620');
  assert.equal(formatRupees(1250), '₹1,250');
});

test('WhatsApp helpers encode URLs and messages accurately', () => {
  const url = buildWhatsAppUrl('91XXXXXXXXXX', buildOrderMessage('Charcoal Paneer Tikka', '₹420'));
  assert.ok(url.startsWith('https://wa.me/91XXXXXXXXXX?text='));
  assert.ok(url.includes(encodeURIComponent('Charcoal Paneer Tikka')));

  const msg = buildReservationMessage({
    name: 'Aarav Mehta',
    phone: '9876543210',
    date: '2026-12-31',
    time: '8:00 PM',
    guests: '4',
    space: 'The Courtyard Terrace',
  });
  assert.ok(msg.includes('Aarav Mehta'));
  assert.ok(msg.includes('The Courtyard Terrace'));
});

test('validateReservation rejects empty/invalid inputs and accepts valid details', () => {
  const invalid = validateReservation({
    name: '',
    phone: '123',
    email: 'not-an-email',
    date: '',
    time: '',
    guests: '0',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.date);
  assert.ok(invalid.time);
  assert.ok(invalid.guests);

  const valid = validateReservation({
    name: 'Ananya Sharma',
    phone: '+91 98765 43210',
    email: 'ananya@example.com',
    date: '2026-12-28',
    time: '7:30 PM',
    guests: '4',
  });
  assert.equal(Object.keys(valid).length, 0);
});
