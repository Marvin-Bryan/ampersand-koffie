# PRD — Website Ampersand Koffie

**Versi:** 1.0 (draf untuk disetujui) · **Tanggal:** 20 Desember 2026

---

## 1. Latar Belakang & Tujuan

Ampersand Koffie adalah usaha penjualan kopi yang menerima pesanan. Saat ini belum ada website. Website dibuat agar pelanggan bisa:

1. Melihat menu dan harga dengan cepat dari HP.
2. Menyusun pesanan sendiri di website, lalu pesanan itu **diteruskan otomatis ke WhatsApp** pemilik dalam format rapi.
3. Mengenal tiga biji kopi manual brew lewat cerita asal-usulnya.

**Ukuran keberhasilan**
- Pelanggan bisa menyelesaikan pesanan dari buka website sampai WhatsApp terbuka dalam waktu kurang dari 1 menit.
- Pesanan yang masuk ke WhatsApp sudah lengkap (item, jumlah, varian, nama, cara ambil, waktu), jadi pemilik tidak perlu bertanya ulang.
- Website terasa sebagai bagian dari merek: warnanya sama dengan logo, dengan mode terang dan gelap.

**Bukan tujuan (fase 1)**
- Pembayaran online (QRIS/transfer otomatis), akun pelanggan, panel admin, dan stok.
- Penjualan biji kopi kemasan (bisa ditambahkan di fase 2).

**Hal yang harus dihindari**
- Pesanan yang sampai di WhatsApp berantakan atau kurang data.
- Tampilan yang tidak terasa seperti Ampersand Koffie, misalnya memakai warna di luar logo.
- Website lambat dibuka di HP dengan sinyal biasa.

---

## 2. Pengguna

- **Pelanggan harian:** datang dari Instagram atau WhatsApp, membuka di HP, dan ingin langsung pesan.
- **Pencinta kopi:** penasaran dengan manual brew dan ingin tahu asal biji kopinya.

---

## 3. Identitas Visual

Warna diambil langsung dari file logo.

| Token | Light mode (logo krem) | Dark mode (logo hitam) |
|---|---|---|
| Latar utama | Krem `#FEF2BD` | Hitam `#000000` |
| Permukaan/kartu | Putih `#FFFFFF` | Hitam terangkat `#111111`, garis putih tipis |
| Teks utama | Cokelat `#694828` | Putih `#FFFFFF` |
| Tombol utama | Latar cokelat `#694828`, teks krem | Latar putih, teks hitam |
| Aksen (harga, badge) | Cokelat `#694828` | Krem `#FEF2BD` (pemanis, diambil dari logo terang) |

- **Logo:** light mode memakai logo krem, dark mode memakai logo hitam-putih. Logo berganti otomatis mengikuti mode.
- **Ganti mode:** tombol ☀️/🌙 di header. Saat pertama dibuka, mode mengikuti pengaturan HP. Pilihan pelanggan disimpan di perangkatnya.
- **Gaya:** hangat dan santai, dengan sudut membulat dan garis tebal seperti goresan logo. Judul memakai font tulisan tangan yang mirip huruf di logo, misalnya *Patrick Hand* atau *Gochi Hand*. Teks isi memakai font sans yang mudah dibaca.
- **Gambar:** sementara memakai placeholder bergaya merek, yaitu kotak krem/cokelat dengan ikon cangkir atau biji kopi dan nama produk. Placeholder mudah diganti dengan foto asli.
- Kontras teks memenuhi standar keterbacaan (WCAG AA) di kedua mode.

---

## 4. Struktur Halaman

Website terdiri dari satu halaman panjang dengan navigasi ke tiap bagian, ditambah satu halaman cerita manual brew.

```
Header: logo · Menu · Manual Brew · Pesan · Lokasi · [☀️/🌙] · [Pesan Disini]
─────────────────────────────────────────────
1. Hero        logo besar + tagline + [Lihat Menu] [Pesan Disini]
2. Menu Utama  4 kartu kopi
3. Manual Brew 3 kartu biji kopi → "Baca ceritanya"
4. Form Pesan  keranjang + data pemesan → [Kirim ke WhatsApp]
5. Tentang & Lokasi  cerita singkat, jam buka, peta, Instagram
Footer: kontak WhatsApp, Instagram, alamat
Tombol melayang (HP): 🛒 jumlah item → buka form pesan
```

### 4.1 Tombol "Pesan Disini"
- Muncul di header, hero, dan footer.
- Berupa hyperlink langsung ke WhatsApp pemilik: `https://wa.me/62XXXXXXXXXX?text=Halo%20Ampersand%20Koffie,%20saya%20mau%20pesan`
- Nomor WhatsApp juga ditulis terlihat di footer, supaya pelanggan bisa menyimpan atau menyalinnya.

### 4.2 Menu Utama
Ada empat item. Tiap kartu berisi gambar placeholder, nama, deskripsi satu kalimat, harga, dan tombol **+ Tambah**.

| Menu | Deskripsi (usulan) | Pilihan |
|---|---|---|
| Latte | Espresso dan susu segar yang lembut | Panas / Es |
| Honey Latte | Latte dengan manis alami madu | Panas / Es |
| Kopi Susu | Kopi susu khas Ampersand, manis gurih | Es · Gula: normal / kurang |
| Americano | Espresso dan air, bersih dan ringan | Panas / Es |

Harga sementara memakai angka contoh dan harus diisi pemilik sebelum website diluncurkan.

### 4.3 Manual Brew (ditampilkan terpisah)
Bagian ini punya latar dan judul sendiri ("Manual Brew — Cerita di Balik Biji"), sehingga terlihat berbeda dari menu utama. Tiap kartu memuat nama biji, asal, proses, catatan rasa, harga, **+ Tambah**, dan tautan **Baca ceritanya** ke halaman cerita.

Pilihan seduh tiap manual brew: **V60 panas / Japanese iced**.

**Halaman cerita** (`manual-brew.html`) menampilkan satu bagian per biji dengan susunan: asal → kebun & petani → proses → rasa → kenapa kami memilihnya. Setiap cerita punya tombol "Pesan biji ini". Draf ceritanya ada di bagian 5.

### 4.4 Form Pesanan → WhatsApp
**Langkah pelanggan:**
1. Tekan **+ Tambah** di menu, lalu pilih varian. Item masuk ke keranjang.
2. Di bagian Pesan, pelanggan bisa mengubah jumlah (– / +), menghapus item, dan melihat total otomatis.
3. Pelanggan mengisi data:
   - Nama (wajib)
   - Cara ambil: **Ambil di tempat** / **Diantar** (wajib)
   - Alamat (wajib jika diantar)
   - Waktu ambil/antar (wajib): pilihan "Secepatnya" atau jam tertentu
   - Catatan (opsional)
4. Pelanggan menekan **Kirim ke WhatsApp**. WhatsApp terbuka dengan pesan siap kirim.

**Format pesan WhatsApp:**
```
Halo Ampersand Koffie! Saya mau pesan:

1. Latte (Es) x2 — Rp XX.000
2. Honey Latte (Panas) x1 — Rp XX.000
3. Manual Brew Puntang Fullwash (V60) x1 — Rp XX.000

Total: Rp XXX.000

Nama: Budi
Cara: Diantar
Alamat: Jl. ...
Waktu: 14.00
Catatan: Es dipisah ya

(Dikirim dari website Ampersand Koffie)
```

**Aturan:**
- Tombol kirim tidak aktif selama keranjang kosong atau ada data wajib yang belum diisi. Pesan kesalahan muncul di dekat kolom yang bermasalah.
- Keranjang tetap tersimpan meskipun halaman di-refresh.
- Total di website bersifat perkiraan. Ongkos kirim dikonfirmasi lewat WhatsApp, dan hal ini diberi keterangan kecil di form.
- Setelah pesanan dikirim, muncul pesan "Pesanan dibuka di WhatsApp — tinggal tekan kirim ya!" beserta tombol untuk mengosongkan keranjang.

### 4.5 Tentang & Lokasi
Bagian ini berisi cerita singkat tentang makna nama "&", yaitu kopi sebagai penghubung, jam buka, peta Google Maps, alamat, dan tautan Instagram. Semua isinya placeholder sampai pemilik memberikan data asli.

---

## 5. Cerita Manual Brew (draf konten)

> Fakta yang belum bisa diverifikasi ditandai ⚠️ dan perlu dikonfirmasi ke pemasok sebelum terbit.

### Arabika Wine Gayo — Dataran Tinggi Gayo, Aceh Tengah
**Asal.** Biji ini tumbuh di Dataran Tinggi Gayo, Aceh, di ketinggian sekitar 1.200–1.600 mdpl, di sekitar Danau Laut Tawar. Kopi Arabika Gayo sudah mendapat sertifikat Indikasi Geografis, salah satu yang pertama di Indonesia.

**Proses.** Petani hanya memetik ceri yang merah matang sempurna. Ceri lalu difermentasi secara anaerob dalam wadah tertutup sebelum dijemur. Lama fermentasinya bisa mingguan dan bergantung pada cuaca. Konon proses ini awalnya dianggap "gagal" karena aromanya terlalu kuat, sampai orang menyadari bahwa justru itulah daya tariknya.

**Rasa.** Aromanya fruity seperti anggur fermentasi, rasa pahitnya rendah, manis dan asamnya cerah, dan jejak rasa khas Gayo tetap terasa.

**Kenapa kami memilihnya.** Biji ini cocok untuk yang ingin merasakan sisi kopi yang belum pernah dicoba.

### Arabika Fullwash Puntang — Gunung Puntang, Kab. Bandung
**Asal.** Biji ini tumbuh di lereng Gunung Puntang, Kecamatan Cimaung/Banjaran, Kabupaten Bandung, dan termasuk keluarga Java Preanger yang sudah terkenal sejak zaman kolonial.

**Prestasi.** Pada SCAA Expo di Atlanta, Amerika Serikat, April 2016, kopi Gunung Puntang meraih **peringkat pertama kategori rasa** dengan skor cupping 86,25. Kopi ini juga memecahkan rekor harga lelang saat itu, sekitar USD 55/kg, dan menjadi kebanggaan petani Jawa Barat.

**Proses.** Biji diproses dengan cara fullwash. Kulit dan lendir buah dibersihkan seluruhnya sebelum biji dikeringkan, sehingga karakter asli biji tampil jernih.

**Rasa.** Rasanya bersih dan seimbang, dengan asam yang segar dan manis yang menyenangkan. ⚠️ Catatan rasa spesifik mengikuti cupping roaster.

**Kenapa kami memilihnya.** Biji ini adalah juara dari tanah Sunda dan bisa dinikmati di sini.

### Arabika Semiwash Cikuray — Gunung Cikuray, Garut
**Asal.** Biji ini tumbuh di lereng Gunung Cikuray, gunung tertinggi di Garut (sekitar 2.821 mdpl). Wilayahnya termasuk kawasan Java Preanger "Bandoeng Highland".

**Proses.** Biji diproses dengan cara semiwash (giling basah), proses khas Nusantara. Hasilnya adalah body yang tebal dan rasa yang hangat.

**Mendunia.** Biji dari kebun ini dikirim sampai ke **Selandia Baru (New Zealand)**. ⚠️ Sumber: informasi pemilik. Rincian pemasok atau eksportir sebaiknya dikonfirmasi.

**Rasa.** Body-nya tebal, ada sentuhan rempah dan cokelat, dan asamnya lembut. ⚠️ Catatan rasa mengikuti cupping roaster.

**Kenapa kami memilihnya.** Biji ini menjadi bukti bahwa kopi dari Garut layak dinikmati dunia, dan sekarang juga hadir di cangkir Anda.

**Rujukan riset:** [GNFI – Dari Gunung Puntang Berjaya di AS](https://www.goodnewsfromindonesia.id/2018/04/19/dari-gunung-puntang-berjaya-di-amerika-serikat) · [Tempo – Indonesian Coffees Sold Out in the US](https://en.tempo.co/amp/763870/indonesian-coffees-sold-out-in-the-united-states) · [Global Coffee Platform – SCAA 2016](https://www.globalcoffeeplatform.org/latest/2016/member-of-the-sustainable-coffee-platform-of-indonesia-wins-specialty-coffee-association-of-america-award/) · [Mongabay – Kopi Gunung Puntang](https://mongabay.co.id/2018/04/16/kopi-gunung-puntang-potensinya-sungguh-menjanjikan/) · [Medcom – Kopi Aceh Gayo Wine](https://www.medcom.id/rona/wisata-kuliner/5b2X8LMK-mengenal-cita-rasa-kopi-aceh-gayo-wine) · [GNFI – Mengenal Kopi Gayo](https://www.goodnewsfromindonesia.id/indonesiana/wisata/mengenal-kopi-gayo-ciri-khas-dan-manfaatnya-bagi-kesehatan)

---

## 6. Kebutuhan Teknis

| Hal | Keputusan |
|---|---|
| Teknologi | Website statis HTML + CSS + JavaScript murni, tanpa server dan database |
| Data menu | Satu file `menu.js` berisi nama, harga, varian, dan deskripsi. Pemilik cukup mengubah file ini |
| Pengaturan | Nomor WA, jam buka, alamat, dan link Instagram dikumpulkan di satu file konfigurasi |
| Pesanan | Disusun di browser, lalu dikirim lewat link `wa.me` dengan teks yang di-encode |
| Penyimpanan | `localStorage` untuk keranjang dan pilihan mode |
| Hosting | Gratis, misalnya Netlify, Vercel, atau GitHub Pages. Domain bisa ditambahkan nanti |
| Responsif | Diutamakan untuk HP (360px), dan tetap rapi di tablet serta desktop |
| Performa | Gambar dioptimalkan, font dimuat ringan, dan halaman terbuka cepat di 4G |
| SEO dasar | Judul, deskripsi, dan Open Graph, supaya link yang dibagikan di WA/IG tampil dengan logo |

---

## 7. Pendekatan yang Dipertimbangkan

1. **Website statis + kirim ke WhatsApp** *(dipilih)*. Gratis, cepat, dan bisa langsung dipakai. Kekurangannya, pembayaran dan riwayat pesanan tetap ditangani manual di WhatsApp.
2. **Toko online lengkap** dengan pembayaran QRIS, admin, dan database. Lebih otomatis, tetapi butuh biaya server dan payment gateway serta waktu pengerjaan yang jauh lebih lama. Pendekatan ini disimpan untuk fase 2.
3. **Platform jadi** seperti katalog WA Business atau Linktree. Paling mudah, tetapi tampilan tidak bisa mengikuti merek dan tidak ada cerita manual brew.

---

## 8. Yang Perlu Disiapkan Pemilik

- [ ] Nomor WhatsApp untuk menerima pesanan
- [ ] Harga keempat menu utama dan ketiga manual brew
- [ ] Alamat, jam buka, link Instagram, dan titik Google Maps
- [ ] Konfirmasi: apakah melayani antar, dan area mana saja
- [ ] Konfirmasi cerita ⚠️ (catatan rasa dan detail pengiriman ke New Zealand)
- [ ] File logo resolusi tinggi, sebaiknya PNG transparan atau SVG
- [ ] (Nanti) foto produk untuk mengganti placeholder

## 9. Fase 2 (usulan, belum dikerjakan)
- Penjualan biji kopi kemasan (200 g / 500 g), dengan pilihan biji utuh atau giling
- Pembayaran QRIS otomatis
- Halaman admin untuk mengubah menu tanpa menyunting file
- Promo atau menu musiman
