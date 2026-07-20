# Archive Strategy
## POS TOKO MBAH UTI

Sesuai dengan Golden Rule: **"JANGAN HAPUS TRANSAKSI"**, sistem menggunakan strategi Archive dan Soft Delete.

### 1. Data Master (Soft Delete)
Jika Master Barang/Supplier salah input atau tidak dipakai lagi, data **TIDAK BOLEH di-`DELETE`** secara SQL, karena akan merusak riwayat `sales_item` jika `ON DELETE CASCADE` aktif, atau menyebabkan query error jika `RESTRICT` aktif.
- **Implementasi:** Kolom `is_active` atau `is_deleted` bernilai Boolean.
- **Contoh:** Barang "Minyak Goreng A" sudah discontinue. Gudang mengklik "Hapus". Di sisi backend, yang terjadi adalah `UPDATE item_stock SET is_deleted = true WHERE id = ?`. Barang tersebut akan hilang dari UI Kasir, tapi struk bulan lalu tetap aman.

### 2. Data Transaksional (Data Aktif vs Data Arsip)
Transaksi harian bisa membengkak menjadi jutaan baris per tahun. Kita mengelolanya dengan strategi **Table Partitioning (PostgreSQL)** atau skema Archive.

#### A. Data Aktif (Current Data)
- Definisi: Transaksi Penjualan, Pembelian, Hutang dalam kurun waktu **2 Tahun Terakhir**.
- Penyimpanan: Berada di tabel utama (e.g. `sales`, `sales_item`).
- Performa: Sangat cepat karena diakses untuk laporan bulanan.

#### B. Data Arsip (Historical Data)
- Definisi: Transaksi di atas 2 Tahun.
- Implementasi (Rekomendasi): Menggunakan fitur **PostgreSQL Declarative Partitioning**.
  - Tabel `sales` akan di-setup partisi berdasarkan rentang waktu. Contoh: `sales_2023`, `sales_2024`, `sales_2025`.
  - Aplikasi (Spring Boot) tidak perlu tahu ada partisi. Ia tetap SELECT ke `sales`. PostgreSQL engine yang akan meroute-nya secara efisien.
- Cara Manual (Jika partisi dihindari): Dibuat cron job tahunan yang memindahkan data dari tabel `sales` ke tabel `sales_archive_log`, lalu menghapus data di tabel `sales` aslinya.

### 3. Backup & Restore
- **Backup Harian:** Menggunakan `pg_dump` ke MinIO/S3 (seperti dibahas di Notification).
- **Restore Plan:** Disediakan script bash recovery yang dapat membuat instance database baru dan me-restore file `.sql.gz` apabila server fisik rusak/terkena ransomware.
