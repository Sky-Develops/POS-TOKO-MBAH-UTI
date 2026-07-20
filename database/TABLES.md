# Tabel & Kamus Data
## POS TOKO MBAH UTI

Sistem ini didesain untuk PostgreSQL.

*Aturan Umum:*
- Tabel master menggunakan PK `BIGSERIAL` (agar ringan saat join).
- Tabel transaksional WAJIB menggunakan PK `UUID` untuk menghindari konflik ID saat insert dari Local Database (PWA Offline) ke Server.
- Setiap tabel disarankan memiliki kolom audit standar: `created_at`, `updated_at`, `created_by`, `updated_by`, dan `is_deleted` (untuk Soft Delete).

---

### 1. AUTH & USER

**`users`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | Offline ready ID |
| `username` | VARCHAR(50) | UK, NOT NULL | Login ID |
| `password` | VARCHAR(255) | NOT NULL | Bcrypt Hash |
| `role_id` | BIGINT | FK | Relasi ke `roles` |
| `store_id` | BIGINT | FK | Multi-cabang support |

**`roles`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | BIGSERIAL | PK | |
| `name` | VARCHAR(50) | UK, NOT NULL | OWNER, ADMIN, KASIR, GUDANG |

**`permissions`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | BIGSERIAL | PK | |
| `role_id` | BIGINT | FK | |
| `module_name` | VARCHAR(50) | NOT NULL | |
| `can_read` | BOOLEAN | DEFAULT false | |
| `can_write` | BOOLEAN | DEFAULT false | |

---

### 2. MASTER DATA

**`categories`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | BIGSERIAL | PK | |
| `name` | VARCHAR(100) | NOT NULL | |

**`item_stock`** (Master Barang)
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | Offline ready |
| `barcode` | VARCHAR(100) | UK | |
| `name` | VARCHAR(255) | NOT NULL | |
| `category_id` | BIGINT | FK | |
| `current_stock`| NUMERIC | DEFAULT 0 | Total stok aktual |
| `min_stock` | NUMERIC | DEFAULT 0 | Limit peringatan notifikasi |
| `base_price` | NUMERIC | NOT NULL | Harga modal rata-rata (HPP) |
| `sell_price` | NUMERIC | NOT NULL | Harga jual |

**`members`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | Offline ready |
| `name` | VARCHAR(255) | NOT NULL | |
| `phone` | VARCHAR(20) | UK | |
| `total_points` | INTEGER | DEFAULT 0 | |

**`suppliers`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | |
| `name` | VARCHAR(255) | NOT NULL | |
| `contact` | VARCHAR(50) | | |

---

### 3. TRANSAKSI (POS & PURCHASE)

**`sales`** (Header Penjualan)
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | Wajib UUID karena di-generate di HP Kasir saat offline |
| `invoice_no` | VARCHAR(50) | UK | Auto-generate format `INV-YYMMDD-XXX` |
| `cashier_id` | UUID | FK | Kasir yang melayani |
| `member_id` | UUID | FK (NULL) | Boleh null jika pelanggan biasa |
| `subtotal` | NUMERIC | NOT NULL | |
| `discount` | NUMERIC | DEFAULT 0 | |
| `tax` | NUMERIC | DEFAULT 0 | |
| `grand_total` | NUMERIC | NOT NULL | |
| `payment_type`| VARCHAR(20) | NOT NULL | TUNAI / KASBON / TRANSFER |
| `sync_status` | VARCHAR(20) | NOT NULL | SYNCED (Status dari offline PWA) |
| `created_at` | TIMESTAMP | NOT NULL | Waktu transaksi aktual (dari HP) |

**`sales_item`** (Detail Penjualan)
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | |
| `sales_id` | UUID | FK | |
| `item_id` | UUID | FK | |
| `qty` | NUMERIC | NOT NULL | |
| `unit_price` | NUMERIC | NOT NULL | Harga saat transaksi (Mencegah masalah jika master harga diubah) |
| `subtotal` | NUMERIC | NOT NULL | |

*(Tabel Purchase, Purchase_Item, Return mengikuti pola yang identik dengan Sales).*

---

### 4. HUTANG

**`customer_debt`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | |
| `sales_id` | UUID | FK, UK | One-to-One dengan Sales invoice |
| `member_id` | UUID | FK | |
| `total_debt` | NUMERIC | NOT NULL | |
| `remaining_debt`| NUMERIC| NOT NULL | Sisa hutang |
| `due_date` | DATE | NOT NULL | Tanggal jatuh tempo |
| `status` | VARCHAR(20) | NOT NULL | LUNAS / BELUM_LUNAS |

**`customer_debt_payment`**
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | |
| `debt_id` | UUID | FK | |
| `amount_paid` | NUMERIC | NOT NULL | |
| `payment_date`| TIMESTAMP | NOT NULL | |

---

### 5. KEUANGAN (CASH FLOW)

**`cash_flow`** (Buku Besar Harian)
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | |
| `transaction_date`| DATE | NOT NULL | |
| `type` | VARCHAR(10) | NOT NULL | IN / OUT |
| `source` | VARCHAR(50) | NOT NULL | SALES, PURCHASE, DEBT_PAY, EXPENSE |
| `reference_id`| UUID | | Menyimpan ID Sales / Purchase terkait |
| `amount` | NUMERIC | NOT NULL | |

---

### 6. OFFLINE SYNC

**`sync_queue`** (Penyimpanan antrean dari client saat jaringan gagal sinkron/konflik)
| Kolom | Tipe Data | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PK | |
| `device_id` | VARCHAR(255) | NOT NULL | Identifikasi perangkat PWA (Fingerprint) |
| `transaction_uuid`| UUID | UK | ID dari client |
| `payload` | JSONB | NOT NULL | Seluruh isi object JSON transaksi |
| `status` | VARCHAR(20) | NOT NULL | PENDING, SYNCING, FAILED |
| `error_log` | TEXT | | Alasan gagal (misal validasi backend nolak) |

*(Catatan: Entitas lain seperti Notification, Audit Log, Backup Log, Stock Movement dapat diturunkan menggunakan pola serupa dengan Primary Key UUID/BigSerial sesuai tingkat transaksionalnya).*
