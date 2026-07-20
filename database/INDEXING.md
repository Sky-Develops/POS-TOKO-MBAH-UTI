# Strategi Indexing
## POS TOKO MBAH UTI

Untuk menjamin performa (response time < 200ms) saat database mencapai jutaan baris (setelah bertahun-tahun beroperasi), PostgreSQL memerlukan arsitektur Indexing yang spesifik.

### 1. B-Tree Index (Pencarian Eksak & Range)
Sangat diutamakan untuk pencarian barcode, rentang tanggal laporan, dan filtering.

| Tabel | Kolom | Tipe Index | Keterangan / Tujuan |
| :--- | :--- | :--- | :--- |
| `item_stock` | `barcode` | B-Tree (UNIQUE) | Mempercepat pencarian kasir saat nge-scan barcode (Tingkat eksekusi tinggi per detik). |
| `item_stock` | `name` | B-Tree | Pencarian manual nama barang via textbox (Gunakan metode `ILIKE` atau Full Text Search jika perlu). |
| `sales` | `created_at` | B-Tree | Sangat vital untuk query "Laporan Penjualan Harian/Bulanan" berdasarkan rentang waktu. |
| `sales` | `invoice_no` | B-Tree (UNIQUE) | Pencarian struk cepat saat pelanggan ingin meretur barang. |
| `cash_flow` | `transaction_date` | B-Tree | Untuk pembuatan laporan Laba Rugi akhir bulan yang sangat cepat. |
| `item_expiration`| `expired_date` | B-Tree | Agar *Cron Job* harian cepat memfilter batch barang mana yang selisihnya < 90 hari dari NOW(). |

### 2. Composite Index (Pencarian Ganda)
Digunakan ketika sebuah query sering kali melibatkan dua kolom secara bersamaan (Mendukung Multi-Cabang).
- `CREATE INDEX idx_sales_branch_date ON sales(store_id, created_at);`
  - *Alasan:* Owner sering meminta "Berapa penjualan di Toko A pada bulan Januari?". Index ini akan memotong table scan secara signifikan.
- `CREATE INDEX idx_debt_member_status ON customer_debt(member_id, status);`
  - *Alasan:* Mencari hutang seorang pelanggan yang "BELUM LUNAS".

### 3. Hash Index
Digunakan HANYA untuk operasi _equality check_ (sama persis `=`) dengan nilai string unik. Namun secara umum di PostgreSQL modern, **B-Tree** lebih direkomendasikan daripada Hash Index untuk hal ini, sehingga kita akan tetap menggunakan B-Tree untuk hal seperti `device_id` atau `transaction_uuid`.

### Catatan
JANGAN membuat index di semua kolom. Setiap insert/update akan menjadi lambat jika tabel tersebut *Over-indexed*, terutama pada tabel transaksional (`sales_item`) yang ditulis sangat sering selama offline sync.
