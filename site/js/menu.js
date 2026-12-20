// Data menu. Harga masih contoh; isi harga asli sebelum diluncurkan.
const PANAS_ES = ['Panas', 'Es'];
const SEDUH = ['V60 Panas', 'Japanese Iced'];

export const MENU = [
  { id: 'latte', name: 'Latte', category: 'utama', desc: 'Espresso dan susu segar yang lembut', price: 25000, variants: PANAS_ES },
  { id: 'honey-latte', name: 'Honey Latte', category: 'utama', desc: 'Latte dengan manis alami madu', price: 25000, variants: PANAS_ES },
  { id: 'kopi-susu', name: 'Kopi Susu', category: 'utama', desc: 'Kopi susu khas Ampersand, manis gurih', price: 25000, variants: ['Es - Gula normal', 'Es - Gula kurang'] },
  { id: 'americano', name: 'Americano', category: 'utama', desc: 'Espresso dan air, bersih dan ringan', price: 25000, variants: PANAS_ES },
  {
    id: 'gayo-wine', name: 'Arabika Wine Gayo', category: 'manual',
    desc: 'Fermentasi anaerob dengan aroma fruity seperti anggur, pahit rendah, manis dan asam cerah.',
    price: 35000, variants: SEDUH,
    origin: 'Dataran Tinggi Gayo, Aceh Tengah (±1.200–1.600 mdpl)',
    process: 'Wine (fermentasi anaerob)',
    notes: 'Fruity seperti anggur, pahit rendah, manis dan asam cerah',
  },
  {
    id: 'puntang-fullwash', name: 'Arabika Fullwash Puntang', category: 'manual',
    desc: 'Juara rasa SCAA Expo Atlanta 2016 dari lereng Gunung Puntang. Bersih dan seimbang.',
    price: 35000, variants: SEDUH,
    origin: 'Gunung Puntang, Kab. Bandung',
    process: 'Fullwash',
    notes: 'Bersih dan seimbang, asam segar, manis menyenangkan',
  },
  {
    id: 'cikuray-semiwash', name: 'Arabika Semiwash Cikuray', category: 'manual',
    desc: 'Dari lereng Gunung Cikuray, Garut. Dikirim sampai ke New Zealand.',
    price: 35000, variants: SEDUH,
    origin: 'Gunung Cikuray, Garut (±2.821 mdpl)',
    process: 'Semiwash (giling basah)',
    notes: 'Body tebal, sentuhan rempah dan cokelat, asam lembut',
  },
];
