# DEBT API
## POS TOKO MBAH UTI

Mengelola Hutang Pelanggan (Kasbon).

---

### 1. Create Customer Debt
*Tidak diexpose secara langsung*. Endpoint ini digabung secara internal di backend ketika Kasir memanggil `POST /api/v1/sales` dengan `paymentType` = `KASBON`. 
Backend secara otomatis akan insert ke tabel `sales` lalu dilanjut insert ke `customer_debt`.

---

### 2. Pay Debt (Angsuran/Pelunasan)
Mencatat pembayaran tagihan hutang pelanggan.

- **Method:** `POST`
- **Route:** `/api/v1/debts/{debtId}/payments`
- **Permission Required:** Admin, Kasir, Owner

**Request Body:**
```json
{
  "amountPaid": 50000
}
```

**Response Body (Success 201):**
```json
{
  "success": true,
  "message": "Payment recorded",
  "data": {
    "remainingDebt": 10000,
    "status": "BELUM_LUNAS"
  }
}
```

**Validation:**
- `amountPaid` > 0.
- `amountPaid` tidak boleh melebihi `remainingDebt`.

**Error Scenario:**
- `400 Bad Request`: Jumlah bayar melebihi sisa hutang.

---

### 3. Debt History / List
Daftar hutang pelanggan yang belum lunas.

- **Method:** `GET`
- **Route:** `/api/v1/debts`
- **Permission Required:** Admin, Kasir, Owner

**Request Params:**
- `status`: "BELUM_LUNAS" atau "LUNAS"
- `memberId`

---

### 4. Debt Reminder
Digunakan oleh background job atau admin untuk meresolve hutang yang jatuh tempo esok hari.

- **Method:** `GET`
- **Route:** `/api/v1/debts/due-reminder`
