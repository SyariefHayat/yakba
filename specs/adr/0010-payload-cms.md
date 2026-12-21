# ADR-0010: Content Management System (CMS)

## Status

Diterima — 2026-12-21

## Konteks

- YAKBA membutuhkan CMS untuk mengelola konten website melalui antarmuka administratif tanpa harus mengubah kode aplikasi secara langsung.
- CMS perlu menyediakan admin panel siap pakai agar waktu pengembangan lebih efisien.
- Aplikasi YAKBA menggunakan Next.js dengan pendekatan Modular Monolith dalam satu Monorepo.
- Infrastruktur database menggunakan PostgreSQL yang dikelola melalui Supabase.
- Supabase Storage digunakan sebagai penyimpanan object storage.
- Drizzle ORM telah dipilih sebagai ORM aplikasi.
- CMS diharapkan dapat diintegrasikan langsung ke aplikasi Next.js tanpa membutuhkan aplikasi dan deployment terpisah.
- CMS perlu mendukung pengelolaan konten seperti program, produk, kategori produk, dan testimonial.

## Keputusan

- Menggunakan Payload CMS sebagai platform Content Management System YAKBA.
- Payload CMS dijalankan secara self-hosted dan diintegrasikan langsung ke dalam aplikasi Next.js.
- Admin panel menggunakan antarmuka bawaan Payload CMS yang dapat dikustomisasi sesuai kebutuhan YAKBA.
- Payload CMS menggunakan PostgreSQL sebagai database melalui adapter yang tersedia.
- Supabase PostgreSQL tetap menjadi database utama aplikasi YAKBA.
- Supabase Storage tetap digunakan sebagai penyimpanan media.
- Pengelolaan koleksi dan data konten yang menjadi tanggung jawab Payload mengikuti mekanisme pengelolaan data dan migrasi Payload.
- Integrasi Payload dengan Drizzle harus memperhatikan batas kepemilikan skema database agar tidak terjadi konflik pengelolaan tabel dan migrasi.
- Rincian integrasi autentikasi administrator, object storage, dan akses data antar-modul ditentukan dalam rancangan teknis masing-masing.

## Konsekuensi

- (+) Mempercepat pengembangan CMS karena tersedia admin panel bawaan.
- (+) CMS terintegrasi langsung dengan Next.js dalam satu aplikasi dan repository.
- (+) Mengurangi kebutuhan pengembangan antarmuka CRUD administratif dari awal.
- (+) Tetap dapat menggunakan Supabase PostgreSQL sebagai database utama.
- (+) Memungkinkan kustomisasi admin panel dan struktur konten sesuai kebutuhan YAKBA.
- (−) YAKBA perlu mengikuti mekanisme koleksi, konfigurasi, dan migrasi yang dimiliki Payload.
- (−) Integrasi dengan Drizzle membutuhkan pembagian tanggung jawab skema database yang jelas.
- (−) Kustomisasi admin panel tetap membutuhkan pengembangan tambahan apabila fitur bawaan tidak memenuhi kebutuhan bisnis.
