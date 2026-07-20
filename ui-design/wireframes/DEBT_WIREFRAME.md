# DEBT (HUTANG PELANGGAN) WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Area pelacakan dan pembayaran hutang (Kasbon) pelanggan. 

### 1. Komponen Tampil
- **Header:** "Hutang Pelanggan".
- **Top Summary:** Total Nominal Uang Di Luar (Outstanding).
- **Tab Filter:** Toggle `BELUM LUNAS` dan `LUNAS`.
- **List Hutang (Cards):**
  - Kiri: Nama Member, No Invoice Transaksi asal.
  - Kanan: Sisa Hutang (Red text), Tanggal Jatuh Tempo.
  - Tombol aksi: "BAYAR CICILAN".
- **Payment Modal (Drawer Pembayaran):**
  - Teks Info: Sisa Hutang Rp100.000.
  - Input: "Masukkan Jumlah Pembayaran" (Bisa cicil misal 50.000).
  - Tombol: "BAYAR SEKARANG" (Hijau).

### 2. User Action
- Admin/Kasir menekan "Bayar Cicilan". Drawer muncul. Input 50000. Sistem mencatat di `customer_debt_payment`.
- Jika sisa hutang menjadi 0, card otomatis hilang dari tab BELUM LUNAS.

### 3. Behavioral States
- **Empty State:** "Semua pelanggan sudah lunas. Yeay!" (Tampilan ramah/positif).
- **Error State:** Gagal bayar cicilan (misal input > dari sisa hutang) -> "Input nominal tidak valid".
- **Offline State:** Di-disable (*Read-Only*). Kasir dilarang memproses pelunasan hutang saat offline karena berisiko konflik data dengan Kasir lain.

### 4. Layout
- **Mobile Layout:** *List Card* vertikal.
- **Desktop Layout:** Tabel. Tombol "Bayar" diletakkan di akhir setiap *row* tabel.
