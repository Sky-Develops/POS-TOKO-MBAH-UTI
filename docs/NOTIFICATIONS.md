# Notification System Requirements
## POS TOKO MBAH UTI

Sistem notifikasi dirancang untuk proaktif memperingatkan Owner, Admin, dan Gudang agar tidak ada kerugian finansial akibat kelalaian (lupa menagih, stok habis, dsb).

Notifikasi disalurkan melalui 2 jalur (tergantung implementasi): In-App UI (Icon Lonceng di Bottom Nav) atau Web Push Notifications (FCM).

### 1. H-1 Penagihan Supplier
- **Trigger:** Terdapat data Pembelian (Purchase Order) dengan tipe bayar tempo yang akan jatuh tempo pada keesokan harinya.
- **Penerima:** Admin, Owner.
- **Pesan:** "Tagihan ke Supplier [Nama] sebesar Rp[Nominal] akan jatuh tempo esok hari."

### 2. H-1 Hutang Pelanggan
- **Trigger:** Terdapat data Kasbon pelanggan (Member) yang jatuh tempo esok hari.
- **Penerima:** Admin, Kasir.
- **Pesan:** "Hutang Bapak/Ibu [Nama Pelanggan] jatuh tempo besok. Silakan ingatkan."

### 3. Stok Menipis
- **Trigger:** Jumlah fisik barang (stok) lebih rendah atau sama dengan batas `min_stock` yang diset saat pembuatan barang.
- **Penerima:** Gudang, Admin, Owner.
- **Pesan:** "Stok [Nama Barang] tersisa [X]. Segera re-order ke supplier."

### 4. Barang Expired 3 Bulan
- **Trigger:** Field `expired_date` pada batch barang terdeteksi < 90 hari dari waktu server `NOW()`. (Pengecekan lewat cron job harian).
- **Penerima:** Gudang, Admin.
- **Pesan:** "Peringatan Expired: [Nama Barang] - batch [XXX] akan kedaluwarsa pada [Tanggal]."

### 5. Backup Gagal
- **Trigger:** Cron job `pg_dump` ke MinIO gagal (contoh: storage penuh, koneksi S3 terputus).
- **Penerima:** Owner, Admin (atau sistem IT jika ada).
- **Pesan:** "[CRITICAL] Gagal melakukan backup harian database pada [Tanggal]. Segera periksa server!"

### 6. Server Offline
- **Trigger:** PWA di client side gagal melakukan `ping` ke backend server API (Timeout / 502 Bad Gateway) lebih dari 3 menit saat jaringan client aktif.
- **Penerima:** In-App indikator merah di seluruh HP Kasir & Owner.
- **Pesan (Client-side):** "Server tidak dapat dijangkau. Anda otomatis beralih ke Mode Offline."
