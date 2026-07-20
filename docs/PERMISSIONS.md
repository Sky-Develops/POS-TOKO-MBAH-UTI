# Matrix Hak Akses (Permissions)
## POS TOKO MBAH UTI

Tabel matriks untuk 14 Modul dan 4 Role Utama.

| Modul | Owner | Admin | Kasir | Gudang | Keterangan |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1. Dashboard** | ✅ | ✅ | ✅ | ✅ | _Kasir & Gudang hanya melihat dashboard spesifik mereka (tanpa uang/laba rugi)._ |
| **2. Kasir (POS)** | ✅ | ✅ | ✅ | ❌ | _Gudang dilarang melayani transaksi jual beli._ |
| **3. Inventory** | ✅ | ✅ | ❌ | ✅ | _Kasir hanya bisa View Barang di modul POS, tidak bisa Edit/Add Master Stok._ |
| **4. Supplier** | ✅ | ✅ | ❌ | ✅ | _Gudang butuh data supplier untuk penerimaan barang._ |
| **5. Member** | ✅ | ✅ | ✅ | ❌ | _Kasir perlu member untuk diskon/poin pelanggan._ |
| **6. Hutang Pelanggan** | ✅ | ✅ | ✅ | ❌ | _Kasir berhak mencatat tagihan/pembayaran hutang harian._ |
| **7. Pembelian (Purchase)** | ✅ | ✅ | ❌ | ✅ | _Gudang bertugas menerima barang (Goods Receipt)._ |
| **8. Pengeluaran (Expense)** | ✅ | ✅ | ❌ | ❌ | _Hanya Admin & Owner yang mengatur biaya listrik, gaji, dll._ |
| **9. Cash Flow** | ✅ | ✅ | ❌ | ❌ | _Arus kas adalah data rahasia manajerial._ |
| **10. Laporan (Reports)** | ✅ | ✅ | ❌ | ❌ | _Kasir hanya bisa cetak rekap shift pribadinya._ |
| **11. Notifikasi** | ✅ | ✅ | ✅ | ✅ | _Notifikasi difilter by role (Gudang terima notif stok habis, Owner terima notif server error)._ |
| **12. User Management** | ✅ | ❌ | ❌ | ❌ | _Hanya Owner yang berhak menambah/menghapus Kasir, Gudang, atau Admin._ |
| **13. Settings** | ✅ | ✅ | ❌ | ❌ | _Admin bisa ubah profil toko, Owner bisa ubah pengaturan global._ |
| **14. Multi Cabang** | ✅ | ❌ | ❌ | ❌ | _Konfigurasi sentral dipegang Owner._ |

_Catatan:_ `✅` = Full/Partial Access sesuai context. `❌` = No Access sama sekali (Menu Disembunyikan).
