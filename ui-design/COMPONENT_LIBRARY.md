# Component Library
## POS TOKO MBAH UTI

Dokumen ini melist status (states) dari komponen UI mandiri. Acuan utamanya adalah *Shadcn UI* dengan kostumisasi.

### 1. Basic Components
- **Button:**
  - *Variants:* Primary (Solid Indigo), Secondary (Outline), Destructive (Solid Rose), Ghost (Tanpa latar).
  - *States:* Default, Hover, Active/Pressed, Disabled (Opacity 50%), Loading (Muter spinner + Disabled).
- **Input & Search:**
  - *States:* Default, Focus (Ring Indigo), Error (Border Rose + Text Merah di bawah form), Disabled (Bg abu-abu).
- **Select / Dropdown:** Custom styling agar mudah di-_tap_ jari di mobile.
- **DatePicker:** Calendar popover. Khusus mobile direkomendasikan pakai *Native Date Input* (`<input type="date">`) karena UI kalender bawaan HP (Android/iOS) jauh lebih nyaman dijempol daripada komponen custom kalender web.

### 2. Data Display
- **Card:** Rounded sudut menengah (`rounded-xl` atau `rounded-2xl`). Subtle shadow `shadow-sm`.
- **Table:** 
  - Khusus Desktop: Tabel klasik dengan Header dan Row Border.
  - Khusus Mobile: Tabel horizontal TIDAK disarankan. Harus diconvert menjadi layout **List of Cards** agar responsif dan tidak perlu scroll ke samping.
- **Badge:** Komponen penanda status (Pill). `Success` (Hijau), `Warning` (Kuning), `Danger` (Merah).
- **Empty State:** Ilustrasi ringan (Icon besar) + Pesan (Contoh: "Keranjang masih kosong").

### 3. Feedback & Overlay
- **Dialog (Modal):** Digunakan untuk konfirmasi "Yakin Ingin Menghapus?".
- **Drawer / Bottom Sheet:** Digunakan khusus di Mobile sebagai ganti Modal. Drawer ditarik dari bawah layar ke atas. Sangat ergonomis untuk *Thumb Zone*.
- **Toast / Snackbar:** Muncul di pojok kanan atas (Desktop) atau melayang di bawah (Mobile). Otomatis hilang dalam 3 detik.
- **Skeleton / Loading:** Menampilkan efek _shimmer_ abu-abu menyerupai layout saat menunggu data API. Tidak memakai loading spinner bulat di tengah layar kecuali sangat terpaksa.

### 4. Offline Mode Components (Khusus PWA)
- **Offline Banner:** Bar tipis warna merah (atau abu-abu peringatan) di bawah App Header bertuliskan "Anda Sedang Offline. Data disimpan lokal."
- **Sync Status Badge (POS):**
  - *Pending Sync:* Ikon awan abu-abu dengan jarum jam.
  - *Syncing:* Ikon rotasi panah memutar beranimasi pelan.
  - *Sync Success:* Ikon Checkmark Hijau kecil di list riwayat.
  - *Sync Failed:* Ikon Silang Merah.
