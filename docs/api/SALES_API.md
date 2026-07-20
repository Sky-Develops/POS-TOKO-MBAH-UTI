# SALES API
## POS TOKO MBAH UTI

Endpoint inti untuk Kasir (Point of Sale).

---

### 1. Create Sales (Checkout)
Mencatat transaksi penjualan. Endpoint ini didesain bisa dipanggil oleh sistem *Auto Sync* (Offline PWA) sehingga WAJIB menerima `id` dari client berupa UUID.

- **Method:** `POST`
- **Route:** `/api/v1/sales`
- **Permission Required:** Kasir, Admin, Owner

**Request Body:**
```json
{
  "id": "uuid-dari-client-pwa", 
  "memberId": null,
  "paymentType": "TUNAI",
  "subtotal": 100000,
  "discount": 0,
  "tax": 10000,
  "grandTotal": 110000,
  "amountTendered": 150000,
  "createdAt": "2026-07-20T14:30:00Z",
  "items": [
    {
      "itemId": "uuid-item1",
      "qty": 2,
      "unitPrice": 50000,
      "subtotal": 100000
    }
  ]
}
```

**Validation Rules:**
- `id`: Harus UUID valid. Backend akan insert dengan ID ini. Jika ID sudah ada (Duplikat), anggap Idempotent (kembalikan 200 OK tanpa error agar PWA menganggap sukses).
- Jika `paymentType` == "KASBON", `memberId` **wajib diisi**.
- `qty` > 0. `unitPrice` >= 0.

**Response Body (Success 201 Created):**
```json
{
  "success": true,
  "message": "Sales created",
  "data": {
    "invoiceNo": "INV-260720-001"
  }
}
```

**Error Scenario:**
- `400 Bad Request`: Validasi perhitungan salah (Subtotal client != Subtotal hitungan server).
- `400 Bad Request`: Qty > Current Stock (Tergantung kebijakan toko, jika diizinkan minus, lewati error ini).

---

### 2. Print Receipt
Mendapatkan format JSON yang siap diterjemahkan ke library printer ESC/POS (Bluetooth).

- **Method:** `GET`
- **Route:** `/api/v1/sales/{salesId}/receipt`
- **Permission Required:** Kasir, Admin, Owner
