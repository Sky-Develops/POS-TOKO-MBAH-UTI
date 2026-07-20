# Coding Standard
## POS TOKO MBAH UTI

## General Principles
- **SOLID:** Ikuti prinsip SOLID (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion).
- **Separation of Concerns:** Pisahkan logic UI, business logic, dan data access.
- **No God Classes:** File maksimal 300-500 baris. Jika lebih, pecah menjadi class/komponen lebih kecil.
- **Clear Naming:** Gunakan nama deskriptif. (Misal: `ItemStockService` bukan `ItemSvc`).

## Frontend (React/Next.js/TypeScript)
1. **Component Naming:** PascalCase untuk komponen (e.g., `ItemStockCard.tsx`).
2. **Hook Naming:** camelCase dengan prefix `use` (e.g., `useItemStock.ts`).
3. **Type Naming:** PascalCase dengan/tanpa suffix `Type`/`Interface` (e.g., `ItemStock.ts`).
4. **File Structure:** Satu komponen utama per file.
5. **No Inline Styles:** Gunakan TailwindCSS.
6. **Props:** Selalu definisikan interface props secara eksplisit.
7. **Business Logic:** Pindahkan business logic ke custom hooks atau service file. Jangan campur fetch logic di dalam komponen UI.

## Backend (Spring Boot/Java)
1. **Class Naming:** PascalCase (e.g., `ItemStockController.java`).
2. **Method/Variable Naming:** camelCase (e.g., `findByCategory()`).
3. **Immutability:** Gunakan `final` untuk dependency injection (via Constructor, Lombok `@RequiredArgsConstructor`).
4. **Validation:** Gunakan Bean Validation (`@Valid`, `@NotNull`) di layer Controller/DTO.
5. **DTOs:** Jangan expose Entity secara langsung ke API response. Selalu gunakan DTO dan Mapper (MapStruct direkomendasikan).
6. **Exception Handling:** Gunakan `@ControllerAdvice` untuk global exception handling.
7. **Layering:** Controller tidak boleh langsung memanggil Repository. Harus melalui Service.
