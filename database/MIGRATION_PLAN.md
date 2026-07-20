# Migration Plan
## POS TOKO MBAH UTI

Implementasi skema database tidak boleh dieksekusi acak. Kita akan menggunakan **Flyway** atau **Liquibase** di Spring Boot. Urutan eksekusi script SQL (`V1__...`, `V2__...`) sangat penting agar tidak terjadi error relasi `Foreign Key`.

### Fase 1: Entitas Mandiri (Tanpa Foreign Key)
Script `V1__init_independent_tables.sql`
- `roles`
- `categories`
- `suppliers`
- `payment_method`
- `settings` / `store_profile`

### Fase 2: Master Data dengan Foreign Key ke Fase 1
Script `V2__init_master_data.sql`
- `users` (Berelasi ke `roles`)
- `permissions` (Berelasi ke `roles`)
- `item_stock` (Berelasi ke `categories`)
- `members` (Entitas mandiri, diselipkan di sini)

### Fase 3: Entitas Logging & Notifikasi
Script `V3__init_system_logs.sql`
- `audit_log` (Relasi ke `users`)
- `notification` (Relasi ke `users`)
- `backup_log`

### Fase 4: Transaksi Utama (Jantung Aplikasi)
Script `V4__init_transactions.sql`
- `sales` (Relasi ke `users`, `members`)
- `sales_item` (Relasi ke `sales`, `item_stock`)
- `purchase` (Relasi ke `users`, `suppliers`)
- `purchase_item` (Relasi ke `purchase`, `item_stock`)
- `return` dan `return_item`

### Fase 5: Keuangan & Hutang
Script `V5__init_financials.sql`
- `customer_debt` (Relasi ke `sales`, `members`)
- `customer_debt_payment` (Relasi ke `customer_debt`, `users`)
- `cash_in`, `cash_out`, `cash_flow`

### Fase 6: Inventaris Ekstensi & Offline
Script `V6__init_stock_and_offline.sql`
- `stock_movement` (History Stok In/Out)
- `item_batch` & `item_expiration` (Tanggal Kedaluwarsa)
- `sync_queue` (Tabel Buffer untuk Offline PWA Tracking)
