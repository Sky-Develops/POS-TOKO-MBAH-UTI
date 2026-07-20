# Responsive & Layout Guide
## POS TOKO MBAH UTI

Meskipun Mobile-First, aplikasi tetap akan adaptif (*Graceful Degradation/Enhancement*) ketika diakses dari Tablet atau Laptop Desktop milik Admin/Owner.

### 1. Breakpoints (Tailwind)
- `sm`: `640px`
- `md`: `768px` (Tablet Portrait)
- `lg`: `1024px` (Tablet Landscape / Laptop Kecil)
- `xl`: `1280px` (Desktop)

### 2. Layout Mobile (< 768px)
- **Top Bar:** Hanya menampilkan Logo, Nama Halaman (App Bar), dan Indikator Jaringan (Online/Offline). Tidak ada menu.
- **Content Area:** Menggulung (Scrollable) secara vertikal. 1 Kolom penuh (100% width).
- **Bottom Navigation:** Fixed di bawah layar. Memuat 5 modul paling penting:
  1. Home (Dashboard)
  2. Kasir
  3. Inventory
  4. Notifikasi
  5. Akun (Membuka Sidebar/Drawer berisi sisa 9 Modul lainnya)

### 3. Layout Tablet & Desktop (>= 768px)
- **Bottom Navigation:** **DIHILANGKAN (Hidden).**
- **Sidebar (Left Nav):** Ditampilkan permanen di sisi kiri. Memuat seluruh 14 modul aplikasi yang terbagi dalam kategori.
- **Top Bar:** Diisi Breadcrumbs, Profile Menu, Global Search, indikator jaringan.
- **Content Area:** Memanfaatkan ruang horizontal yang luas. Tabel tidak perlu digulung menyamping, form dibagi menjadi grid 2-3 kolom (misalnya: Form Profil Supplier di sebelah kiri, Riwayat Transaksi Supplier di sebelah kanan).
- **Modul Kasir Desktop:** Layar dibelah vertikal (Grid `grid-cols-3` atau `grid-cols-4`). 
  - 2/3 layar sebelah kiri: Grid Barang.
  - 1/3 layar sebelah kanan: Area Keranjang Belanja & Kalkulasi harga (Tetap melayang).
