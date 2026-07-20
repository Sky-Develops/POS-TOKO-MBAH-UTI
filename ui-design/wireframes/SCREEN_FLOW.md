# Screen Flow (User Journey Map)
## POS TOKO MBAH UTI

Dokumen ini memetakan transisi rute (Navigasi) pengguna di dalam aplikasi PWA. Seluruh routing ini diatur menggunakan App Router (Next.js) di fase implementasi kelak.

### 1. Autentikasi Flow
- **Aplikasi Terbuka**
  - *(Pengecekan Valid JWT di LocalStorage)*
  - `JIKA JWT TIDAK VALID:` ➔ **Login Screen**.
    - Berhasil Login ➔ Navigasi otomatis ke **Dashboard**.
  - `JIKA JWT VALID:` ➔ Langsung masuk ke **Dashboard**.

### 2. Navigasi Utama (Bottom Navigation di Mobile / Sidebar di Desktop)
- **Dashboard** (Landing Page Default).
  - ➔ [Klik Menu] ➔ **Kasir**.
  - ➔ [Klik Menu] ➔ **Inventory**.
  - ➔ [Klik Menu] ➔ **Notifikasi**.
  - ➔ [Klik Menu] ➔ **Akun (More Menu)**.

Dari Laci Akun (Menu Lebih Lanjut):
- **Akun**
  - ➔ [Klik Item] ➔ **Supplier**.
  - ➔ [Klik Item] ➔ **Member**.
  - ➔ [Klik Item] ➔ **Hutang Pelanggan**.
  - ➔ [Klik Item] ➔ **Pembelian (PO)**.
  - ➔ [Klik Item] ➔ **Laporan (Report)**.
  - ➔ [Klik Item] ➔ **Settings**.

### 3. Deep Dive Flow: KASIR (Transaction Journey)
Alur paling krusial untuk UX. Harus secepat kilat.

1. **Layar Kasir (State Awal):** Menampilkan Search Bar, Filter, Katalog Kosong/Populer, & Floating Cart (Rp0).
2. **Action 1 (Pilih Produk):** Kasir klik `+` pada Item A.
   - *Flow Update:* Floating Cart otomatis melambung angkanya (1 Item, Rp. X).
3. **Action 2 (Cek Keranjang):** Kasir klik/geser Floating Cart ke atas.
   - *Transisi:* Muncul List Drawer berisikan barang belanjaan. Kasir bisa +/- qty.
4. **Action 3 (Pembayaran):** Kasir menekan tombol besar `BAYAR`.
   - *Transisi:* Menutup list barang, memunculkan modal **Payment Interface**.
5. **Action 4 (Selesaikan):** Kasir menekan uang pas `Rp. X` -> Klik `SELESAIKAN TRANSAKSI`.
   - *Logika Internal:* Insert JSON ke IndexedDB (`sync_queue`) ➔ Trigger API Sync.
6. **Action 5 (Cetak Struk):** Muncul Success Screen kecil (atau Toast).
   - *Transisi:* Struk terkirim ke *Bluetooth Printer*.
   - Layar otomatis kembali ke **Layar Kasir (State Awal)** yang bersih (Reset Cart) tanpa perlu menekan tombol OK (Mempersingkat waktu pelayanan antrean berikutnya).
