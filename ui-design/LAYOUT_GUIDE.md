# General Layout Guide
## POS TOKO MBAH UTI

Setiap layar dalam aplikasi mengikuti pola kontainer yang baku agar *feeling* pengguna tidak lompat-lompat antar halaman.

### 1. The Shell (Cangkang Aplikasi)
Cangkang luar membungkus seluruh konten.
- `bg-slate-50` (terang) mengisi layar secara penuh (`h-screen w-screen`).
- Menghilangkan default scrollbar browser yang jelek di beberapa OS Windows. Gunakan styling custom scrollbar tipis (warna abu-abu).

### 2. Page Header / App Bar (Top)
Berada persis di bawah Shell (Z-Index 40).
- Tinggi standar `56px` atau `64px`.
- Kiri: Title Halaman (H1/H2).
- Kanan: Indikator WiFi (Icon `Wifi` / `WifiOff` merah), Avatar User.
- Box Shadow: Subtle/Ringan.

### 3. Main Content Container
Tempat diletakkannya list, card, tabel, dsb.
- Padding: `16px` (`p-4`) untuk Mobile, dan `24px` (`p-6`) untuk Desktop.
- Harus diberikan `padding-bottom` ekstra minimal `80px` di versi Mobile agar konten paling bawah tidak tertutup oleh Bottom Navigation Bar.

### 4. Bottom Action Area (Sticky / Fixed)
Untuk form panjang (misal: Tambah Barang) atau Keranjang Kasir, letakkan tombol "Simpan" / "Bayar" secara statis di bagian bawah layar. 
- Background: Solid Putih.
- Z-Index: Lebih tinggi dari Content, di bawah modal.
- Lebar penuh (`w-full`) di HP, mengikuti lebar kolom/container di Desktop.
