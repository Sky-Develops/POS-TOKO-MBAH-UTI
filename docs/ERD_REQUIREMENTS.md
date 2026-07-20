# ERD Conceptual Requirements
## POS TOKO MBAH UTI

Dokumen ini adalah landasan sebelum masuk ke tahapan (Phase 3) Database Design. Ini mendefinisikan entitas data yang akan diterjemahkan ke dalam Tabel SQL (PostgreSQL).

### Entitas Master Data
1. **users**
   - Data akun login (Username, Password, Role, Status Aktif).
2. **branches (Untuk Multi Cabang - Coming Soon)**
   - Data toko (Nama Toko, Alamat, Telp). Semua tabel transaksional akan menempel pada `branch_id`.
3. **categories**
   - Kategori inventaris (Misal: Sembako, Rokok, Minuman).
4. **items**
   - Master Barang (Barcode, Nama, Kategori ID, Min Stock, Harga Dasar/Beli, Harga Jual).
5. **suppliers**
   - Master Pihak Ketiga (Nama, Telp, Alamat).
6. **members**
   - Master Pelanggan loyal / tukang kasbon (Nama, Telp, Alamat, Total Poin).

### Entitas Inventory & Pergerakan
7. **item_batches**
   - Untuk menampung multi-kedaluwarsa (Item ID, Qty, Expired Date).
8. **stock_movements**
   - Tabel history pergerakan stok (Item ID, Type: IN/OUT, Qty, Alasan: Retur/Terjual/Expired/Opname).

### Entitas Penjualan (POS)
9. **sales_transactions**
   - Header nota (Nomor Nota, Tanggal, User Kasir ID, Member ID (optional), Total Harga, Diskon, Pajak, Grand Total, Tipe Bayar).
10. **sales_details**
    - Item keranjang belanja (Transaction ID, Item ID, Qty, Harga Satuan saat transaksi, Subtotal).

### Entitas Pembelian & Supplier
11. **purchase_orders**
    - Nota beli ke gudang (Nomor PO, Tanggal, Supplier ID, User Gudang ID, Status: Pending/Received, Grand Total, Tipe Bayar, Tanggal Jatuh Tempo).
12. **purchase_details**
    - Rincian barang beli (PO ID, Item ID, Qty Beli, Harga Beli Satuan).

### Entitas Keuangan
13. **customer_debts (Hutang Pelanggan)**
    - Catatan piutang toko (Member ID, Sales Transaction ID, Nominal Hutang, Jatuh Tempo, Status: Lunas/Belum).
14. **debt_payments**
    - Catatan cicilan hutang pelanggan (Debt ID, Nominal Bayar, Tanggal, Kasir ID).
15. **expenses**
    - Catatan biaya toko (Nama Pengeluaran, Nominal, Tanggal, User ID).
16. **cash_flows**
    - Jurnal umum (Tanggal, Tipe: Masuk/Keluar, Sumber: Penjualan/Pembelian/Hutang/Expense, Nominal, Saldo Akhir).
