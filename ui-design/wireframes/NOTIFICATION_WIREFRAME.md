# NOTIFICATION WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Membaca peringatan otomatis dari server (Misalnya peringatan stok, backup gagal).

### 1. Komponen Tampil
- **Header:** "Notifikasi" (Ditambah Badge Unread jika ada misal: "3").
- **List View:**
  - Tiap Baris (Card): Ikon Kategori (Warning/Danger/Info), Judul (Bold jika belum dibaca), Isi Pesan, Tanggal/Waktu.
  - Latar belakang baris berwarna kebiruan sangat tipis (Light Blue 50) jika `isRead == false`.

### 2. User Action
- Tap sebuah notifikasi -> Mengubah status menjadi `isRead == true` (Background menjadi putih), dan mengarahkan user (Navigasi) ke halaman terkait. 
  *(Contoh: Klik notifikasi stok habis -> Pindah ke Modul Inventory mencari barang tersebut).*
- Tombol (Triple Dot / Menu): "Tandai Semua Sudah Dibaca".

### 3. Behavioral States
- **Empty State:** Ilustrasi lonceng tidur, "Tidak ada notifikasi baru. Toko aman!".
- **Offline State:** Menampilkan notifikasi terakhir yang tersimpan di cache. Fitur "Tandai sudah dibaca" disimulasi sukses secara lokal.

### 4. Layout
- **Mobile & Desktop Layout:** Seragam, menggunakan List of Items vertikal. Pada desktop, list dibuat tidak memenuhi layar penuh, melainkan di dalam container `max-w-3xl` agar teks tidak terlalu panjang dibaca ke kanan.
