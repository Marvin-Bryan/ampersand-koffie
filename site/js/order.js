// Logika pesanan murni (tanpa DOM). Cart: [{ id, variant, qty }]

export function formatRupiah(n) {
  return 'Rp ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function addItem(cart, id, variant) {
  const found = cart.some((l) => l.id === id && l.variant === variant);
  if (!found) return [...cart.map((l) => ({ ...l })), { id, variant, qty: 1 }];
  return cart.map((l) => (l.id === id && l.variant === variant ? { ...l, qty: l.qty + 1 } : { ...l }));
}

export function setQty(cart, id, variant, qty) {
  if (!(qty > 0)) return cart.filter((l) => !(l.id === id && l.variant === variant)).map((l) => ({ ...l }));
  return cart.map((l) => (l.id === id && l.variant === variant ? { ...l, qty } : { ...l }));
}

export function cartTotal(cart, menu) {
  return cart.reduce((sum, l) => {
    const item = menu.find((m) => m.id === l.id);
    return item ? sum + item.price * l.qty : sum;
  }, 0);
}

export function loadCart(raw, menu) {
  if (!raw) return [];
  let data;
  try { data = JSON.parse(raw); } catch { return []; }
  if (!Array.isArray(data)) return [];
  const out = [];
  for (const l of data) {
    if (!l || typeof l !== 'object') continue;
    const item = menu.find((m) => m.id === l.id);
    if (!item || !item.variants.includes(l.variant)) continue;
    if (!Number.isInteger(l.qty) || l.qty <= 0) continue;
    const dup = out.find((o) => o.id === l.id && o.variant === l.variant);
    if (dup) dup.qty += l.qty;
    else out.push({ id: l.id, variant: l.variant, qty: l.qty });
  }
  return out;
}

export function validate(cart, form) {
  const errors = {};
  if (!cart || cart.length === 0) errors.cart = 'Keranjang masih kosong. Tambahkan menu dulu ya.';
  if (!form.name || !form.name.trim()) errors.name = 'Nama wajib diisi.';
  if (form.method !== 'ambil' && form.method !== 'antar') errors.method = 'Pilih cara ambil.';
  if (form.method === 'antar' && (!form.address || !form.address.trim())) errors.address = 'Alamat wajib diisi untuk pesanan diantar.';
  if (!form.time || !String(form.time).trim()) errors.time = 'Waktu ambil/antar wajib diisi.';
  return { ok: Object.keys(errors).length === 0, errors };
}

export function buildMessage(cart, form, menu) {
  const lines = ['Halo Ampersand Koffie! Saya mau pesan:', ''];
  cart.forEach((l, i) => {
    const item = menu.find((m) => m.id === l.id);
    if (!item) return;
    const name = item.category === 'manual' ? `Manual Brew ${item.name}` : item.name;
    lines.push(`${i + 1}. ${name} (${l.variant}) x${l.qty} — ${formatRupiah(item.price * l.qty)}`);
  });
  lines.push('', `Total: ${formatRupiah(cartTotal(cart, menu))}`, '');
  lines.push(`Nama: ${form.name.trim()}`);
  lines.push(`Cara: ${form.method === 'antar' ? 'Diantar' : 'Ambil di tempat'}`);
  if (form.method === 'antar') lines.push(`Alamat: ${form.address.trim()}`);
  lines.push(`Waktu: ${form.time}`);
  if (form.notes && form.notes.trim()) lines.push(`Catatan: ${form.notes.trim()}`);
  lines.push('', '(Dikirim dari website Ampersand Koffie)');
  return lines.join('\n');
}

export function waLink(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
