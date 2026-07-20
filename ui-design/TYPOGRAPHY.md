# Typography
## POS TOKO MBAH UTI

Menggunakan jenis huruf Sans-Serif modern yang tingkat keterbacaannya (*legibility*) tinggi saat menampilkan angka, seperti **Inter**, **Roboto**, atau **Outfit**.

### Hierarki Skala

1. **Heading 1 (H1) / Page Title**
   - Font Size: `24px` (`text-2xl` di Mobile), `30px` (`text-3xl` di Desktop).
   - Font Weight: `SemiBold` (600)
   - *Penggunaan:* Judul modul (Dashboard, Kasir, Pengaturan).

2. **Heading 2 (H2) / Section Title**
   - Font Size: `20px` (`text-xl`)
   - Font Weight: `SemiBold` (600)
   - *Penggunaan:* Judul grup dalam card (misal: "Ringkasan Hari Ini").

3. **Subheading**
   - Font Size: `16px` (`text-base`)
   - Font Weight: `Medium` (500)
   - *Penggunaan:* Judul fieldset, highlight nama barang di cart.

4. **Body (Text Base)**
   - Font Size: `14px` (`text-sm`)
   - Font Weight: `Regular` (400)
   - *Penggunaan:* Teks tabel, deskripsi, paragraf umum. Mayoritas UI POS akan menggunakan ukuran ini.

5. **Caption / Muted Text**
   - Font Size: `12px` (`text-xs`)
   - Font Weight: `Regular` (400)
   - *Penggunaan:* Hint pada input form, metadata struk, *timestamp* notifikasi.

6. **Button Text**
   - Font Size: `14px` (`text-sm`) atau `16px` (`text-base` untuk tombol kasir utama).
   - Font Weight: `Medium` (500)
   - *Penggunaan:* Label di dalam tombol aksi.

7. **Numbers & Currency**
   - Font Feature: Wajib menerapkan `tabular-nums` pada CSS agar digit angka tidak lompat-lompat lebarnya (monospace numbers). Sangat vital untuk tabel harga dan kembalian kasir.
