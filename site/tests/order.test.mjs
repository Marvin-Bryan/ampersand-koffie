import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU } from '../js/menu.js';
import { formatRupiah, addItem, setQty, cartTotal, loadCart, validate, buildMessage, waLink } from '../js/order.js';

const form = { name: 'Budi', method: 'antar', address: 'Jl. Mawar 1', time: 'Secepatnya', notes: '' };
const cart2 = [{ id: 'latte', variant: 'Es', qty: 2 }, { id: 'gayo-wine', variant: 'V60 Panas', qty: 1 }];

test('formatRupiah', () => assert.equal(formatRupiah(125000), 'Rp 125.000'));

test('addItem merges same variant, separates different', () => {
  let c = addItem([], 'latte', 'Es');
  c = addItem(c, 'latte', 'Es');
  assert.deepEqual(c, [{ id: 'latte', variant: 'Es', qty: 2 }]);
  c = addItem(c, 'latte', 'Panas');
  assert.equal(c.length, 2);
});

test('addItem does not mutate', () => {
  const c = [{ id: 'latte', variant: 'Es', qty: 1 }];
  addItem(c, 'latte', 'Es');
  assert.equal(c[0].qty, 1);
});

test('setQty 0 removes line', () => {
  assert.deepEqual(setQty([{ id: 'latte', variant: 'Es', qty: 2 }], 'latte', 'Es', 0), []);
});

test('cartTotal', () => assert.equal(cartTotal(cart2, MENU), 85000));

test('loadCart handles bad input', () => {
  assert.deepEqual(loadCart('not json', MENU), []);
  assert.deepEqual(loadCart(null, MENU), []);
  assert.deepEqual(loadCart('{"a":1}', MENU), []);
  assert.deepEqual(loadCart('[{"id":"ghost","variant":"Es","qty":1}]', MENU), []);
  assert.deepEqual(loadCart('[{"id":"latte","variant":"Hangat","qty":1}]', MENU), []);
  assert.deepEqual(loadCart('[{"id":"latte","variant":"Es","qty":0},{"id":"latte","variant":"Es","qty":1.5}]', MENU), []);
  assert.deepEqual(loadCart('[null,{"id":"latte","variant":"Es","qty":2}]', MENU), [{ id: 'latte', variant: 'Es', qty: 2 }]);
});

test('validate', () => {
  assert.ok(validate([], form).errors.cart);
  assert.ok(validate(cart2, { ...form, name: '' }).errors.name);
  assert.ok(validate(cart2, { ...form, address: '' }).errors.address);
  assert.equal(validate(cart2, { ...form, method: 'ambil', address: '' }).errors.address, undefined);
  assert.ok(validate(cart2, { ...form, time: '' }).errors.time);
  assert.equal(validate(cart2, form).ok, true);
});

test('buildMessage', () => {
  const m = buildMessage(cart2, { ...form, notes: 'Es dipisah ya' }, MENU);
  assert.ok(m.includes('1. Latte (Es) x2 — Rp 50.000'));
  assert.ok(m.includes('2. Manual Brew Arabika Wine Gayo (V60 Panas) x1 — Rp 35.000'));
  assert.ok(m.includes('Total: Rp 85.000'));
  assert.ok(m.includes('Nama: Budi'));
  assert.ok(m.includes('Cara: Diantar'));
  assert.ok(m.includes('Alamat: Jl. Mawar 1'));
  assert.ok(m.includes('Catatan: Es dipisah ya'));
  assert.ok(m.endsWith('(Dikirim dari website Ampersand Koffie)'));
  const a = buildMessage(cart2, { ...form, method: 'ambil', address: 'x' }, MENU);
  assert.ok(!a.includes('Alamat:'));
  assert.ok(!a.includes('Catatan:'));
  assert.ok(a.includes('Cara: Ambil di tempat'));
});

test('waLink encodes', () => {
  assert.equal(waLink('628', 'A & B #1\nok'), 'https://wa.me/628?text=' + encodeURIComponent('A & B #1\nok'));
});
