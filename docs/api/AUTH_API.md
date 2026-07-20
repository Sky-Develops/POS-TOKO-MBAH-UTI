# AUTH API
## POS TOKO MBAH UTI

Semua API mengembalikan standar format response:
```json
{
  "success": boolean,
  "message": string,
  "data": object | array | null,
  "meta": object | null
}
```

---

### 1. Login
Mengotentikasi pengguna dan mengembalikan JWT Token.

- **Method:** `POST`
- **Route:** `/api/v1/auth/login`
- **Permission Required:** Public

**Request Body:**
```json
{
  "username": "admin123",
  "password": "secretpassword"
}
```

**Validation Rules:**
- `username`: Required, Not Blank.
- `password`: Required, Not Blank.

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "dGVzdF9yZWZyZXNoX3Rva2Vu...",
    "expiresIn": 86400
  },
  "meta": null
}
```

**Error Scenario:**
- `401 Unauthorized`: Username atau password salah.
- `400 Bad Request`: Validasi gagal (kolom kosong).

---

### 2. Current User Profile
Mendapatkan data user yang sedang login berdasarkan JWT Token.

- **Method:** `GET`
- **Route:** `/api/v1/auth/me`
- **Permission Required:** Any Authenticated Role (Owner, Admin, Kasir, Gudang)

**Request Body:** None

**Response Body (Success 200 OK):**
```json
{
  "success": true,
  "message": "User profile retrieved",
  "data": {
    "id": "uuid-123",
    "username": "admin123",
    "role": "ADMIN",
    "store_id": 1
  },
  "meta": null
}
```

**Error Scenario:**
- `401 Unauthorized`: Token expired atau tidak valid.

---

### 3. Refresh Token
Mendapatkan Access Token baru menggunakan Refresh Token.

- **Method:** `POST`
- **Route:** `/api/v1/auth/refresh`
- **Permission Required:** Public

**Request Body:**
```json
{
  "refreshToken": "dGVzdF9yZWZyZXNoX3Rva2Vu..."
}
```

**Response Body (Success 200 OK):** Sama dengan response Login.
**Error Scenario:**
- `401 Unauthorized`: Refresh token expired / dicabut.

---

### 4. Logout
Mencabut JWT atau menghapus session.

- **Method:** `POST`
- **Route:** `/api/v1/auth/logout`
- **Permission Required:** Any Authenticated Role

**Request Body:** None (menggunakan Header Bearer Token).
**Response Body:** `200 OK` (Message: "Logged out successfully").
