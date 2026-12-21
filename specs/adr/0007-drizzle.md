# ADR-0007: Object Relational Mapping (ORM) Selection

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA menggunakan Next.js dengan TypeScript dan PostgreSQL sebagai DBMS utama.
- Database dikelola menggunakan Supabase sebagai managed database provider.
- Sistem membutuhkan mekanisme untuk mengakses database, mengelola relasi antarentitas, menjalankan operasi CRUD, transaksi, dan migrasi database.
- ORM yang digunakan perlu mendukung TypeScript, PostgreSQL, migrasi database, serta integrasi dengan lingkungan Next.js.
- Kandidat ORM yang dipertimbangkan adalah Drizzle ORM dan Prisma.
- Prisma menyediakan abstraksi database melalui schema deklaratif dan generated client, sedangkan Drizzle menggunakan pendekatan TypeScript-first dengan API yang lebih dekat dengan SQL.
- YAKBA memprioritaskan kontrol terhadap struktur dan operasi database serta konsistensi penggunaan ekosistem JavaScript dan TypeScript.

## Keputusan

- Proyek YAKBA menggunakan **Drizzle ORM** sebagai ORM utama.
- Definisi schema database ditulis menggunakan TypeScript melalui Drizzle Schema.
- Operasi database dilakukan menggunakan API Drizzle dengan tetap memungkinkan penggunaan SQL secara langsung ketika diperlukan.
- Migrasi database dikelola menggunakan Drizzle Kit.
- Relasi, constraint, index, dan tipe data didefinisikan secara eksplisit agar konsisten dengan struktur PostgreSQL.
- Validasi input aplikasi tetap ditangani menggunakan Zod dan tidak digantikan oleh ORM.
- Akses database ditempatkan pada lapisan infrastructure agar implementasi ORM tidak tersebar ke seluruh modul aplikasi.
- Koneksi database menggunakan koneksi PostgreSQL yang disediakan oleh Supabase sesuai kebutuhan lingkungan deployment.

## Konsekuensi

- (+) Menjaga konsistensi penggunaan TypeScript dalam definisi schema dan interaksi database.
- (+) Memberikan kontrol lebih eksplisit terhadap struktur database dan operasi SQL.
- (+) Mendukung PostgreSQL, termasuk relasi, constraint, transaksi, dan query kompleks.
- (+) Menyediakan Drizzle Kit untuk pengelolaan migrasi database.
- (+) Memungkinkan penggunaan SQL secara langsung untuk kebutuhan query yang lebih kompleks.
- (+) Memisahkan tanggung jawab validasi input melalui Zod dan akses database melalui Drizzle ORM.
- (+) Mengurangi ketergantungan terhadap abstraksi ORM tertentu melalui pendekatan yang dekat dengan SQL.
- (−) Pengembang perlu memahami SQL dan karakteristik PostgreSQL untuk memanfaatkan ORM secara optimal.
- (−) Beberapa kebutuhan query kompleks mungkin memerlukan penulisan SQL secara langsung.
- (−) Pengelolaan migrasi dan perubahan schema tetap membutuhkan prosedur yang disiplin agar konsistensi database terjaga.
- (−) Perubahan struktur database perlu disinkronkan dengan definisi Drizzle Schema dan migration yang digunakan aplikasi.
