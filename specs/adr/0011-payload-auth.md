# ADR-0011: Administrator Authentication Provider

## Status

Diterima — 2026-12-21

## Konteks

- YAKBA menggunakan Payload CMS sebagai CMS yang terintegrasi langsung dengan aplikasi Next.js.
- Payload menyediakan mekanisme autentikasi bawaan melalui Auth Collection.
- Autentikasi administrator diperlukan untuk melindungi Admin Panel dan operasi administratif.
- Sebelumnya, Supabase Auth telah dipilih melalui ADR-0009 sebagai penyedia autentikasi administrator.
- Menggunakan Supabase Auth sekaligus Payload Auth dapat menambah kompleksitas integrasi sesi dan otorisasi.
- Autentikasi pengguna umum belum menjadi kebutuhan dalam ruang lingkup saat ini.

## Keputusan

- Menggunakan mekanisme autentikasi bawaan Payload Auth untuk administrator YAKBA.
- Payload Auth bertanggung jawab atas identitas, autentikasi, dan sesi administrator CMS.
- Akses ke Admin Panel dan operasi administratif dilindungi menggunakan mekanisme autentikasi dan otorisasi Payload.
- Supabase Auth tidak digunakan untuk autentikasi administrator dalam ruang lingkup saat ini.
- Kebutuhan autentikasi pengguna umum dapat dievaluasi dan diputuskan secara terpisah apabila diperlukan.
- Detail pengelolaan akun, peran, dan hak akses administrator ditentukan dalam rancangan modul AUTH.

## Konsekuensi

- (+) Autentikasi administrator terintegrasi langsung dengan Payload CMS.
- (+) Mengurangi kebutuhan integrasi sistem sesi antara Payload dan Supabase Auth.
- (+) Menghindari penggunaan dua mekanisme autentikasi untuk Admin Panel.
- (+) Supabase tetap digunakan untuk PostgreSQL dan object storage.
- (−) YAKBA mengikuti mekanisme autentikasi dan pengelolaan pengguna Payload.
- (−) Jika autentikasi pengguna umum dibutuhkan, diperlukan evaluasi penyedia autentikasi tambahan.
- (−) Integrasi autentikasi dengan modul lain perlu mengikuti mekanisme sesi dan otorisasi Payload.
