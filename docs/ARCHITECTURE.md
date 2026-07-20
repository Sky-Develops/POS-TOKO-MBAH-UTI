# Architecture Overview
## POS TOKO MBAH UTI

Sistem dirancang dengan arsitektur **Enterprise Scalable** yang mendukung integrasi masa depan (contoh: Multi Cabang).

### 1. Design System & Frontend (Next.js)
- **Mobile First Approach:** Dibangun khusus untuk layout HP (Android & iPhone). Desktop adalah adaptasi (responsive scaling).
- **Module Separation:** Frontend dipisah menjadi 14 Modul independen (`/modules/[module_name]`).
- **State Management:** 
  - **Zustand** untuk local UI State (sidebar, modal, theme).
  - **TanStack Query** untuk integrasi API dan Caching layer.
  - **LocalForage/IndexedDB** untuk offline storage (Queue Engine).

### 2. Backend (Spring Boot 3)
- **Clean Architecture & Domain Driven Design (Lightweight):**
  - Folder terpisah untuk `auth`, `kasir`, `inventory`, dll.
  - Struktur standar: Controller -> Service -> Repository -> Entity -> DTO -> Mapper.
- **Security:** Spring Security dengan filter interceptor JWT. Role-Based Access Control ketat (Owner, Admin, Kasir, Gudang).
- **Multi-tenant Readiness:** Semua Entity utama (`Item`, `Transaction`, `User`) wajib memiliki atribut cadangan (misalnya `branch_id` nullable) untuk ekspansi "Multi Cabang".

### 3. Database Layer (PostgreSQL)
- Relasional ketat dengan constraint Foreign Key untuk menjamin integritas.
- Transaksi finansial dicatat secara Double-Entry Bookkeeping jika diperlukan, atau setidaknya terpusat pada tabel `cash_flow`.

### 4. Background Job & Notifikasi
- Sistem memanfaatkan Cron Job/Quartz di backend untuk scanning stok menipis, barang expired, dan jatuh tempo harian untuk kemudian meng-generate Notifikasi.
