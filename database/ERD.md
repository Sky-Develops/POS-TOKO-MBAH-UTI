# Entity Relationship Diagram (ERD)
## POS TOKO MBAH UTI

Diagram konseptual relasi antar tabel (PostgreSQL). Didesain untuk skala Enterprise dengan *Offline-First Ready Architecture*.

```mermaid
erDiagram
    %% AUTH & USER
    ROLES ||--o{ USERS : "has"
    ROLES ||--o{ PERMISSIONS : "grants"
    
    %% SYSTEM & BRANCH
    STORE_PROFILE ||--o{ USERS : "employs"
    STORE_PROFILE ||--o{ ITEM_STOCK : "owns"
    STORE_PROFILE ||--o{ SALES : "processes"
    
    %% MASTER DATA
    CATEGORIES ||--o{ ITEM_STOCK : "categorizes"
    ITEM_STOCK ||--o{ ITEM_BATCH : "has_batches"
    ITEM_STOCK ||--o{ ITEM_EXPIRATION : "tracked_in"
    SUPPLIERS ||--o{ PURCHASE : "supplies"
    MEMBERS ||--o{ SALES : "makes"
    MEMBERS ||--o{ CUSTOMER_DEBT : "owes"
    
    %% SALES (POS)
    USERS ||--o{ SALES : "handles"
    PAYMENT_METHOD ||--o{ SALES : "paid_with"
    SALES ||--o{ SALES_ITEM : "contains"
    ITEM_STOCK ||--o{ SALES_ITEM : "sold_as"
    SALES ||--o| RETURN : "may_have"
    RETURN ||--o{ RETURN_ITEM : "contains"
    
    %% PURCHASE & INVENTORY
    USERS ||--o{ PURCHASE : "creates"
    PURCHASE ||--o{ PURCHASE_ITEM : "contains"
    ITEM_STOCK ||--o{ PURCHASE_ITEM : "bought_as"
    
    %% DEBT
    SALES ||--o| CUSTOMER_DEBT : "generates"
    CUSTOMER_DEBT ||--o{ CUSTOMER_DEBT_PAYMENT : "receives"
    USERS ||--o{ CUSTOMER_DEBT_PAYMENT : "processes"
    
    %% FINANCIAL & CASH FLOW
    USERS ||--o{ CASH_IN : "records"
    USERS ||--o{ CASH_OUT : "records"
    SALES ||--o| CASH_FLOW : "triggers_in"
    PURCHASE ||--o| CASH_FLOW : "triggers_out"
    CUSTOMER_DEBT_PAYMENT ||--o| CASH_FLOW : "triggers_in"
    CASH_IN ||--o| CASH_FLOW : "triggers_in"
    CASH_OUT ||--o| CASH_FLOW : "triggers_out"
    
    %% STOCK MOVEMENTS
    ITEM_STOCK ||--o{ STOCK_MOVEMENT : "moves"
    USERS ||--o{ STOCK_MOVEMENT : "authorized_by"
    ITEM_STOCK ||--o{ STOCK_ADJUSTMENT : "adjusted_in"
    
    %% SYSTEM LOGGING
    USERS ||--o{ AUDIT_LOG : "performs"
    USERS ||--o{ NOTIFICATION : "receives"
    
    %% SYNC QUEUE (OFFLINE)
    USERS ||--o{ SYNC_QUEUE : "pushes"
```
