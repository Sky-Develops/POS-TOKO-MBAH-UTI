# Wireframe Documentation
## POS TOKO MBAH UTI

Dokumen ini memetakan arsitektur ruang tata letak tekstual (Text-based Wireframe) untuk layar-layar krusial. Ini akan digambar ulang menggunakan Figma di fase selanjutnya.

---

### 1. Layar Login
- **Orientasi:** Tengah layar (Centered Container).
- **Header:** Logo Toko (Placeholder Icon Store) + "POS TOKO MBAH UTI".
- **Form:** 
  - Input Username (Icon User).
  - Input Password (Icon Lock, toggle mata hide/show).
- **Action:** Button "Masuk" (Lebar penuh / `w-full`).
- **Footer:** Teks versi aplikasi (V1.0.0).

### 2. Layar Dashboard (Home)
- **Header:** Tulisan "Ringkasan Hari Ini", Profil.
- **Grid Atas (Card Ringkasan - Horizontal Scroll di Mobile):**
  1. Penghasilan Kotor Hari Ini (Gross Sales).
  2. Penghasilan Bersih (Net Profit - *Dihidden untuk role Kasir*).
  3. Total Transaksi.
- **Section Peringatan Darurat (List Card UI Merah/Kuning):**
  - Card 1: Stok Menipis (Ada X barang).
  - Card 2: Barang Expired < 3 Bulan (Ada Y barang).
- **Section Keuangan (List Card UI Biru):**
  - Hutang Pelanggan Belum Lunas (Total Rp).
  - Tagihan Supplier Jatuh Tempo (Total Rp).
- **Grafik:** Bar Chart mini "Penjualan 7 Hari Terakhir".

### 3. Layar Kasir (POS) - *MOBILE OPTIMIZED*
- **Header:** Search Bar lebar (Ikon Barcode di kanan). "Cari Barang / Scan".
- **Kategori Pills:** Swipe horizontal di bawah Search (Semua, Sembako, Minuman, Rokok).
- **List Barang:** Grid 2 kolom (atau 1 kolom List). Tiap item punya Nama, Harga, dan Box Add-to-Cart (+) melayang.
- **Bottom Keranjang (Sticky):**
  - Merupakan area melayang di bawah layar (mengalahkan Bottom Navigation utama).
  - Info: Jumlah Item (X) | Subtotal (Rp Y).
  - Tombol: "BAYAR".
- **Drawer Pembayaran (Muncul saat klik BAYAR):**
  - Bottom sheet naik ke atas setengah layar.
  - Tipe Bayar (Tab): Tunai, Kasbon, Transfer.
  - Input Uang Pas / Diterima (Keypad custom jika perlu, atau input number biasa).
  - Rincian Kembalian.
  - Tombol "SELESAIKAN" (Besar, warna Hijau/Indigo).

### 4. Layar Inventory
- **Header:** Title "Inventaris", Tombol (+) Tambah Barang.
- **Filter Bar:** Search Bar, Filter Kategori.
- **List (Card Based di Mobile):** Menampilkan Foto placeholder (jika ada), Nama, Kategori, Harga Jual, dan Label STOK (Warna Merah jika < min_stock).

### 5. Layar Supplier
- **List:** Nama Supplier, Kontak, Badge Status (Punya tagihan / Aman).

### 6. Layar Member
- **List:** Nama, Nomor HP, Badge Poin (⭐ 150 Pts).
- Tap member membuka Drawer Riwayat.

### 7. Layar Hutang (Kasbon)
- **Tabs:** BELUM LUNAS | LUNAS.
- **Card Item:** Nama Member, Tanggal Jatuh Tempo (Merah jika lewat), Sisa Hutang Rp.
- **Action:** Tombol "Bayar Cicilan".

### 8. Layar Pembelian (PO)
- **Header:** "Purchase Order", Fab (+).
- **Card Item:** No PO, Nama Supplier, Total Rp, Status (Draft / Diterima).
- Jika status Draft, diklik membuka form "Penerimaan Fisik" ke gudang.

### 9. Layar Laporan
- **Dropdown Filter:** Harian, Mingguan, Bulanan. Date Range Picker.
- **Tab Layout:** Penjualan | Laba Rugi | Arus Kas.
- **Tampilan:** Data agregat angka tebal, dan tombol "Cetak PDF" / "Export Excel".

### 10. Layar Notifikasi
- **List Alert:** Icon lonceng/peringatan, Pesan Text, Timestamp (e.g. "10 menit yang lalu"). Bold jika *unread*. Background slightly blueish.

### 11. Layar Pengaturan
- **List Menu Kategori (Vertical):**
  - Profil Toko (Ganti Nama, Alamat, Pajak).
  - Struk Printer (Pairing Bluetooth).
  - Kelola Pengguna (Admin Only).
  - Backup Database (Tombol Merah).
  - Logout.
