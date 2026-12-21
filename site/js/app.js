import { MENU } from './menu.js';
import { CONFIG } from './config.js';
import { applyConfig } from './site.js';
import { formatRupiah, addItem, setQty, cartTotal, loadCart, validate, buildMessage, waLink } from './order.js';

const KEY = 'ak-cart';
const $ = (id) => document.getElementById(id);

applyConfig(CONFIG);

function readStored() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
let cart = loadCart(readStored(), MENU);
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* abaikan */ }
}

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else e.setAttribute(k, v);
  }
  kids.forEach((c) => e.append(c));
  return e;
}

// ---------- Menu ----------
function renderCard(item) {
  const manual = item.category === 'manual';
  const sel = el('select', { id: `var-${item.id}`, 'aria-label': `Pilihan ${item.name}` });
  item.variants.forEach((v) => sel.append(el('option', { value: v, text: v })));
  const add = el('button', { type: 'button', class: 'btn btn-primary btn-sm', 'aria-label': `Tambah ${item.name} ke keranjang`, text: '+ Tambah' });
  add.addEventListener('click', () => {
    cart = addItem(cart, item.id, sel.value);
    save(); renderCart();
    add.textContent = '✓ Ditambahkan';
    setTimeout(() => { add.textContent = '+ Tambah'; }, 1000);
  });
  const body = el('div', { class: 'card-body' }, el('h3', { text: item.name }));
  if (manual) {
    const meta = el('dl', { class: 'meta' });
    [['Asal', item.origin], ['Proses', item.process], ['Rasa', item.notes]].forEach(([k, v]) => {
      meta.append(el('dt', { text: k }), el('dd', { text: v }));
    });
    body.append(meta);
  } else {
    body.append(el('p', { class: 'muted', text: item.desc }));
  }
  body.append(el('p', { class: 'price', text: formatRupiah(item.price) }), sel, add);
  if (manual) body.append(el('a', { class: 'story-link', href: `manual-brew.html#${item.id}`, text: 'Baca ceritanya →' }));
  return el('article', { class: 'card' }, el('div', { class: 'placeholder-img', text: item.name }), body);
}
MENU.filter((m) => m.category === 'utama').forEach((m) => $('menu-grid').append(renderCard(m)));
MENU.filter((m) => m.category === 'manual').forEach((m) => $('manual-grid').append(renderCard(m)));

// ---------- Keranjang ----------
function renderCart() {
  const list = $('cart-list');
  list.replaceChildren();
  if (cart.length === 0) list.append(el('p', { class: 'muted', text: 'Keranjang masih kosong.' }));
  cart.forEach((l) => {
    const item = MENU.find((m) => m.id === l.id);
    const name = `${item.name} (${l.variant})`;
    const btn = (label, aria, fn, cls = 'qty-btn') => {
      const b = el('button', { type: 'button', class: cls, 'aria-label': aria, text: label });
      b.addEventListener('click', fn);
      return b;
    };
    const row = el('div', { class: 'cart-line' },
      el('div', { class: 'cart-info' }, el('strong', { text: item.name }), el('span', { class: 'muted', text: l.variant })),
      el('div', { class: 'cart-ctrl' },
        btn('−', `Kurangi ${name}`, () => change(l, l.qty - 1)),
        el('span', { class: 'qty', text: String(l.qty) }),
        btn('+', `Tambah ${name}`, () => change(l, l.qty + 1)),
        btn('🗑', `Hapus ${name}`, () => change(l, 0), 'qty-btn qty-del')),
      el('span', { class: 'line-total', text: formatRupiah(item.price * l.qty) }));
    list.append(row);
  });
  $('cart-total').textContent = formatRupiah(cartTotal(cart, MENU));
  const count = cart.reduce((s, l) => s + l.qty, 0);
  $('cart-count').textContent = String(count);
  updateFab();
  $('success').hidden = true;
  updateSendState();
}
function change(l, qty) {
  cart = setQty(cart, l.id, l.variant, qty);
  if (cart.length === 0) cartAttempted = true;
  save(); renderCart();
}
$('cart-fab').addEventListener('click', () => $('pesan').scrollIntoView({ behavior: 'smooth' }));
// Sembunyikan tombol keranjang mengambang saat bagian #pesan terlihat (agar tidak menutupi tombol kirim).
let pesanVisible = false;
function updateFab() {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  $('cart-fab').hidden = count === 0 || pesanVisible;
}
if ('IntersectionObserver' in window) {
  new IntersectionObserver((entries) => {
    pesanVisible = entries[entries.length - 1].isIntersecting;
    updateFab();
  }).observe($('pesan'));
}

// ---------- Form ----------
const form = $('order-form');
const slots = ['Secepatnya'];
for (let m = 9 * 60; m <= 21 * 60; m += 30) {
  slots.push(`${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`);
}
const timeOpts = slots.map((s) => `<option value="${s}">${s}</option>`).join('');
form.innerHTML = `
  <div class="field"><label for="f-name">Nama</label>
    <input id="f-name" name="name" type="text" autocomplete="name" aria-describedby="e-name">
    <div id="e-name" class="field-error" role="alert" hidden></div></div>
  <fieldset class="field fieldset"><legend>Cara ambil</legend>
    <label class="radio"><input type="radio" name="method" value="ambil" checked> Ambil di tempat</label>
    <label class="radio"><input type="radio" name="method" value="antar"> Diantar</label>
    <div id="e-method" class="field-error" role="alert" hidden></div></fieldset>
  <div class="field" id="address-field" hidden><label for="f-address">Alamat</label>
    <textarea id="f-address" name="address" rows="3" autocomplete="street-address" aria-describedby="e-address"></textarea>
    <div id="e-address" class="field-error" role="alert" hidden></div></div>
  <div class="field"><label for="f-time">Waktu ambil/antar</label>
    <select id="f-time" name="time" aria-describedby="e-time">${timeOpts}</select>
    <div id="e-time" class="field-error" role="alert" hidden></div></div>
  <div class="field"><label for="f-notes">Catatan (opsional)</label>
    <textarea id="f-notes" name="notes" rows="2"></textarea></div>
  <div id="e-cart" class="field-error" role="alert" hidden></div>
  <p class="note-small">Total di website adalah perkiraan. Ongkir dikonfirmasi via WhatsApp.</p>
  <p id="send-hint" class="note-small send-hint" role="status" hidden></p>
  <button type="submit" class="btn btn-wa" id="send-btn">Kirim ke WhatsApp</button>
  <div id="success" class="success" role="status" hidden>
    <p>Pesanan dibuka di WhatsApp — tinggal tekan kirim ya!</p>
    <button type="button" class="btn btn-primary btn-sm" id="clear-cart">Kosongkan keranjang</button>
  </div>`;

const addrField = $('address-field');
function currentForm() {
  const f = new FormData(form);
  return {
    name: f.get('name') || '', method: f.get('method'),
    address: f.get('address') || '', time: f.get('time') || '', notes: f.get('notes') || '',
  };
}
const touched = new Set();
// Pesan keranjang kosong baru tampil setelah percobaan kirim atau keranjang dikosongkan.
let cartAttempted = false;
function showErrors(errors, only) {
  ['name', 'method', 'address', 'time', 'cart'].forEach((k) => {
    const show = errors[k] && (only === 'all' || only.has(k) || (k === 'cart' && cartAttempted));
    const msg = show ? errors[k] : '';
    const box = $(`e-${k}`);
    box.textContent = msg;
    box.hidden = !msg;
    const input = k === 'name' ? $('f-name') : k === 'address' ? $('f-address') : k === 'time' ? $('f-time') : null;
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  });
}
function updateSendState() {
  const { ok, errors } = validate(cart, currentForm());
  $('send-btn').disabled = !ok;
  const labels = { name: 'Nama', method: 'Cara ambil', address: 'Alamat', time: 'Waktu' };
  const missing = Object.keys(labels).filter((k) => errors[k]).map((k) => labels[k]);
  const hint = $('send-hint');
  hint.textContent = missing.length && !errors.cart ? `Lengkapi dulu: ${missing.join(', ')}` : '';
  hint.hidden = !hint.textContent;
  showErrors(errors, touched);
}
form.addEventListener('change', (e) => {
  if (e.target.name === 'method') addrField.hidden = e.target.value !== 'antar';
  if (e.target.name) touched.add(e.target.name);
  updateSendState();
});
form.addEventListener('input', (e) => {
  if (e.target.name) touched.add(e.target.name);
  updateSendState();
});
form.addEventListener('focusout', (e) => {
  if (e.target.name) { touched.add(e.target.name); updateSendState(); }
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  $('success').hidden = true;
  cartAttempted = true;
  const data = currentForm();
  const { ok, errors } = validate(cart, data);
  showErrors(errors, 'all');
  if (!ok) {
    const first = ['name', 'address', 'time'].find((k) => errors[k]);
    if (first) $(`f-${first}`).focus();
    return;
  }
  const url = waLink(CONFIG.waNumber, buildMessage(cart, data, MENU));
  // Browser dalam aplikasi (Instagram/WhatsApp) bisa gagal di window.open; keranjang tersimpan di localStorage.
  $('success').hidden = false;
  location.href = url;
});
$('clear-cart').addEventListener('click', () => {
  cart = []; cartAttempted = false; save(); renderCart(); $('success').hidden = true;
});

renderCart();
