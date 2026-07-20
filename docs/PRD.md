# Product Requirements Document (PRD)
## POS TOKO MBAH UTI

### 1. Product Vision
Membangun sistem Point of Sale (POS) enterprise modern untuk "Toko Mbah Uti" yang beroperasi dengan cepat, stabil (Offline First), serta memiliki arsitektur yang modular (Clean Architecture) untuk mendukung skalabilitas tinggi dan kebutuhan bisnis jangka panjang.

### 2. Product Goals
- Mempercepat proses transaksi kasir dengan antarmuka yang sangat responsif di perangkat mobile.
- Memastikan tidak ada kehilangan data transaksi saat koneksi internet terputus.
- Menyediakan pelaporan komprehensif (Keuangan, Stok, Laba-Rugi) secara real-time.
- Siap digunakan untuk banyak toko secara terpusat (Multi Cabang - Coming Soon).

### 3. Business Goals
- Meningkatkan efisiensi manajemen stok (Inventory).
- Mempermudah tracking hutang pelanggan dan piutang/pengeluaran toko.
- Memantau arus kas (Cash Flow) harian secara akurat.

### 4. User Persona & Roles
- **Owner (Pemilik):** Mengakses seluruh modul, melihat performa seluruh toko, laba rugi, dan mengambil keputusan bisnis (Dashboard komprehensif).
- **Admin:** Membantu owner mengatur operasional, supplier, stok, hutang, laporan (tidak bisa menghapus data krusial).
- **Kasir:** Fokus utama pada transaksi di front-end (POS), pencarian barang, split payment, dan sinkronisasi saat offline.
- **Gudang (Warehouse):** Fokus pada penerimaan barang dari supplier, update stok masuk/keluar, dan monitoring barang expired.

### 5. User Stories
- Sebagai Kasir, saya ingin tetap bisa melayani pelanggan meski internet toko mati mendadak.
- Sebagai Owner, saya ingin memantau laba bersih harian di HP saya kapanpun dan dimanapun.
- Sebagai Gudang, saya ingin mendapat peringatan otomatis jika ada barang yang akan expired dalam 3 bulan.
- Sebagai Admin, saya ingin bisa menagih hutang pelanggan yang sudah jatuh tempo dengan mudah.

### 6. Functional Scope (14 Modules)
1. Dashboard
2. Kasir (POS)
3. Inventory
4. Supplier
5. Member
6. Hutang Pelanggan
7. Pembelian (Purchase)
8. Pengeluaran (Expense)
9. Cash Flow
10. Laporan (Reports)
11. Notifikasi
12. User Management
13. Settings
14. Multi Cabang (Coming Soon)

### 7. Non-Functional Requirements
- **Offline First:** Transaksi disimpan secara lokal di device saat internet putus, lalu sinkronisasi otomatis ketika terhubung (PWA + Local Storage).
- **Mobile First Design:** Prioritas desain untuk UI pada resolusi Android & iPhone (320px - 412px).
- **Security & Performance:** Respon cepat di bawah 200ms, menggunakan Spring Security + JWT untuk otorisasi akses role yang sangat spesifik.

### 8. Success Metrics
- 0% kegagalan simpan data saat mode offline.
- Cepatnya proses navigasi antar menu menggunakan Bottom Navigation Bar.
- Laporan real-time akurat dalam waktu kurang dari 5 detik saat direquest oleh Owner.
