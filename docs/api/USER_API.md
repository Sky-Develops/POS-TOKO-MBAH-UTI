# USER API
## POS TOKO MBAH UTI

Modul untuk manajemen karyawan toko.

---

### 1. List User
Mengambil daftar karyawan.

- **Method:** `GET`
- **Route:** `/api/v1/users`
- **Permission Required:** Owner

**Request Params:**
- `page` (optional): Default 1
- `size` (optional): Default 10
- `role_id` (optional): Filter by role

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": "uuid-123",
      "username": "budi_kasir",
      "role": "KASIR",
      "isActive": true
    }
  ],
  "meta": {
    "page": 1,
    "size": 10,
    "totalElements": 5
  }
}
```

---

### 2. Create User
Menambahkan karyawan baru.

- **Method:** `POST`
- **Route:** `/api/v1/users`
- **Permission Required:** Owner

**Request Body:**
```json
{
  "username": "budi_kasir",
  "password": "Password123!",
  "role_id": 3
}
```

**Validation Rules:**
- `username`: Required, Unique, min 4 chars.
- `password`: Required, Strong password.
- `role_id`: Required, Must exist in DB.

**Response Body (Success 201 Created):** Data user tanpa password.
**Error Scenario:**
- `400 Bad Request`: Username sudah dipakai.
- `403 Forbidden`: Admin/Kasir mencoba membuat akun.

---

### 3. Update User
Mengubah data karyawan (termasuk reset password atau blokir akun).

- **Method:** `PUT`
- **Route:** `/api/v1/users/{userId}`
- **Permission Required:** Owner

**Request Body:**
```json
{
  "username": "budi_kasir",
  "role_id": 3,
  "isActive": false,
  "password": "NewPassword123!" 
}
```
*(Password opsional)*

**Response Body (Success 200 OK):** Data user terupdate.

---

### 4. Delete User (Soft Delete)
Menonaktifkan karyawan secara permanen.

- **Method:** `DELETE`
- **Route:** `/api/v1/users/{userId}`
- **Permission Required:** Owner

**Response Body (Success 200 OK):** `{ "success": true, "message": "User deleted" }`
**Error Scenario:**
- `403 Forbidden`: Mencoba menghapus Super Admin/Owner terakhir.
