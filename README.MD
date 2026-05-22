# Backend Assessment Test - PT. Eigen Tri Mathema

Repository ini berisi penyelesaian Technical Test untuk posisi Backend Engineer di PT. Eigen Tri Mathema. Proyek ini diimplementasikan menggunakan **TypeScript** dengan fokus pada struktur kode yang bersih, efisien, serta mengadopsi standar industri modern.

## Struktur Repositori
*   `/algoritma-backend` : Penyelesaian 4 soal logika algoritma menggunakan TypeScript murni dengan runner modern `tsx`.
*   `/backend` : Core API Service sistem manajemen perpustakaan yang mengimplementasikan **Domain-Driven Design (DDD)**.

## Status Persyaratan (Completed)
- [x] Framework: ExpressJS + TypeScript
- [x] Dokumentasi API: Swagger
- [x] Database: SQLite
- [x] Open Sourced di GitHub repo
- [x] **[Extra]** Implementasi DDD Pattern
- [x] **[Extra]** Implementasi Unit Testing

## Arsitektur & Teknologi (Backend API)
*   **Framework**: Express.js dengan TypeScript.
*   **Architecture Pattern**: Domain-Driven Design (DDD) untuk memastikan pemisahan kapabilitas bisnis (*Separation of Concerns*) yang *scalable* dan mudah dirawat.
*   **ORM**: Prisma ORM untuk menjamin keandalan tipe data (*Type-Safety*) pada layer database.
*   **Database**: SQLite (File-based) digunakan untuk keperluan *assessment* agar mempermudah tim rekruter menjalankan aplikasi secara instan tanpa kompleksitas konfigurasi server database lokal.
*   **API Documentation**: Swagger UI (OpenAPI 2.0) yang di-generate secara otomatis melalui skrip hulu.
*   **Testing**: Unit Testing menggunakan Jest dengan pendekatan *mocking data* pada layer replikasi database.

---

## Panduan Menjalankan Aplikasi

### 1. Eksekusi Algoritma
```bash
cd algoritma-backend
npm install
npx tsx index.ts
```

### 2. Eksekusi Backend API
Masuk ke direktori backend, gandakan file environment, lakukan instalasi dependensi, sinkronisasi skema database, dan jalankan server:
```bash
cd backend
cp .env.example .env
npm install
npx prisma db push
npx prisma db seed
npx tsx src/index.ts
```
*   **Base URL**: `http://localhost:3000`
*   **Dokumentasi API (Swagger)**: `http://localhost:3000/docs`

### 3. Menjalankan Unit Testing
Pengujian terhadap aturan bisnis (*Business Rules*) peminjaman buku pada core service:
```bash
npm run test
```

---

## Aturan Bisnis yang Diakomodasi (Use Cases)
1.  **Peminjaman Buku**:
    *   Maksimal peminjaman 2 buku per anggota.
    *   Buku yang sedang dipinjam tidak dapat dipinjam oleh anggota lain (*stok terisolasi*).
    *   Anggota yang sedang dalam masa penalti denda tidak diizinkan melakukan peminjaman.
2.  **Pengembalian Buku**:
    *   Validasi kepemilikan peminjaman buku oleh anggota terkait.
    *   Penerapan sanksi penalti otomatis selama 3 hari jika buku dikembalikan melebihi batas waktu 7 hari.
3.  **Pemeriksaan Data**:
    *   Menampilkan daftar buku beserta kalkulasi sisa stok riil secara dinamis.
    *   Menampilkan daftar anggota lengkap dengan jumlah buku yang sedang aktif dipinjam.
```