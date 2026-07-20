# PURCHASE (PEMBELIAN) WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Mengelola pemesanan dan penerimaan stok barang dari Supplier.

### 1. Komponen Tampil
- **Header:** "Pembelian (Restock)".
- **FAB (Floating Button):** "Buat Order (PO) Baru".
- **List Transaksi Pembelian:**
  - Tiap Baris: No PO, Nama Supplier, Tanggal, Grand Total, Status (Badge Kuning: Draft/Dikirim, Badge Hijau: Selesai/Diterima).
- **Form Pembuatan PO (Full Page / Modal Lebar):**
  - Dropdown Supplier.
  - List Barang (Search & Tambah layaknya Keranjang Kasir, bedanya adalah harga diisi **Harga Beli/Modal**).
  - Info Pembayaran: LUNAS / TEMPO (Jika tempo, muncul *Date Picker* Jatuh Tempo).
  - Tombol "SIMPAN DRAFT" & "TERIMA BARANG FISIK" (Goods Receipt).

### 2. User Action
- Gudang membuat PO saat merencanakan belanja barang.
- Saat sales supplier datang bawa barang, Gudang mengklik nota PO, lalu klik "Terima Barang Fisik" -> Stok otomatis merubah `current_stock` di Inventory.

### 3. Behavioral States
- **Empty State:** Belum ada histori pembelian.
- **Offline State:** Gudang dilarang membuat PO atau Menerima Barang secara Offline. (Harus Online agar sinkronisasi master stok terjamin).

### 4. Layout
- **Desktop First Focus:** Form ini banyak memasukkan input angka (harga beli, qty, dll). Direkomendasikan menggunakan tampilan *Tablet/Desktop* untuk kemudahan. Di Mobile, tampilannya dipotong jadi *Multi-step Form* (Pilih Supplier dulu -> Lanjut Input Barang -> Lanjut Simpan).
