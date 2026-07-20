# LOGIN WIREFRAME
## POS TOKO MBAH UTI

**Tujuan Halaman:** 
Gerbang masuk utama aplikasi. Melakukan otentikasi User (Kasir, Admin, Gudang, Owner) dan sinkronisasi awal *master data* saat sukses login.

### 1. Komponen Tampil
- **Logo Area:** Icon/Logo Toko Mbah Uti di tengah atas.
- **Title:** "Masuk ke POS Toko Mbah Uti".
- **Form Card:**
  - `Input Text` (Username) + Icon User.
  - `Input Password` + Icon Lock + Toggle Eye (Show/Hide).
- **Primary Button:** "Masuk" (`w-full`, Solid Indigo).
- **Footer:** Teks versi aplikasi ("v1.0.0").
- **Offline Banner:** (Tersembunyi jika online) Muncul jika PWA mendeteksi tidak ada internet di halaman Login.

### 2. User Action
- Mengisi username dan password.
- Menekan tombol enter atau klik "Masuk".
- Klik icon mata untuk melihat password yang diketik.

### 3. Behavioral States
- **Empty State:** N/A.
- **Loading State:** Tombol "Masuk" berubah menjadi spinner berputar dan teks "Memeriksa...". Form di-disable.
- **Error State:** Border input menjadi merah. Muncul teks merah di bawah form "Username atau Password salah".
- **Offline State:** Login tetap bisa dilakukan jika PWA sebelumnya sudah pernah caching JWT di browser. Jika belum pernah login sama sekali di HP tersebut, muncul notifikasi toast "Anda harus terhubung internet untuk login pertama kali".

### 4. Layout
- **Mobile Layout:** 
  - 1 Kolom penuh. Margin sisi kiri kanan minimal 16px. Form berada di tengah vertikal layar.
- **Tablet & Desktop Layout:**
  - Split screen (2 kolom). 
  - Sebelah kiri: Ilustrasi/Gambar branding toko. 
  - Sebelah kanan: Form Login Card berada di tengah dengan lebar maksimal `400px`.
