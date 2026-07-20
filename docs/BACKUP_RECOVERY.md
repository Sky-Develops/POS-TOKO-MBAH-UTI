# Backup & Recovery Plan
## POS TOKO MBAH UTI

### 1. Database Backup (Server)
- **Automatis:** Cron job harian (`pg_dump`) dijadwalkan pada jam 02:00 AM.
- **Penyimpanan:** File dump di-upload otomatis ke cloud storage (MinIO/S3).
- **Retensi:** Backup harian disimpan selama 7 hari, backup mingguan selama 4 minggu.

### 2. Local Backup (Opsional)
- Pemilik toko memiliki tombol di UI "Download Backup Database". Ini akan mendownload versi SQL yang terenkripsi ringan untuk berjaga-jaga jika server utama hancur.

### 3. Recovery Strategy
- Dokumen/SOP khusus akan dibuat untuk langkah-langkah restore `pg_dump` ke dalam instansi PostgreSQL baru dalam waktu kurang dari 30 menit.
