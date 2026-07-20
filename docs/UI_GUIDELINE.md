# UI & UX Guideline
## POS TOKO MBAH UTI

### 1. Mobile First Design (Wajib)
Semua halaman UI harus dikembangkan secara Mobile-First. Ini penting mengingat operasional toko modern banyak menggunakan HP atau tablet.
Ukuran layar utama yang dioptimalkan:
- 320px (Mobile S)
- 360px (Mobile M)
- 390px (iPhone)
- 412px (Mobile L / Android Modern)
- 768px (Tablet)
- 1024px+ (Desktop)

### 2. Design System
- **Framework:** TailwindCSS
- **Component Library:** Shadcn UI
- **Typography:** Inter (San-Serif, Modern)
- **Icons:** Lucide React

### 3. Aesthetics & Theming
- **Colors:** Hindari red, blue, green polos. Gunakan HSL curated colors (Tailwind default `slate`, `emerald`, `indigo`, dll).
- **Dark Mode:** Dukung dark mode secara penuh (menggunakan class `dark:` pada Tailwind).
- **Micro-animations:** Berikan efek hover yang smooth (`transition-all duration-200`) pada button, cards, tabel. 
- **Feedback:** Selalu berikan toast/snackbar untuk setiap interaksi sukses/gagal. Gunakan Skeleton loader untuk state loading.

### 4. Usability
- Tombol aksi utama (Save, Checkout, Pay) harus mudah dijangkau dengan jempol pada perangkat mobile.
- Form input harus menggunakan tipe keyboard yang tepat (`type="number"` untuk jumlah barang/harga).
