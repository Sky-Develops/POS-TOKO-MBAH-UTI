# MEMBER API
## POS TOKO MBAH UTI

Mengelola data pelanggan (Customer / Member). Sangat dibutuhkan untuk sistem Kasbon / Hutang.

---

### 1. Search Member
Fitur khusus untuk POS Offline saat butuh mencari ID Member dengan cepat menggunakan nomor HP.

- **Method:** `GET`
- **Route:** `/api/v1/members/search`
- **Permission Required:** Any Authenticated Role (terutama Kasir)

**Request Params:**
- `query`: "0812" atau "Budi"

**Response Body:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-123",
      "name": "Budi Santoso",
      "phone": "08123456789",
      "totalPoints": 150
    }
  ]
}
```

---

### 2. Create Member
Menambah pelanggan baru (Bisa dilakukan langsung dari layar Kasir).

- **Method:** `POST`
- **Route:** `/api/v1/members`
- **Permission Required:** Owner, Admin, Kasir

**Request Body:**
```json
{
  "name": "Siti Aisyah",
  "phone": "085712341234",
  "address": "Jl. Mawar 2"
}
```

**Validation:**
- `phone`: Unique.

---

### 3. Member History (Point & Debt)
Melihat riwayat belanja, akumulasi poin, dan sisa hutang member tertentu.

- **Method:** `GET`
- **Route:** `/api/v1/members/{memberId}/history`
- **Permission Required:** Owner, Admin, Kasir

**Response Body:**
```json
{
  "success": true,
  "data": {
    "totalSpent": 1500000,
    "totalPoints": 150,
    "outstandingDebt": 0,
    "lastVisit": "2026-07-19T14:00:00Z"
  }
}
```
