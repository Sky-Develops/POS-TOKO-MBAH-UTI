# SETTINGS API
## POS TOKO MBAH UTI

Pengaturan global sistem dan konfigurasi utilitas (Misalnya untuk Print Struk).

---

### 1. Get Store Profile
- **Method:** `GET`
- **Route:** `/api/v1/settings/profile`
- **Permission Required:** Public (Bisa diakses PWA tanpa JWT untuk memuat nama toko di halaman login).

**Response Body:**
```json
{
  "success": true,
  "data": {
    "storeName": "POS TOKO MBAH UTI",
    "address": "Jl. Kemerdekaan No. 1",
    "phone": "08123456789",
    "taxRate": 10,
    "receiptFooterText": "Terima kasih atas kunjungannya!"
  }
}
```

---

### 2. Update Store Profile
- **Method:** `PUT`
- **Route:** `/api/v1/settings/profile`
- **Permission Required:** Owner, Admin

**Request Body:** (Sama dengan Response Get Store Profile).

**Validation Rules:**
- `storeName`: Not blank.
- `taxRate`: Numeric >= 0.

---

### 3. Force Trigger Backup
Memaksa Backend menjalankan script `pg_dump`.

- **Method:** `POST`
- **Route:** `/api/v1/settings/backup`
- **Permission Required:** Owner
