# SUPPLIER API
## POS TOKO MBAH UTI

Mengelola data pihak ketiga pembawa barang.

---

### 1. List Supplier
- **Method:** `GET`
- **Route:** `/api/v1/suppliers`
- **Permission Required:** Owner, Admin, Gudang

**Response Body:** Array of suppliers (id, name, contact).

---

### 2. Create Supplier
- **Method:** `POST`
- **Route:** `/api/v1/suppliers`
- **Permission Required:** Owner, Admin, Gudang

**Request Body:**
```json
{
  "name": "PT. Beras Nasional",
  "contact": "08123456789",
  "address": "Jl. Raya Industri"
}
```

---

### 3. Supplier Due Reminder
Mendapatkan tagihan PO yang belum dibayar dan mendekati jatuh tempo.

- **Method:** `GET`
- **Route:** `/api/v1/suppliers/due`
- **Permission Required:** Owner, Admin

**Response Body:**
```json
{
  "success": true,
  "data": [
    {
      "supplierName": "PT. Beras Nasional",
      "poNumber": "PO-1234",
      "dueDate": "2026-07-25",
      "amountDue": 15000000
    }
  ],
  "meta": null
}
```
