# DASHBOARD API
## POS TOKO MBAH UTI

Dashboard mengembalikan data agregasi. Endpoint didesain terpisah agar frontend bisa me-load komponen secara asinkron tanpa memblokir layar utama.

---

### 1. Daily Summary
Mendapatkan ringkasan pendapatan dan profit hari ini.

- **Method:** `GET`
- **Route:** `/api/v1/dashboard/summary`
- **Permission Required:** Owner, Admin

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "Summary retrieved",
  "data": {
    "revenueToday": 2500000,
    "profitToday": 500000,
    "totalTransactions": 142
  },
  "meta": null
}
```
**Error Scenario:**
- `403 Forbidden`: Diakses oleh Kasir / Gudang.

---

### 2. Low Stock Alert
Mendapatkan daftar barang yang stoknya `<= min_stock`.

- **Method:** `GET`
- **Route:** `/api/v1/dashboard/low-stock`
- **Permission Required:** Owner, Admin, Gudang

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "Low stock retrieved",
  "data": [
    {
      "itemId": "uuid-abc",
      "name": "Beras Makmur 5kg",
      "currentStock": 2,
      "minStock": 5
    }
  ],
  "meta": null
}
```

---

### 3. Expiring Item Alert
Mendapatkan daftar barang yang kedaluwarsa < 90 hari.

- **Method:** `GET`
- **Route:** `/api/v1/dashboard/expiring-items`
- **Permission Required:** Owner, Admin, Gudang

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "Expiring items retrieved",
  "data": [
    {
      "batchId": "uuid-xyz",
      "itemName": "Susu Kental Manis",
      "expiredDate": "2026-08-10",
      "daysLeft": 21
    }
  ],
  "meta": null
}
```

---

### 4. Financial Alerts
Mendapatkan ringkasan hutang jatuh tempo (Pelanggan) dan tagihan jatuh tempo (Supplier).

- **Method:** `GET`
- **Route:** `/api/v1/dashboard/financial-alerts`
- **Permission Required:** Owner, Admin

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "Financial alerts retrieved",
  "data": {
    "outstandingCustomerDebt": 1200000,
    "supplierDueTotal": 5000000
  },
  "meta": null
}
```
