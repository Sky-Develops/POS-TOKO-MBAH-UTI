# SUPPLIER WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Mengelola data pemasok barang dan memantau status pembayaran faktur (Purchase Order) mereka.

### 1. Komponen Tampil
- **Header:** Judul "Data Supplier".
- **Top Actions:** Search input, Tombol "Tambah Supplier".
- **Supplier List (List Card):**
  - Info Utama: Nama Perusahaan (PT/CV), Kontak (No HP).
  - Info Sekunder (Badge): "Ada Tagihan (Rp X)" (Warna Kuning/Merah) atau "Lunas" (Hijau).
- **Supplier Detail (Buka dari List):**
  - Tab 1: Profil Supplier (Alamat, Nomor Telepon).
  - Tab 2: Riwayat Pembelian (Daftar PO yang pernah dibuat ke supplier ini).

### 2. User Action
- Mengetik di search bar.
- Tap kartu supplier untuk melihat riwayat PO dan sisa tagihan.
- Tap "Tambah Supplier" memunculkan Drawer/Modal sederhana berisi 3 form input (Nama, Kontak, Alamat).

### 3. Behavioral States
- **Empty State:** Ilustrasi truk kosong "Belum ada supplier terdaftar".
- **Loading State:** Skeleton List View.
- **Offline State:** *Read-Only*. Tidak bisa menambah supplier.

### 4. Layout
- **Mobile Layout:** 1 Kolom List item (Avatar Gedung, Teks, Badge).
- **Desktop Layout:** Data Table view yang terpaginasi.
