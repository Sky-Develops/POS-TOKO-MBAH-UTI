# MEMBER WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Daftar pelanggan (Member) yang terdaftar untuk sistem diskon/poin dan pencatatan kasbon (hutang).

### 1. Komponen Tampil
- **Header:** "Pelanggan".
- **Search Bar:** Besar, dengan opsi filter/pencarian langsung dari nomor HP.
- **Member List:**
  - Avatar inisial nama.
  - Nama & Nomor Telp.
  - Badge Poin (e.g. "⭐ 120 Pts").
- **Member Detail (Drawer):**
  - Total Belanja (Seumur Hidup).
  - Histori kedatangan terakhir.
  - (Opsional) Ringkasan Hutang jika member ini ngutang.

### 2. User Action
- **Quick Action Kasir:** Kasir sering menggunakan tombol ini saat *checkout* (Tambah Member secara langsung dari Modal Checkout di modul Kasir). Form hanya 2 input: Nama & HP.

### 3. Behavioral States
- **Empty State:** "Tidak ada data member."
- **Offline State:** Karena saat offline Member tidak bisa disinkronkan aman untuk double-booking, tombol "Tambah Member" didisable. Kasir HANYA bisa mencari Member yang sudah tersimpan di cache lokal (IndexedDB) jika ingin memberikan hutang/poin.

### 4. Layout
- Konsisten dengan Layout Inventory & Supplier. Mobile menggunakan List of Cards, Desktop menggunakan Data Table.
