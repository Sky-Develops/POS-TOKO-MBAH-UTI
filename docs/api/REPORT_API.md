# REPORT API
## POS TOKO MBAH UTI

Mengembalikan data agregat untuk pembuatan laporan keuangan. Modul ini *read-only* dan sering kali memiliki query yang kompleks (Group By, Sum).

---

### 1. Sales Report
- **Method:** `GET`
- **Route:** `/api/v1/reports/sales`
- **Permission Required:** Owner, Admin

**Request Params:**
- `startDate` (e.g. 2026-07-01)
- `endDate` (e.g. 2026-07-31)
- `groupBy` (optional): "daily", "weekly", "monthly"

**Response Body:**
```json
{
  "success": true,
  "data": {
    "totalRevenue": 45000000,
    "totalTransactions": 1400,
    "chartData": [
      { "date": "2026-07-01", "revenue": 1500000 },
      { "date": "2026-07-02", "revenue": 2000000 }
    ]
  }
}
```

---

### 2. Profit Report (Laba / Rugi)
Menghitung `(Sales.qty * Sales.sellPrice) - (Sales.qty * Item.basePrice) - Expenses`.

- **Method:** `GET`
- **Route:** `/api/v1/reports/profit`
- **Permission Required:** Owner

---

### 3. Cash Flow Report
Laporan aliran kas masuk dan kas keluar harian.

- **Method:** `GET`
- **Route:** `/api/v1/reports/cashflow`
- **Permission Required:** Owner, Admin

---

### 4. Inventory Report (Stok Keluar Masuk)
Mengambil data mutasi stok dari tabel `stock_movement`.

- **Method:** `GET`
- **Route:** `/api/v1/reports/inventory`
- **Permission Required:** Owner, Admin, Gudang
