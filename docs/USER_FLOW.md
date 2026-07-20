# User Flows
## POS TOKO MBAH UTI

### 1. Flow Login
1. User membuka PWA di Android/iPhone.
2. User memasukkan Username dan Password.
3. Klik "Masuk". Sistem memvalidasi ke Backend.
4. Jika sukses, Backend mengembalikan JWT dan Role.
5. PWA menyimpan JWT di HTTP Only Cookie / IndexedDB.
6. PWA mengarahkan user ke **Home Tab** sesuai Role (Owner ke layar Laba Rugi, Kasir ke layar Penjualan).

### 2. Flow Penjualan (Kasir)
1. Kasir membuka **Kasir Tab**.
2. Sistem mengecek status jaringan (Online/Offline).
3. Kasir scan barcode barang ATAU ketik nama barang di kolom pencarian.
4. Barang masuk ke keranjang (Cart). Kasir menyesuaikan QTY.
5. Klik "Bayar". Muncul Pop-up Metode Pembayaran (Tunai / Kasbon / Transfer).
6. Kasir input uang diterima. Sistem hitung kembalian.
7. Klik "Selesaikan Transaksi".
8. Struk dicetak (Bluetooth), stok di memori berkurang. Transaksi disimpan (sync ke server atau masuk antrean offline).

### 3. Flow Hutang Pelanggan (Kasbon)
1. Saat di langkah pembayaran (Kasir), Kasir memilih "Kasbon/Hutang".
2. Sistem meminta Kasir untuk *Pilih Member* atau *Buat Member Baru*.
3. Kasir mengisi nominal hutang dan tanggal jatuh tempo.
4. Transaksi selesai.
5. (Hari berikutnya) Pelanggan datang membayar. Kasir buka Akun Tab -> **Hutang Pelanggan**.
6. Cari nama pelanggan -> Klik "Bayar Cicilan/Lunas". -> Masukkan uang diterima. -> Saldo hutang berkurang.

### 4. Flow Input Supplier
1. Admin/Gudang buka Akun Tab -> **Supplier**.
2. Klik "Tambah Supplier".
3. Isi Nama Perusahaan, Kontak, dan Alamat.
4. Simpan. Supplier kini bisa dipilih saat mau melakukan Pembelian (Purchase).

### 5. Flow Pembelian (Purchase to Supplier)
1. Gudang mengecek barang habis.
2. Buka Akun Tab -> **Pembelian**.
3. Klik "Buat Order Baru". Pilih Supplier.
4. Masukkan daftar barang yang dipesan dan harga modal.
5. Simpan sebagai "Draft" atau "Kirim Order".
6. Saat barang fisik tiba di toko truk supplier, Gudang membuka order tadi, klik **"Terima Barang" (Goods Receipt)**.
7. Sistem **Otomatis** mengupdate stok di modul Inventory.

### 6. Flow Barang Expired
1. Saat penerimaan barang (Goods Receipt), Gudang diwajibkan (atau opsional) mengisi `Expired_Date` per batch barang.
2. Setiap jam 00:00, Cron Job server (atau worker PWA) mengecek selisih hari.
3. Jika selisih < 90 Hari, notifikasi dikirim ke tab Notifikasi Gudang & Admin.
4. Gudang mengecek rak fisik, lalu melakukan *Write-off* (membuang barang via menu Inventory -> Penyesuaian Stok -> Alasan: Rusak/Expired).

### 7. Flow Offline Mode
1. Saat aplikasi dibuka tanpa internet, Service Worker melayani file statis UI.
2. Layar Kasir muncul indikator "OFFLINE MODE - Sync Pending".
3. Transaksi dilakukan persis seperti Flow Penjualan.
4. Alih-alih memanggil `POST /api/transactions`, PWA memanggil `indexedDB.set('sync_queue', transactionData)`.
5. UI sukses dengan kembalian, struk tercetak, pelanggan pergi.

### 8. Flow Sinkronisasi (Offline ke Online)
1. Listener browser mendeteksi `navigator.onLine == true`.
2. PWA mengecek isi `sync_queue` di IndexedDB.
3. Jika ada 5 transaksi pending, PWA mengirim request batch `POST /api/transactions/sync` membawa array transaksi.
4. Server memvalidasi dan memotong stok. Server mengembalikan status Sukses.
5. PWA menghapus `sync_queue`. Indikator kembali "ONLINE".
