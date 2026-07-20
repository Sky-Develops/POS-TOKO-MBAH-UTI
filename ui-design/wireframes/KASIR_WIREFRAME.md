# KASIR (POS) WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Layar tempur utama untuk transaksi penjualan. Didesain ultra-cepat, minim klik, dan bisa dengan satu tangan (mobile).

### 1. Komponen Tampil
- **Search Bar (Fixed Top):** Lebar penuh, dengan Ikon Barcode di kanan.
- **Kategori Filter (Pills):** Chips (Semua, Sembako, Rokok, Minuman).
- **Katalog Produk (Grid/List):** 
  - Tiap item: Nama, Harga Jual, Sisa Stok, Button/Plus Icon di pinggir.
- **Floating Cart Area (Sticky Bottom):**
  - Teks: "X Barang di Keranjang"
  - Subtotal: "Rp 150.000"
  - Tombol Besar: "BAYAR" (Warna Primary).
- **Payment Drawer (Tersembunyi):**
  - Bottom sheet yang ditarik dari bawah saat klik "BAYAR".
  - Toggle Metode: TUNAI / KASBON / TRANSFER.
  - Input Nominal Uang (Menggunakan native Number Pad).
  - List Prediksi Uang Pas (Chips: Rp150.000, Rp200.000).
  - Rincian Kembalian.
  - Tombol: "SELESAIKAN".

### 2. User Action
- **Flow Utama:** 
  1. Scan barcode (otomatis menambah +1 ke cart) ATAU tap tombol (+) di katalog.
  2. Tap Floating Area "BAYAR".
  3. Tap Nominal Uang Pas -> Tap "SELESAIKAN".
- **Flow Edit Keranjang:** Tap bagian kiri Floating Cart -> Muncul list barang -> Kasir menekan (+) atau (-) untuk ubah Qty, atau geser (Swipe) untuk hapus barang.

### 3. Behavioral States
- **Empty State:** Keranjang 0, tombol BAYAR mati (Disabled). Katalog kosong jika Search tidak ketemu.
- **Loading State:** Skeleton katalog saat pindah Kategori.
- **Offline State:**
  - Tetap berfungsi penuh.
  - Ikon Cloud ada tanda (X) abu-abu di pojok. Tombol "BAYAR" mengubah status transaksi jadi *Pending Sync* di latar belakang.

### 4. Layout
- **Mobile Layout:** 1 Kolom panjang. Search di atas. Keranjang Sticky/Floating menempel terus di bawah (di atas area Bottom Navigation).
- **Desktop Layout:** 
  - Belah layar 70% : 30%.
  - Kiri (70%): Search Bar dan Grid Produk 4 kolom.
  - Kanan (30%): Rincian Keranjang (List item, qty, total) *always open* + Tombol BAYAR menempel di pojok kanan bawah.
