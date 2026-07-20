# DASHBOARD WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Memberikan rangkuman *Bird Eye View* atas operasional toko. Menampilkan pendapatan, alert krisis stok, dan pengingat hutang.

### 1. Komponen Tampil
- **Top Bar:** Tulisan "Dashboard", Avatar User, Icon WiFi/Offline.
- **Widget Section (Ringkasan Keuangan):**
  1. Card "Penghasilan Kotor Hari Ini" (Gross).
  2. Card "Penghasilan Bersih Hari Ini" (Net / Laba).
  3. Card "Total Transaksi Hari Ini".
- **Alert Section (List Vertikal):**
  - Section Title: "Perlu Perhatian".
  - Card "Stok Menipis": Angka jumlah barang (Warna Warning).
  - Card "Barang Exp 3 Bulan": Angka jumlah barang (Warna Danger).
  - Card "Hutang Pelanggan (Jatuh Tempo)": Total Nominal (Warna Info).
  - Card "Tagihan Supplier": Total Nominal (Warna Warning).
- **Chart Section:**
  - Grafik Batang (Bar Chart) 7 hari terakhir.
- **Bottom Navigation (Mobile Only):** Dashboard (Active), Kasir, Inventory, Notif, Akun.

### 2. User Action
- Klik Card "Stok Menipis" -> Pindah ke halaman Inventory (terfilter).
- Klik Card "Hutang Pelanggan" -> Pindah ke halaman Hutang.

### 3. Behavioral States
- **Empty State:** Chart tidak ada bar jika toko baru buka (tampilkan teks "Belum ada transaksi 7 hari ini").
- **Loading State:** Card diganti efek Skeleton abu-abu yang berkedip pelan.
- **Error State:** Card menampilkan icon X merah dan tombol "Coba Lagi" (jika gagal fetching).
- **Offline State:** Tampilkan data cached hari kemarin. Munculkan Toast "Sedang dalam Mode Offline. Data mungkin tidak akurat." Card Penghasilan Hari Ini diisi tulisan "Tidak Tersedia Offline".

### 4. Layout
- **Mobile Layout:**
  - Widget Keuangan berbentuk *Horizontal Scroll (Swipe)* atau Grid 2 Kolom menyusut. Alert Section vertikal list `w-full`.
- **Tablet & Desktop Layout:**
  - Sidebar di kiri. Widget Keuangan terjejer 3 kolom mendatar sejajar. Alert Section di sebelah kanan (1/3 layar), Chart di sebelah kiri (2/3 layar).
