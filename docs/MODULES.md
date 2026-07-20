# Definisi Modul Sistem
## POS TOKO MBAH UTI

Sistem ini terbagi menjadi 14 Modul yang independen. Pemisahan ini mempermudah maintenance dan assignment tugas di masa depan.

1. **Dashboard**
   - Halaman pendaratan (landing page) setelah login. Berisi widget ringkasan harian (Pendapatan, Jumlah Transaksi), notifikasi krusial (stok habis, jatuh tempo), dan quick actions.

2. **Kasir (POS)**
   - Modul inti untuk transaksi penjualan. Mendukung pencarian barang cepat, kalkulasi subtotal, pajak, diskon, dan metode pembayaran. Memiliki mekanisme offline-first untuk menjaga operasional toko tetap jalan tanpa koneksi internet.

3. **Inventory (Gudang)**
   - Modul untuk memanajemen barang. Fungsi utama meliputi penambahan barang baru, update stok, pengecekan barang kedaluwarsa, pengaturan harga jual/beli, dan kategori.

4. **Supplier**
   - Mengelola data pihak ketiga yang memasok barang ke toko. Mencakup data nama, kontak, alamat, dan histori transaksi (pembelian) ke supplier tersebut.

5. **Member (Pelanggan)**
   - Mengelola data pelanggan loyal. Memberikan fitur poin reward atau level diskon khusus untuk pelanggan terdaftar.

6. **Hutang Pelanggan**
   - Modul khusus untuk mencatat "Kasbon" pelanggan (Piutang toko). Menyediakan antarmuka cicilan pembayaran hutang, sisa hutang, dan log jatuh tempo.

7. **Pembelian (Purchase)**
   - Transaksi pengadaan barang dari toko ke supplier. Saat barang diterima (Goods Receipt), sistem otomatis menambah stok di modul Inventory.

8. **Pengeluaran (Expense)**
   - Pencatatan biaya operasional non-inventory. Contoh: Biaya listrik, gaji kasir, pembelian ATK, iuran kebersihan.

9. **Cash Flow**
   - Jantung pemantauan finansial toko. Merekam setiap uang masuk (Penjualan, Bayar Hutang) dan uang keluar (Pembelian, Pengeluaran). Menghasilkan "Saldo Kas Hari Ini".

10. **Laporan (Reports)**
    - Kumpulan data agregat untuk analisis. Meliputi Laporan Penjualan (Harian/Bulanan), Laporan Laba/Rugi, Laporan Stok Mutasi, dan Laporan Hutang.

11. **Notifikasi**
    - Alert system. Memberitahu user terkait event penting seperti stok menipis, barang akan expired, hingga gagal sinkronisasi offline.

12. **User Management**
    - Modul pengelolaan staf. Berisi daftar akun, role (Kasir, Gudang, Admin), dan fungsi reset password/blokir akses staf yang resign.

13. **Settings**
    - Pengaturan profil toko (Nama Toko, Alamat, Logo), konfigurasi struk printer, pengaturan pajak default, dan fitur force backup database.

14. **Multi Cabang (Coming Soon)**
    - Infrastruktur untuk memonitor beberapa outlet Toko Mbah Uti secara terpusat. Mengakomodasi mutasi stok antar toko.
