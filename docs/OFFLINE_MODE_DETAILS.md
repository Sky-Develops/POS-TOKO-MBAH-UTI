# Offline Mode & Synchronization Details
## POS TOKO MBAH UTI

Sistem dirancang dengan arsitektur **Offline First** di modul Kasir. Hal ini untuk mencegah antrean pelanggan panjang ketika koneksi Indihome/Seluler toko bermasalah.

### 1. Yang Boleh Dilakukan Saat Offline
- Melakukan transaksi penjualan Tunai.
- Melakukan transaksi penjualan menggunakan fitur Kasbon (kepada Member yang sudah tersimpan di cache).
- Mencari barang berdasarkan Nama / Barcode (data barang diambil dari IndexedDB).
- Menambah/mengurangi qty barang di keranjang belanja.
- Mencetak Struk (karena Bluetooth/Printer jaringan lokal tidak butuh internet).

### 2. Yang TIDAK Boleh Dilakukan Saat Offline
- Menambah barang baru / Edit harga (Modul Inventory di-disable/readonly saat offline).
- Menambah Member Baru.
- Melakukan Pembayaran Hutang Pelanggan.
- Membuat Purchase Order ke Supplier.
- Mengakses laporan laba/rugi hari itu (karena datanya tidak sinkron dengan server).

### 3. Status Lifecycle Transaksi Offline
Setiap transaksi yang dibuat di Kasir memiliki status internal:
1. **Pending:** Transaksi berhasil dibuat saat offline. Tersimpan di IndexedDB `sync_queue`.
2. **Syncing:** Koneksi internet terdeteksi. PWA sedang mengirim `sync_queue` ke Server backend via API.
3. **Synced:** Server mengembalikan response `201 Created`. Data dihapus dari `sync_queue` dan dipindah ke database lokal permanen (history) atau dihapus dari cache UI (bergantung kebijakan penyimpanan PWA).
4. **Failed:** Transaksi gagal disinkronkan karena validasi error (contoh: bug sistem, data corrupt). Membutuhkan intervensi manual Admin via tombol "Force Retry" atau "Hapus Transaksi".

### 4. Auto Sync
Proses Syncing dilakukan sepenuhnya di *background* menggunakan Background Sync API atau listener bawaan TanStack Query (`onlineManager`). Kasir tidak perlu menekan tombol sinkronisasi manual. Begitu sinyal WiFi penuh, PWA langsung melakukan push payload array JSON ke server.

### 5. Conflict Prevention (Pencegahan Konflik Stok)
**Skenario:** Stok di server 10. Kasir A offline, menjual 12 barang. Saat online, akan terjadi minus stok (-2).
**Resolusi:** 
- Dalam POS, **pembeli di kasir selalu menang**.
- Server *harus* mengizinkan transaksi ini dan menyebabkan stok menjadi negatif (-2).
- Namun, server otomatis men-trigger **Notifikasi Anomali Stok** kepada Gudang/Admin bahwa terjadi minus stok. Gudang wajib melakukan *Stock Opname* (Penyesuaian stok manual) untuk memperbaiki pencatatan.
