# Menu Structure (Mobile First)
## POS TOKO MBAH UTI

Sistem dirancang untuk kenyamanan pengoperasian via **Android dan iPhone**. Tidak ada menu kompleks di Header; navigasi utama menggunakan **Bottom Navigation Bar** dengan maksimal 5 elemen utama yang ramah jempol.

### Bottom Navigation Bar (Max 5 Tabs)
Ini adalah menu menetap di bagian bawah layar HP.
1. **Home** (Dashboard & Quick Actions)
2. **Kasir** (POS Utama)
3. **Inventory** (Manajemen Stok & Harga)
4. **Notifikasi** (Alerts & Reminder)
5. **Akun** (Akses ke Modul lainnya yang tidak muat di Bottom Nav)

---

### Pemetaan Modul ke Dalam Menu (Struktur Pohon)

**1. Home Tab**
- Widget Ringkasan Pendapatan (Owner/Admin)
- Quick Action Button: "Mulai Jualan", "Catat Pengeluaran", "Cek Stok"

**2. Kasir Tab**
- Layar Pemilihan Barang (Kategori Swipe Kanan-Kiri)
- Cart / Keranjang Belanja
- Laci Checkout & Split Payment

**3. Inventory Tab**
- Daftar Barang (List View dengan indikator stok warna Merah/Hijau)
- Filter: Kategori, Stok Habis, Expired Date
- FAB (Floating Action Button): Tambah Barang Baru

**4. Notifikasi Tab**
- Daftar Notifikasi (Unread / Read)
- Filter: Peringatan Stok, Peringatan Hutang

**5. Akun Tab (The "More" Menu)**
Bagian ini adalah *Drawer/List* vertikal yang memuat akses ke 9 modul lainnya.
- **Profil User** (Nama, Role, Branch)
- **Menu Transaksi & Keuangan:**
  - Hutang Pelanggan
  - Pengeluaran (Expense)
  - Pembelian & Supplier
  - Cash Flow
- **Menu Laporan & Relasi:**
  - Laporan Lengkap
  - Data Member
- **Sistem:**
  - Pengaturan Toko
  - Manajemen Pengguna
  - Multi Cabang (Coming Soon)
- **Logout Button**
