# SETTINGS (PENGATURAN) WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Mengonfigurasi pengaturan toko dan utilitas perangkat keras (Printer Bluetooth).

### 1. Komponen Tampil
- **Header:** "Pengaturan".
- **List Menu Kategori (Vertical):**
  1. **Profil Toko:** (Input Nama Toko, Alamat, Pajak).
  2. **Device & Printer:** (Tombol Scan Bluetooth, Input Text Footer Struk).
  3. **Manajemen Pengguna:** (Hanya muncul jika Role = Owner/Admin). Berisi List User dan tombol Tambah/Edit.
  4. **Database & Backup:** (Tombol "Force Backup SQL", Status Tanggal Backup Terakhir).
- **Tombol Merah Besar:** "Keluar (Logout)".

### 2. User Action
- Owner mengganti pajak dari 10% menjadi 11%, lalu tekan "Simpan".
- Kasir baru masuk, membuka Settings -> Device & Printer -> menekan "Pairing Ulang" untuk connect ke Mini Thermal Printer kasir.

### 3. Behavioral States
- **Offline State:** Pengaturan yang bersifat sinkron ke server (Ganti Nama Toko, Manajemen Pengguna) di-disable *Read Only*. Namun, Pengaturan Device & Printer (Lokal) tetap bisa diklik dan diatur walau offline.

### 4. Layout
- **Mobile Layout:** *List Group* (seperti aplikasi Setting iOS/Android asli). Memanjang ke bawah.
- **Desktop Layout:** Layout Tab. (Kiri Menu Vertikal, Kanan Konten Setting yang di-klik).
