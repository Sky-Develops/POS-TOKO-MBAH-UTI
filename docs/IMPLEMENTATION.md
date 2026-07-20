# Implementation Roadmap
## POS TOKO MBAH UTI

Dokumen ini merangkum prioritas implementasi teknis. Berbeda dengan `ROADMAP.md` yang berfokus pada tahapan rilis, dokumen ini memetakan _bagaimana_ sistem akan dirakit oleh Developer.

### Phase 1: Foundation (COMPLETED)
- Bootstrapping folder `C:\POS TOKO MBAH UTI`
- Pembuatan 12 file dokumentasi dasar.

### Phase 2: Product & System Design (COMPLETED)
- Elaborasi mendalam terkait Role, Modul (14 Modul), User Flow.
- Desain arsitektur offline engine dan notifikasi.
- Desain struktur menu bottom navigation mobile-first.

### Phase 3: Database Implementation (TO DO)
- Penulisan schema ERD dan kamus data.
- Setup script migrasi (Liquibase / Flyway) dengan PostgreSQL.

### Phase 4: Core Engine Development
- Backend: JWT Security & Roles Authorization setup.
- Backend: Master Data CRUD (Inventory, Supplier, Member).
- Frontend: Setup Zustand, TanStack Query, dan Offline IndexedDB Wrapper.

### Phase 5: Transaction & Offline Features
- Backend: Logic Transaksi Penjualan, Pembelian, Hutang.
- Frontend: UI POS (Kasir), Offline Mode Storage, Auto Sync Hook saat jaringan pulih.

### Phase 6: Reporting & Notification
- Pembuatan Query Laporan / Laba Rugi yang teroptimasi.
- Background jobs untuk notifikasi (Expired, Jatuh Tempo).

### Phase 7: Polish & CI/CD
- Refactoring komponen UI (Shadcn).
- Pembuatan Dockerfile, konfigurasi Nginx/Reverse Proxy, dan Deployment Script.
