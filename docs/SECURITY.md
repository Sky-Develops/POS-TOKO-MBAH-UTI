# Security Guideline
## POS TOKO MBAH UTI

### 1. Authentication & Authorization
- Menggunakan **Spring Security** di Backend.
- Token menggunakan **JWT (JSON Web Token)**.
- Password dihash menggunakan **Bcrypt** (strength minimal 10).
- RBAC (Role-Based Access Control) diterapkan: (Role: Admin, Kasir).

### 2. API Security
- Validasi input ketat (mencegah SQL Injection dan XSS) menggunakan validation framework.
- CORS dikonfigurasi hanya untuk domain frontend yang diizinkan.
- Rate limiting pada endpoint login.

### 3. Data Privacy
- Data sensitif pelanggan tidak diexpose sembarangan.
- Backup database harus dienkripsi/disimpan aman.
