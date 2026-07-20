# PURCHASE API
## POS TOKO MBAH UTI

Mengelola Purchase Order (PO) dan penerimaan barang dari Supplier.

---

### 1. Create Purchase (Goods Receipt)
Merekam kedatangan barang dari supplier. Transaksi ini akan **Otomatis menambah current_stock** di Inventory.

- **Method:** `POST`
- **Route:** `/api/v1/purchases`
- **Permission Required:** Gudang, Owner, Admin

**Request Body:**
```json
{
  "supplierId": "uuid-supplier",
  "paymentType": "TEMPO",
  "dueDate": "2026-08-01",
  "items": [
    {
      "itemId": "uuid-item1",
      "qty": 50,
      "basePrice": 50000,
      "expiredDate": "2027-01-01"
    }
  ]
}
```

**Validation Rules:**
- `items`: Minimal 1 item.
- `basePrice`: > 0. (Jika harga beli naik, Master Item `basePrice` bisa diupdate otomatis lewat logic Backend).
- `dueDate`: Wajib diisi jika `paymentType` == "TEMPO".

**Response Body (Success 201 Created):**
Mengembalikan data `purchaseId` dan `grandTotal`.

---

### 2. Purchase History
Daftar histori pembelian ke supplier.

- **Method:** `GET`
- **Route:** `/api/v1/purchases`
- **Permission Required:** Owner, Admin, Gudang

---

### 3. Purchase Detail
Melihat rincian barang apa saja yang dibeli pada 1 nota PO.

- **Method:** `GET`
- **Route:** `/api/v1/purchases/{purchaseId}`
- **Permission Required:** Owner, Admin, Gudang
