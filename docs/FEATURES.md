# Features List
## POS TOKO MBAH UTI

Sistem ini terdiri dari 14 Modul utama:

### 1. Dashboard
- Ringkasan statistik (Pendapatan Hari Ini, Hutang Belum Dibayar, Stok Menipis).
- Grafik Penjualan Harian/Bulanan.
- Pintasan ke fitur kasir atau notifikasi darurat.

### 2. Kasir (POS)
- Transaksi offline/online.
- Pencarian barang dengan nama / barcode (kamera scanner atau perangkat scanner).
- Pengaturan diskon, pajak, dan split payment.
- Cetak struk Bluetooth Thermal / PDF.

### 3. Inventory
- Manajemen master barang (Nama, Kategori, Harga Beli, Harga Jual).
- Tracking stok barang (Stok fisik, Stok limit/menipis).
- Monitoring tanggal kedaluwarsa (Expired Date).
- Stock Opname (Penyesuaian stok manual).

### 4. Supplier
- Data master supplier.
- Histori transaksi dengan supplier.
- Monitoring tagihan dari supplier yang belum dibayar.

### 5. Member
- Data pelanggan tetap.
- Histori belanja per member.
- Sistem Poin atau Diskon khusus Member.

### 6. Hutang Pelanggan
- Pencatatan transaksi Kasbon/Hutang.
- Rekapitulasi pembayaran angsuran hutang pelanggan.
- Notifikasi H-1 Jatuh Tempo.

### 7. Pembelian (Purchase)
- Form PO (Purchase Order) ke Supplier.
- Pencatatan penerimaan barang di Gudang.
- Update stok masuk otomatis.

### 8. Pengeluaran (Expense)
- Pencatatan pengeluaran operasional toko (Listrik, Gaji, ATK, Kebersihan).
- Kategori pengeluaran.

### 9. Cash Flow
- Laporan arus kas (Uang Masuk vs Uang Keluar).
- Saldo Kas Harian.
- Histori mutasi kas (Penjualan + Pembayaran Hutang - Pembelian - Pengeluaran).

### 10. Laporan (Reports)
- Laporan Penjualan (Harian, Bulanan, Produk Terlaris).
- Laporan Laba/Rugi Bersih.
- Laporan Hutang & Piutang.
- Laporan Stok Keluar Masuk.

### 11. Notifikasi
- Push Notif & In-App Alerts.
- Peringatan: Stok menipis, barang expired (H-90), penagihan supplier (H-1), hutang pelanggan (H-1).

### 12. User Management
- CRUD data user / karyawan.
- Pengaturan Role (Owner, Admin, Kasir, Gudang).
- Blokir akses / Reset Password.

### 13. Settings
- Konfigurasi Informasi Toko (Nama, Alamat, Logo, Teks Struk).
- Konfigurasi Pajak (PPN).
- Backup Manual Data SQL.

### 14. Multi Cabang (Coming Soon)
- Persiapan arsitektur (Setiap transaksi/inventory memiliki `branch_id`).
- Laporan konsolidasi antar cabang.
- Mutasi barang antar cabang.
