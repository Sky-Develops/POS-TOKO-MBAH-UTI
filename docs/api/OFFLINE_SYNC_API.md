# OFFLINE SYNC API
## POS TOKO MBAH UTI

**[CRITICAL]** Endpoint ini adalah nyawa dari kapabilitas PWA Offline. PWA di frontend memiliki `sync_queue` yang diproses secara *Background Sync*.

---

### 1. Push Pending Transactions (Sync Up)
Mengirimkan transaksi yang terjadi saat Kasir sedang Offline.

- **Method:** `POST`
- **Route:** `/api/v1/sync/push`
- **Permission Required:** Kasir, Admin, Owner

**Request Body:**
Array of Payload dari `sync_queue`. Berisi kombinasi transaksi Sales.
```json
{
  "deviceId": "browser-fingerprint-abc",
  "transactions": [
    {
      "transactionUuid": "uuid-sales-1",
      "type": "SALES",
      "payload": { ... } // Sama dengan format Request Body Create Sales
    },
    {
      "transactionUuid": "uuid-sales-2",
      "type": "SALES",
      "payload": { ... }
    }
  ]
}
```

**Response Body (Success 200 OK):**
Backend tidak boleh menolak request kecuali format JSON corrupt. Jika ada *Conflict Stock*, backend harus tetap memproses insert tabel `sales`, membiarkan `current_stock` negatif, dan memberikan array ID yang berkonflik agar PWA tahu.
```json
{
  "success": true,
  "message": "Sync completed",
  "data": {
    "syncedIds": ["uuid-sales-1", "uuid-sales-2"],
    "failedIds": [],
    "conflictAlerts": [
      {
        "itemId": "uuid-item1",
        "message": "Stok minus terdeteksi setelah sinkronisasi."
      }
    ]
  }
}
```

---

### 2. Pull Server Update (Sync Down)
PWA butuh data Master Barang (Inventory), Members terbaru untuk di-cache di IndexedDB/LocalForage PWA.

- **Method:** `GET`
- **Route:** `/api/v1/sync/pull`
- **Permission Required:** Any Authenticated Role

**Request Params:**
- `lastSyncTimestamp` (optional): Mengambil data yang berubah SEJAK waktu ini (Differential Sync).

**Response Body:**
```json
{
  "success": true,
  "data": {
    "items": [ ... ],
    "members": [ ... ],
    "categories": [ ... ]
  },
  "meta": {
    "serverTimestamp": "2026-07-20T10:00:00Z"
  }
}
```
PWA akan me-replace IndexedDB mereka dengan payload ini.
