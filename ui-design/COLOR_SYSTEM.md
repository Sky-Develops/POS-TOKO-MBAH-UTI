# Color System
## POS TOKO MBAH UTI

Sistem warna berfokus pada kejelasan status (Success/Error) yang sangat vital dalam aplikasi keuangan. Mendukung *Dark Mode*. Rekomendasi di bawah menggunakan referensi palet bawaan TailwindCSS.

### 1. Brand Colors
- **Primary:** `Indigo-600` (Aksi utama seperti "Bayar", "Simpan"). Memberi kesan profesional dan modern.
  - *Hover:* `Indigo-700`
  - *Light:* `Indigo-100` (Untuk latar belakang badge/aktif menu).
- **Secondary:** `Slate-800` (Aksi sekunder, tombol "Batal", "Kembali").

### 2. Semantic Colors (Status)
Sangat kritikal untuk aplikasi POS.
- **Success:** `Emerald-500` (Transaksi berhasil, Sync Sukses, Hutang Lunas).
- **Warning:** `Amber-500` (Stok Menipis, Barang hampir expired, Sync Pending).
- **Danger:** `Rose-600` (Stok Habis, Hapus Data, Sinkronisasi Gagal, Error Form).
- **Info:** `Blue-500` (Informasi umum, Update versi aplikasi).

### 3. Neutral Colors (Background & Text)
- **Background (Light):** `Slate-50` (Agar tidak seutuhnya putih menyilaukan mata Kasir yang berjaga seharian).
- **Background (Dark):** `Slate-950`
- **Card/Surface (Light):** `White`
- **Card/Surface (Dark):** `Slate-900`
- **Border:** `Slate-200` (Light) / `Slate-800` (Dark)

### 4. Text Hierarchy Colors
- **Text Primary:** `Slate-900` (Dark Mode: `Slate-50`)
- **Text Secondary / Muted:** `Slate-500` (Dark Mode: `Slate-400`)
- **Text Disabled:** `Slate-300` (Dark Mode: `Slate-600`)
