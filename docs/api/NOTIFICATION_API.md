# NOTIFICATION API
## POS TOKO MBAH UTI

Modul untuk membaca alert sistem. Polling bisa dilakukan dari frontend setiap 5 menit.

---

### 1. List Notifications
Mendapatkan semua notifikasi pengguna (Role based).

- **Method:** `GET`
- **Route:** `/api/v1/notifications`
- **Permission Required:** Authenticated User

**Request Params:**
- `isRead` (boolean, optional)

**Response Body:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-111",
      "title": "Stok Menipis",
      "message": "Stok Beras Makmur tersisa 2",
      "type": "WARNING",
      "isRead": false,
      "createdAt": "2026-07-20T10:00:00Z"
    }
  ],
  "meta": null
}
```

---

### 2. Unread Count
Mendapatkan jumlah badge unread lonceng notifikasi.

- **Method:** `GET`
- **Route:** `/api/v1/notifications/unread-count`
- **Permission Required:** Authenticated User

**Response Body:**
```json
{
  "success": true,
  "data": { "count": 3 }
}
```

---

### 3. Mark As Read
Mengubah status notifikasi menjadi telah dibaca.

- **Method:** `PUT`
- **Route:** `/api/v1/notifications/{id}/read`
- **Permission Required:** Authenticated User (Pemilik Notif)
