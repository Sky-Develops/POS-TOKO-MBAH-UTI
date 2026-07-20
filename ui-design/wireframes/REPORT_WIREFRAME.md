# REPORT (LAPORAN) WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Pusat analitik toko untuk Owner (Pemilik). Harus memuat data padat tapi dengan UI yang *Clean*.

### 1. Komponen Tampil
- **Filter Bar (Global):**
  - Dropdown Tipe Laporan: Penjualan / Laba Rugi / Arus Kas (Cash Flow) / Stok Keluar.
  - Date Picker Range (Hari Ini, 7 Hari, 30 Hari, Kustom).
  - Tombol Ekspor (Ikon PDF / Excel).
- **Summary Header (Metrics):**
  - Angka besar di atas tabel (Total Pendapatan / Total Laba Bersih).
- **Data View (Sesuai Filter Tipe Laporan):**
  - *Mode Chart:* Bar/Line Chart tren.
  - *Mode Table:* Breakdown per hari atau per item barang.

### 2. User Action
- Owner mengganti rentang tanggal dari Tanggal 1 ke 30.
- Tekan "Apply Filter". Data me-load ulang (Skeleton).
- Tekan Ekspor.

### 3. Behavioral States
- **Empty State:** Filter direntang tanggal tertentu yang tidak ada transaksi menampilkan ilustrasi "Tidak ada data pada periode ini".
- **Loading State:** Skeleton chart kotak abu-abu. Spinner pada tombol "Apply Filter".
- **Offline State:** *BLOCKED*. Laporan tidak akan bisa diakses jika Offline, karena data 100% diproses oleh *Database Engine PostgreSQL* di server.

### 4. Layout
- **Mobile Layout:** 
  - Date picker menggunakan komponen Native Android/iOS.
  - Tabel tidak ditampilkan melainkan diganti Chart sederhana dan Angka Total agar tidak *overflow-x* (horizontal scroll yang menyulitkan).
- **Desktop Layout:** 
  - Area utama berupa Chart lebar di atas, disusul Data Table rinci di bawahnya secara sejajar.
