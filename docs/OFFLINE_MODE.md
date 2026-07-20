# Offline Mode Strategy
## POS TOKO MBAH UTI

Sistem POS ini didesain agar tahan terhadap gangguan jaringan (Offline First Ready). Kasir tidak boleh terhenti saat internet mati.

### 1. Teknologi
- **Frontend:** PWA (Progressive Web App) + Service Workers + IndexedDB (LocalForage) + TanStack Query.
- **Backend:** Menyediakan endpoint untuk sinkronisasi batch.

### 2. Cara Kerja Offline Mode
1. **Caching Assets:** PWA menyimpan bundle js, css, gambar lokal agar aplikasi dapat dibuka saat offline.
2. **Data Caching:** Master data (List Barang, Harga, Member) disimpan di IndexedDB saat login/sync harian. TanStack Query akan mengambil dari local cache terlebih dahulu.
3. **Transaction Queueing:** Saat internet mati, kasir tetap bisa melakukan transaksi "Penjualan". 
   - Transaksi akan disimpan di dalam `OfflineTransactionQueue` pada IndexedDB.
   - Status transaksi di UI ditampilkan sebagai "Pending Sync".
4. **Background Sync:** 
   - Ketika koneksi kembali online, Background Sync Service Worker (atau polling logic di app) akan memproses antrean `OfflineTransactionQueue`.
   - Transaksi dikirim ke backend. Jika sukses, data di antrean dihapus dan UI diupdate.

### 3. Resolusi Konflik
- Jika terdapat stok yang negatif akibat sinkronisasi yang terlambat, backend tetap menerima transaksi namun memberi flag peringatan pada stok gudang. Prioritas utama adalah _pembeli yang sudah di depan kasir_.
