# Relasi Antar Tabel (Relationships)
## POS TOKO MBAH UTI

Dokumen ini memetakan relasi Foreign Key (FK) dan aturan kardinalitas di tingkat skema PostgreSQL.

### 1. One to One (1:1)
Digunakan pada data yang memiliki ekstensibilitas tunggal.
- **`sales` (1) ➔ `customer_debt` (0..1)**
  Satu invoice penjualan hanya bisa menjadi SATU data hutang pelanggan (jika tipe pembayarannya Kasbon).
  *Constraint:* Kolom `sales_id` di `customer_debt` di-set `UNIQUE`.
- **`sales` (1) ➔ `return` (0..1)**
  Satu invoice penjualan jika di-retur secara total, akan menghasilkan 1 record return header.

### 2. One to Many (1:N)
Sangat umum digunakan pada relasi Master ke Transaksi.
- **`users` (1) ➔ `sales` (N)**
  Seorang Kasir bisa melayani banyak struk penjualan.
- **`members` (1) ➔ `sales` (N)**
  Seorang Pelanggan loyal bisa melakukan transaksi berkali-kali.
- **`sales` (1) ➔ `sales_item` (N)**
  Satu keranjang transaksi (`sales`) pasti berisi banyak detail barang (`sales_item`). *Constraint:* `ON DELETE CASCADE` (Jika Header Invoice dihapus, detailnya otomatis terhapus).
- **`suppliers` (1) ➔ `purchase` (N)**
  Satu Supplier bisa memasok barang dalam beberapa Purchase Order (PO) yang berbeda.
- **`customer_debt` (1) ➔ `customer_debt_payment` (N)**
  Satu tagihan hutang bisa dicicil (dibayar) berkali-kali.

### 3. Many to One (N:1)
Kebalikan dari 1:N, berfokus pada sisi "Child".
- **`item_stock` (N) ➔ `categories` (1)**
  Banyak barang (Minyak, Beras) dapat dikelompokkan dalam satu kategori (Sembako).
- **`stock_movement` (N) ➔ `item_stock` (1)**
  Satu barang memiliki riwayat pergerakan stok (Keluar/Masuk) berkali-kali di tabel jurnal stok.

### Foreign Key Constraints Policy
- `ON DELETE RESTRICT`: Diterapkan pada `item_stock` ➔ `sales_item`. Barang yang sudah pernah terjual **TIDAK BOLEH** dihapus dari master data. (Solusinya adalah mengubah status barang menjadi `is_active = false`).
- `ON DELETE CASCADE`: Diterapkan pada Header ➔ Detail (contoh: `sales` ➔ `sales_item`).
