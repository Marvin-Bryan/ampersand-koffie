# Website Ampersand Koffie

Website statis (HTML, CSS, dan JavaScript biasa, tanpa build). Pelanggan memilih menu, lalu pesanan dikirim lewat WhatsApp.

## Struktur singkat

- `index.html`: halaman utama (menu, manual brew, keranjang, lokasi)
- `manual-brew.html`: halaman cerita tiga biji manual brew
- `js/config.js`: pengaturan usaha
- `js/menu.js`: daftar menu dan harga
- `assets/`: logo dan gambar
- `tests/`: tes otomatis untuk logika pesanan

## Mengubah pengaturan: `js/config.js`

Buka `js/config.js` dan ganti nilainya:

| Kolom | Isi |
| --- | --- |
| `waNumber` | Nomor WhatsApp dengan awalan 62, tanpa `+`, spasi, atau `0` di depan. Contoh: `6281234567890` |
| `address` | Alamat usaha |
| `hours` | Jam buka |
| `instagram` | Tautan lengkap Instagram, contoh `https://instagram.com/akunanda` |
| `mapsEmbedUrl` | Alamat embed Google Maps. Buka Google Maps, pilih Bagikan, Sematkan peta, lalu salin isi `src="..."` dari kode iframe. Kosongkan jika belum ada |

Semua tombol "Pesan Disini", nomor di footer, alamat, dan jam buka akan ikut berubah.

> Catatan: nomor WhatsApp, alamat, dan jam buka bawaan hanya contoh. Ganti sebelum website diluncurkan.

## Mengubah menu dan harga: `js/menu.js`

Setiap menu adalah satu blok di dalam daftar. Ubah `name`, `price` (angka tanpa titik, misalnya `25000`), atau deskripsinya. Untuk menambah menu, salin satu blok lalu beri `id` baru yang unik (huruf kecil dan tanda hubung). Untuk manual brew, `id` harus sama dengan `id` bagian di `manual-brew.html` agar tautan "Baca ceritanya" tetap berfungsi.

Setelah mengubah menu, jalankan tes (lihat di bawah).

## Mengganti gambar placeholder

Gambar produk saat ini masih berupa kotak placeholder. Pada kartu menu di `index.html`, kotak ini tidak ditulis di HTML, tetapi dibuat oleh `js/app.js` lewat pemanggilan `el('div', { class: 'placeholder-img', … })` di fungsi `renderCard`. Untuk menggantinya:

1. Simpan foto di folder `assets/` (disarankan WebP atau JPG, rasio 4:3, lebar sekitar 800 px).
2. Kartu menu (`index.html`): ubah pemanggilan `el('div', { class: 'placeholder-img', … })` di `js/app.js` menjadi `el('img', { src: 'assets/nama-foto.webp', alt: 'Deskripsi foto', loading: 'lazy' })`. Cerita biji (`manual-brew.html`): ganti elemen `<div class="placeholder-img">...</div>` di HTML dengan `<img src="assets/nama-foto.webp" alt="Deskripsi foto" loading="lazy">`.
3. Jika ukuran gambar tidak pas, atur lewat CSS di `css/style.css`.

Logo ada di `assets/logo-light.webp` (mode terang) dan `assets/logo-dark.webp` (mode gelap). Ganti file dengan nama yang sama untuk memperbarui logo.

## Melihat hasil di komputer sendiri

Website memakai ES module, jadi tidak bisa dibuka langsung dengan klik dua kali (`file://`). Jalankan server lokal:

```bash
cd site
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000> di browser. Hentikan server dengan `Ctrl+C`.

## Menjalankan tes

Butuh Node.js 18 atau lebih baru.

```bash
cd site
npm test
```

## Meluncurkan (deploy)

**Netlify (paling mudah)**
1. Buka <https://app.netlify.com/drop>.
2. Seret folder `site` ke halaman tersebut. Website langsung online dengan alamat `*.netlify.app`.
3. Untuk memperbarui, seret ulang folder `site` ke situs yang sama (tab Deploys).

**GitHub Pages**
1. Unggah isi folder `site` ke repositori GitHub (atau atur Pages agar memakai folder tersebut).
2. Di repositori, buka Settings, Pages, pilih branch dan folder sumber, lalu Save.
3. Website tersedia di `https://<username>.github.io/<repositori>/`.

Domain sendiri bisa dihubungkan lewat pengaturan Domain di Netlify atau Custom domain di GitHub Pages.

## Sebelum terbit: cek dengan pemasok

Cerita manual brew di `manual-brew.html` memuat komentar HTML `VERIFIKASI PEMILIK` pada hal yang perlu dikonfirmasi (catatan rasa mengikuti cupping roaster, dan informasi pengiriman ke Selandia Baru). Periksa lalu hapus komentarnya setelah terkonfirmasi.
