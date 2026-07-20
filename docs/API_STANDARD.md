# API Standard
## POS TOKO MBAH UTI

### REST API Principles
1. **Resource Based Naming:** Gunakan noun (kata benda) bukan verb (kata kerja).
   - Benar: `GET /api/v1/inventory/items`
   - Salah: `GET /api/v1/inventory/getItems`
2. **Pluralization:** Gunakan kata jamak untuk collection resource.
   - `/api/v1/members`
3. **HTTP Methods:**
   - `GET`: Mengambil data.
   - `POST`: Membuat data baru.
   - `PUT`: Update data secara keseluruhan (replace).
   - `PATCH`: Update data sebagian (partial).
   - `DELETE`: Menghapus data.

### Response Format
Semua response API dibungkus (wrapped) dalam format standard:

```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": { ... },
  "errors": null,
  "meta": {
    "timestamp": "2026-07-20T10:00:00Z"
  }
}
```

### Pagination Format
```json
{
  ...
  "data": [ ... ],
  "meta": {
    "page": 1,
    "size": 20,
    "totalElements": 150,
    "totalPages": 8,
    "timestamp": "2026-07-20T10:00:00Z"
  }
}
```

### Error Handling
HTTP Status code yang benar:
- `200 OK`: Sukses GET/PUT/PATCH
- `201 Created`: Sukses POST
- `204 No Content`: Sukses DELETE
- `400 Bad Request`: Validation error
- `401 Unauthorized`: Token invalid/expired
- `403 Forbidden`: Tidak punya hak akses
- `404 Not Found`: Resource tidak ada
- `500 Internal Server Error`: Kesalahan server (jangan tampilkan stack trace)
