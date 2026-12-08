# LokaMart Fashion 🛍️

Website toko fashion online (e-commerce) yang dibuat dengan **React + TypeScript + Vite + Tailwind CSS**.
Semua data (produk, keranjang, pesanan, akun) disimpan di **browser (localStorage)**, jadi tidak perlu backend atau database.

---

## 🚀 Cara Menjalankan

```bash
npm install      # install dependency (cukup sekali)
npm run dev      # jalankan di mode development → buka http://localhost:5173
npm run build    # build untuk production (hasil di folder dist/)
npm run preview  # coba hasil build
```

---

## 🧭 Daftar Menu & Fungsinya

### 1. Navbar (menu atas)

| Bagian | Fungsi |
| --- | --- |
| **Bar promo (paling atas)** | Info promo gratis ongkir & diskon. Klik kode `LOKAMART15` untuk menyalinnya. |
| **Logo LokaMart** | Kembali ke Beranda. |
| **Kategori** | Dropdown 6 kategori: Atasan & Kemeja, Outerwear & Jaket, Bawahan & Denim, Sepatu, Tas, Aksesoris. |
| **Kolom pencarian** | Cari produk berdasarkan nama. Muncul hasil cepat saat mengetik, tekan Enter untuk lihat semua hasil di Katalog. |
| **Flash Sale / Lacak Pesanan** | Pintasan ke produk promo dan ke riwayat pesanan. |
| **ID / EN** | Ganti bahasa website (Indonesia / Inggris). |
| **Ikon keranjang** | Membuka panel keranjang kecil dari samping (lihat isi, subtotal, lanjut checkout). |
| **Masuk / Akun Saya** | Halaman login, atau ke Profil jika sudah login. |

### 2. Beranda — `/`
Halaman utama toko:
- **Slider banner** promo yang berganti otomatis.
- **Keunggulan toko** (produk original, gratis ongkir, pembayaran lengkap, garansi retur).
- **Kategori Populer** → klik untuk langsung ke katalog kategori tersebut.
- **Flash Sale Hari Ini** dengan hitung mundur waktu.
- **Rekomendasi Untukmu** dengan tab filter per kategori.
- **Voucher & Promo** → tombol *Salin Kode* untuk dipakai di Keranjang/Checkout.

### 3. Katalog — `/katalog`
Daftar semua produk, dilengkapi:
- **Urutkan**: Paling Sesuai, Terlaris, Harga Terendah, Harga Tertinggi, Rating Tertinggi.
- **Filter**: kategori, rentang harga, rating minimum, hanya yang diskon, hanya yang gratis ongkir.
- **Chip filter aktif** + tombol *Reset Semua Filter*.
- Bisa dibuka lewat URL, contoh: `/katalog?kategori=sepatu`, `/katalog?q=denim`, `/katalog?promo=flashsale`.

### 4. Detail Produk — `/produk/:slug`
- Galeri foto, harga, diskon, rating, jumlah terjual.
- **Pilih varian** (ukuran / warna) dan **jumlah**, plus catatan untuk penjual.
- **+ Keranjang** atau **Beli Langsung** (langsung ke checkout).
- **Simpan Wishlist** dan **Bagikan** (salin link produk).
- Tab **Detail & Spesifikasi**, **Ulasan** (bisa menulis ulasan + bintang), dan **Info Toko**.
- **Produk Serupa** di bagian bawah.

### 5. Keranjang — `/keranjang`
- Centang produk yang mau dibeli (atau *Pilih Semua*), ubah jumlah, tulis catatan, hapus produk.
- **Masukkan kode voucher** (lihat daftar voucher di bawah).
- **Ringkasan Belanja** lalu tombol **Checkout**.

### 6. Checkout — `/checkout`
- **Alamat pengiriman**: pilih alamat tersimpan atau tambah alamat baru.
- **Kurir**: Reguler (JNE/J&T), Express (SiCepat), Same Day (GoSend/Grab).
- **Asuransi pengiriman** (opsional).
- **Metode pembayaran**: Virtual Account (BCA, Mandiri, BNI, BRI), QRIS, GoPay, OVO, DANA, COD.
  COD hanya bisa untuk total maksimal Rp2.000.000.
- **Ringkasan tagihan** (ongkir, diskon, biaya layanan, voucher) → **Bayar Sekarang**.

### 7. Halaman Pembayaran / Detail Pesanan — `/pesanan/:orderId`
- Menampilkan nomor invoice, batas waktu bayar, total tagihan.
- Kode **QRIS** atau **nomor Virtual Account** (bisa disalin).
- Tombol **Simulasikan Pembayaran Berhasil** → status berubah jadi *Diproses*.
- **Status pengiriman**: *Simulasikan Dikirim* → *Konfirmasi Pesanan Diterima*.
- Rincian produk dan alamat pengiriman.

> Alur status pesanan: **Menunggu Pembayaran → Diproses → Dikirim → Selesai**

### 8. Profil — `/profil`
Harus login terlebih dahulu. Berisi 4 tab:

| Tab | Fungsi |
| --- | --- |
| **Riwayat Pesanan** | Semua transaksi, filter per status, *Bayar Sekarang*, *Lacak & Detail*, *Beli Lagi*. |
| **Wishlist Saya** | Produk yang disimpan dari halaman detail. |
| **Daftar Alamat** | Tambah alamat & atur *Alamat Utama*. |
| **Biodata Diri** | Ubah nama, email, dan nomor HP. |

Ada juga tombol **Reset Data** (mengembalikan keranjang, alamat, dan pesanan ke kondisi awal) dan **Keluar Akun**.

### 9. Masuk / Daftar — `/masuk`
- Tab **Masuk** dan **Daftar Akun** (nama, email, kata sandi min. 6 karakter).
- Tombol **Masuk Cepat** memakai akun contoh *Budi Santoso* yang sudah punya alamat & riwayat pesanan.

### 10. Footer (menu bawah)
- Logo metode pembayaran & partner pengiriman yang bergerak.
- Form **Newsletter** (berlangganan email promo).
- Keunggulan toko, link cepat (Semua Produk, Flash Sale, Keranjang, Pesanan, Wishlist), kontak Customer Care, sosial media, dan tombol **kembali ke atas**.

---

## 🎟️ Kode Voucher yang Tersedia

| Kode | Keterangan |
| --- | --- |
| `LOKAMART15` | Diskon 15% (maks. Rp150.000), min. belanja Rp200.000 |
| `ONGKIRFREE` | Potongan ongkir s.d. Rp25.000, min. belanja Rp100.000 |
| `NEWUSER50` | Potongan langsung Rp50.000, min. belanja Rp300.000 |

---

## 🗂️ Struktur Folder

```
src/
├── components/   # Komponen umum: Navbar, Footer, CartDrawer, ProductCard, Toast, dll.
├── context/      # StoreContext (keranjang, akun, pesanan) & LanguageContext (ID/EN)
├── data/         # Data produk, kategori, voucher, kurir & metode pembayaran
├── i18n/         # Semua teks website dalam Bahasa Indonesia & Inggris
├── pages/        # Halaman: Home, Catalog, ProductDetail, Cart, Checkout, OrderPayment, Profile, Auth
├── types/        # Tipe data TypeScript
├── utils/        # Fungsi bantu (format Rupiah, dll.)
├── App.tsx       # Daftar route / halaman
└── index.css     # Style global & warna tema
```

### Tips mengubah
- **Ganti teks** → edit `src/i18n/translations.ts`.
- **Tambah / ubah produk** → edit `src/data/products.ts`.
- **Tambah voucher** → edit `src/data/vouchers.ts`.
- **Ganti warna tema** → edit blok `--color-emerald-*` di `src/index.css` (saat ini diarahkan ke warna cyan).
- **Data tersimpan aneh / mau mulai dari awal** → klik *Reset Data* di halaman Profil, atau hapus localStorage `lokamart_fashion_v3` di browser.
