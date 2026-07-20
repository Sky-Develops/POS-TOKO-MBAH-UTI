# Offline Sync Architecture
## POS TOKO MBAH UTI

Penjelasan mendalam struktur sinkronisasi offline.

### 1. Tabel Server `sync_queue`
Meski antrean utama (`sync_queue`) berada di *IndexedDB* milik client PWA, server juga diwajibkan (secara opsional) merekam payload mentah dari PWA yang gagal diproses (Status: FAILED). Ini krusial agar developer bisa melakukan investigasi mengapa sebuah payload dari HP Kasir gagal masuk ke database utama.

**Kolom Penting:**
- `DEVICE_ID` (String): ID Unik HP (misal: MD5 dari UserAgent + Random Salt yang disave di LocalStorage). Berguna mengetahui Kasir mana/HP mana yang bermasalah.
- `TRANSACTION_UUID` (UUIDv4): Di-generate via library JS `uuid` di frontend PWA pada saat menekan "Bayar". Menjamin tidak ada ID berulang meski banyak Kasir berjualan di saat offline bersamaan.
- `PAYLOAD` (JSONB): Merekam mentah-mentah Body Request. Contoh:
  ```json
  {
    "invoice_no": "INV-260720-001",
    "cashier_id": "uuid-1234",
    "items": [
      { "item_id": "uuid-abcd", "qty": 2, "price": 10000 }
    ]
  }
  ```

### 2. Status Sinkronisasi PWA (IndexedDB)
Di sisi Client (HP), tabel lokal memiliki *State Machine*:
- **PENDING:** Transaksi baru dibuat saat koneksi mati. Menunggu dieksekusi.
- **SYNCING:** HP mulai online. Worker menembak API backend `POST /api/sync`.
- **SYNCED:** Backend menjawab `HTTP 201 Created` / `HTTP 200 OK`. PWA langsung mendelete JSON dari antrean lokal.
- **FAILED:** Backend menjawab `HTTP 400 Bad Request` (contoh: Barang sudah di-delete admin, error fatal). Transaksi ini mandek di HP kasir dengan indikator warna Merah.

### 3. Kenapa UUID dan bukan Auto-Increment?
Jika `sales.id` menggunakan `SERIAL` (1,2,3), saat Offline, Kasir A dan Kasir B sama-sama membuat nota baru. Kasir A men-set ID lokalnya ke `101`, Kasir B juga menset ke `101`. Saat jaringan aktif, keduanya di-sync ke server, dan Database akan menolak salah satu akibat pelanggaran `PRIMARY KEY`.
Dengan **UUID**, Kasir A membuat ID `x9a7...`, Kasir B membuat ID `c3b2...`. Saat sync, 100% dijamin mulus (Conflict-Free Replication).
