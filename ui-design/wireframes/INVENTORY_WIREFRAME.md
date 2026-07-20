# INVENTORY WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Area untuk Gudang dan Admin mengelola daftar barang, memantau sisa stok fisik, dan menyesuaikan harga.

### 1. Komponen Tampil
- **Header:** Judul "Inventaris", Total Item.
- **Top Actions:** 
  - Input Search Bar (Cari berdasar nama/barcode).
  - Filter Button (Kategori, Status Stok).
  - Floating Action Button (FAB) / Tombol Primary "Tambah Barang".
- **List/Grid Item:**
  - Card/Row menampilkan: Gambar (Placeholder jika kosong), Nama Barang, Kategori, Harga Jual (Bold), Sisa Stok (Pill: Hijau aman, Merah jika < min_stock).
- **Edit Modal / Drawer (Form Tambah/Ubah):**
  - Form Input: Barcode, Nama, Kategori (Dropdown), Harga Dasar, Harga Jual, Stok Minimal.
  - Button "Simpan", Button "Hapus" (Mode Edit, Merah).

### 2. User Action
- Mencari barang di kolom search.
- Klik FAB (+) untuk membuka Form Tambah Barang.
- Tap pada salah satu barang di list untuk membuka Modal Edit.
- Swipe kanan/kiri (di Mobile) pada item list untuk quick action (Hapus/Stock Opname).

### 3. Behavioral States
- **Empty State:** Jika hasil search tidak ada, muncul gambar kotak kosong "Barang tidak ditemukan". Tombol "Tambah Baru" muncul di bawahnya.
- **Loading State:** List diganti skeleton rows 4 baris.
- **Error State:** Gagal meload list -> Tampilkan "Gagal terhubung ke server".
- **Offline State:** 
  - Gudang TIDAK BISA menambah/mengedit barang (Form di-disable/readonly).
  - Muncul banner peringatan: "Pengaturan barang dikunci saat mode offline". List barang hanya *Read Only*.

### 4. Layout
- **Mobile Layout:** Menggunakan *List of Cards* ke bawah. Tombol Tambah berupa Bulatan (+) melayang di pojok kanan bawah.
- **Tablet/Desktop Layout:** Menggunakan Table klasik dengan Kolom Header (Nama, Kategori, Stok, Harga). Kolom Action (Edit/Delete) ada di paling kanan setiap baris. Tombol "Tambah Barang" memanjang di pojok kanan atas.
