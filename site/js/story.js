// Halaman cerita manual brew: hanya tema dan konfigurasi bersama (tanpa menu/keranjang).
import { initTheme } from './theme.js';
import { applyConfig } from './site.js';
import { CONFIG } from './config.js';

initTheme();
applyConfig(CONFIG);
