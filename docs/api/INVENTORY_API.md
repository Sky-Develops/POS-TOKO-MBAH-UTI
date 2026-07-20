# INVENTORY API
## POS TOKO MBAH UTI

Mengelola master barang (Katalog) dan pergerakan stok (Stock Movement).

---

### 1. List Items
Mengambil daftar barang untuk halaman Inventory atau pencarian POS Offline.

- **Method:** `GET`
- **Route:** `/api/v1/inventory/items`
- **Permission Required:** Any Authenticated Role (Gudang, Owner, Admin, Kasir)

**Request Params:**
- `search` (optional): Filter by name or barcode
- `categoryId` (optional)
- `page`, `size`

**Response Body:** Array of items (id, barcode, name, sellPrice, currentStock, minStock, categoryId).

---

### 2. Create Item
Menambah master barang baru.

- **Method:** `POST`
- **Route:** `/api/v1/inventory/items`
- **Permission Required:** Owner, Admin, Gudang

**Request Body:**
```json
{
  "barcode": "8999999123456",
  "name": "Beras Makmur 5kg",
  "categoryId": 1,
  "minStock": 5,
  "basePrice": 60000,
  "sellPrice": 65000
}
```
*Catatan: `currentStock` awal adalah 0. Stok ditambahkan via modul Purchase (Pembelian) atau Stock Adjustment.*

**Validation:**
- `barcode`: Unique.
- `basePrice` & `sellPrice`: Numeric > 0.
- `sellPrice` > `basePrice`.

**Error Scenario:**
- `400 Bad Request`: Barcode sudah ada.

---

### 3. Update Item
Mengubah data master barang.

- **Method:** `PUT`
- **Route:** `/api/v1/inventory/items/{itemId}`
- **Permission Required:** Owner, Admin, Gudang

---

### 4. Delete Item (Soft Delete)
Menonaktifkan barang agar tidak muncul di POS.

- **Method:** `DELETE`
- **Route:** `/api/v1/inventory/items/{itemId}`
- **Permission Required:** Owner, Admin

---

### 5. Stock Adjustment (Stock Opname)
Penyesuaian stok manual akibat barang rusak, hilang, atau salah hitung.

- **Method:** `POST`
- **Route:** `/api/v1/inventory/adjustments`
- **Permission Required:** Owner, Admin, Gudang

**Request Body:**
```json
{
  "itemId": "uuid-123",
  "type": "OUT",
  "qty": 2,
  "reason": "Barang rusak digigit tikus"
}
```
**Response Body (Success 201):** Menyimpan record ke tabel `stock_movement` dan `stock_adjustment`, serta memotong `current_stock` di tabel master.
