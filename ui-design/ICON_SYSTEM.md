# Icon System
## POS TOKO MBAH UTI

Seluruh ikon menggunakan standar [**Lucide React**](https://lucide.dev/). Desain garis (stroke) memberikan kesan UI yang bersih, modern, dan profesional.

### Standar Ukuran (Props `size`)
- Ikon di Bottom Navigation: `24px`
- Ikon di Tombol biasa: `18px` atau `20px`
- Ikon di dalam Input (Search): `16px`

### Standar Stroke (Props `strokeWidth`)
Selalu gunakan `strokeWidth={2}` untuk mempertahankan konsistensi visual di seluruh resolusi.

### Direktori Pemetaan Modul ke Ikon Lucide
Agar developer konsisten, ikon berikut telah dibakukan:

1. **Dashboard:** `<LayoutDashboard />`
2. **Kasir (POS):** `<Calculator />` atau `<Store />`
3. **Inventory:** `<Package2 />` atau `<Boxes />`
4. **Supplier:** `<Truck />`
5. **Member / Pelanggan:** `<Users />`
6. **Hutang / Piutang:** `<CreditCard />` atau `<Wallet />`
7. **Pembelian (Purchase):** `<ShoppingCart />`
8. **Laporan:** `<PieChart />` atau `<BarChart3 />`
9. **Notifikasi:** `<Bell />`
10. **Pengaturan:** `<Settings />`
11. **Cash Flow / Pengeluaran:** `<Receipt />`

### Ikon Aksi Standar
- Search: `<Search />`
- Tambah/Create: `<Plus />`
- Edit: `<Pencil />`
- Hapus/Delete: `<Trash2 />` (Jangan hanya `<Trash>`, gunakan versi 2).
- Simpan: `<Save />`
- Tutup/Batal: `<X />`
- Kembali: `<ChevronLeft />`
- Buka Menu Drawer: `<Menu />`
- Offline Status: `<WifiOff />`
- Syncing Status: `<RefreshCw />`
