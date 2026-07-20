# Definisi Role Pengguna
## POS TOKO MBAH UTI

Sistem memiliki 4 (empat) peran utama dengan batasan wewenang (Authorization) yang tegas.

### 1. OWNER (Pemilik Toko)
- **Otoritas Tertinggi:** Memiliki hak akses penuh (Full Access) ke seluruh sistem tanpa terkecuali.
- **Fokus Penggunaan:** Melihat dashboard laporan keuangan, laba/rugi, memonitor performa kasir dan gudang, serta memiliki hak veto (menghapus/mengedit data krusial atau mengelola pengguna).

### 2. ADMIN (Administrator Operasional)
- **Otoritas Manajerial:** Membantu Owner mengelola keseharian toko. Memiliki akses hampir setara Owner, namun dibatasi untuk aksi-aksi destruktif (misalnya tidak boleh menghapus histori transaksi yang sudah ter-record, tidak bisa menghapus akun Owner).
- **Fokus Penggunaan:** Mencatat pengeluaran harian, merekap pembayaran hutang pelanggan, melacak tagihan supplier, dan mengecek laporan penjualan.

### 3. KASIR (Frontdesk)
- **Otoritas Penjualan:** Hak akses dibatasi hanya untuk melayani pelanggan.
- **Fokus Penggunaan:** Melakukan input penjualan di POS, melihat daftar member, mencatat kasbon pelanggan baru. Tidak bisa melihat harga modal beli (Harga Dasar) dari supplier, tidak bisa melihat total Laba/Rugi.

### 4. GUDANG (Warehouse)
- **Otoritas Barang:** Hak akses dibatasi hanya pada ruang lingkup inventaris fisik.
- **Fokus Penggunaan:** Menerima barang dari supplier (Purchase), mengupdate fisik stok, dan mengawasi barang-barang yang mendekati tanggal kedaluwarsa. Tidak dapat mengakses fitur uang/kasir/laporan keuangan sama sekali.
