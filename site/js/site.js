// Pengaturan situs bersama (tanpa ketergantungan pada DOM menu/keranjang).
import { waLink } from './order.js';

export function formatPhone(n) {
  const d = String(n).replace(/\D/g, '');
  if (d.startsWith('62') && d.length > 5) {
    const rest = d.slice(2);
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`.replace(/-$/, '');
  }
  return '+' + d;
}

export function applyConfig(config) {
  const link = waLink(config.waNumber, 'Halo Ampersand Koffie, saya mau pesan');
  document.querySelectorAll('a.btn-wa').forEach((a) => { a.href = link; });
  const num = document.getElementById('wa-number');
  if (num) num.textContent = formatPhone(config.waNumber);
  const addr = document.getElementById('footer-address');
  if (addr) addr.textContent = config.address;
  document.querySelectorAll('[data-config="address"]').forEach((el) => { el.textContent = config.address; });
  document.querySelectorAll('[data-config="hours"]').forEach((el) => { el.textContent = config.hours; });
  document.querySelectorAll('[data-config="instagram"]').forEach((el) => { el.href = config.instagram; });
  const box = document.getElementById('map-box');
  if (box && config.mapsEmbedUrl) {
    const f = document.createElement('iframe');
    f.src = config.mapsEmbedUrl;
    f.title = 'Peta lokasi Ampersand Koffie';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    box.replaceChildren(f);
  }
}
