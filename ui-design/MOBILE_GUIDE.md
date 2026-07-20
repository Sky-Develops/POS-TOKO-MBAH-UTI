# Mobile First Guide & Usability
## POS TOKO MBAH UTI

Sistem menargetkan perangkat Mobile Android (360px - 412px) sebagai kanvas utama. HP adalah senjata perang kasir modern.

### 1. Touch Friendly Area
- Area interaksi untuk *Button*, *Input Field*, atau *List Item* **MINIMAL berukuran `44x44px`** (Sesuai standar Apple/Google Human Interface Guidelines).
- Hindari menyusun 2 tombol aksi destruktif berdekatan tanpa jarak yang cukup (min gap `8px` - `16px`).

### 2. Thumb Zone (Area Jempol)
- Navigasi utama diletakkan di bawah (Bottom Navigation) karena area atas layar HP sangat sulit dijangkau jempol (Area Merah/Red Zone).
- Tombol aksi primer ("Bayar", "Simpan") harus *sticky* (melayang) di posisi *Bottom* sehingga kasir tidak perlu nge-scroll jauh ke bawah untuk menyelesaikan transaksi.

### 3. Aturan 3 Klik (Kasir Module)
Kasir dituntut sangat cepat. Flow transaksi tidak boleh melebihi 3 interaksi klik/tap untuk skenario normal.
1. Tap Barang (Masuk ke Keranjang).
2. Tap "Bayar" (Muncul modal metode bayar tunai/pas).
3. Tap "Selesaikan" (Struk keluar).

### 4. Input Optimal
- Jika field meminta jumlah barang/harga, WAJIB menggunakan attribut HTML `inputMode="decimal"` atau `type="number"` agar keyboard HP yang muncul adalah layout **Angka/Dialpad**, bukan huruf QWERTY.
- Field Pencarian (Search) di Modul Kasir sebaiknya auto-focus (jika memungkinkan) saat tab kasir dibuka.

### 5. Tidak Ada Hover di Mobile
Jangan menyembunyikan aksi krusial seperti ikon Hapus Keranjang di dalam event "Hover". Di mobile tidak ada mouse. Seluruh *action button* sekunder (Edit/Delete) harus terlihat eksplisit, atau dibungkus dalam *Swipe Action* / menu Elipsis 3-titik.
