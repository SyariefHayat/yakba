# ADR-0015: Web Application Framework

## Status

Diterima — 2026-12-22

## Konteks

- YAKBA membutuhkan aplikasi web yang mencakup public website, katalog program dan produk, serta dashboard administrator.
- Public website memiliki karakteristik mobile-first dan read-heavy sehingga membutuhkan rendering yang efisien, dukungan SEO, dan performa yang baik pada perangkat mobile.
- Aplikasi menggunakan arsitektur Modular Monolith dalam satu repository dan satu deployment.
- Payload CMS dipilih sebagai CMS self-hosted yang diintegrasikan langsung ke dalam aplikasi.
- Framework aplikasi perlu mendukung kebutuhan frontend dan backend dalam satu aplikasi serta memiliki kompatibilitas dengan Payload CMS.
- Next.js menyediakan kemampuan full-stack berbasis React dan memiliki integrasi resmi dengan Payload CMS melalui App Router.
- Penggunaan Next.js memungkinkan public website dan Payload CMS berjalan dalam satu aplikasi sehingga mengurangi kebutuhan integrasi dan pengelolaan aplikasi terpisah.

## Keputusan

- Menggunakan **Next.js** sebagai Web Application Framework untuk YAKBA.
- Mengintegrasikan public website dan Payload CMS dalam satu aplikasi Next.js.
- Keputusan ini berlaku untuk pengembangan dan pemeliharaan aplikasi web YAKBA.

## Konsekuensi

- (+) Mendukung pengembangan frontend dan backend dalam satu aplikasi.
- (+) Memungkinkan public website dan Payload CMS berjalan dalam satu aplikasi dan deployment.
- (+) Mendukung kebutuhan rendering server-side dan static generation untuk public website.
- (+) Mengurangi kompleksitas integrasi dibandingkan penggunaan frontend dan CMS sebagai aplikasi terpisah.
- (+) Selaras dengan arsitektur Modular Monolith yang telah dipilih.
- (−) Menimbulkan ketergantungan pada ekosistem dan konvensi Next.js.
- (−) Integrasi Next.js dan Payload CMS memerlukan perhatian terhadap kompatibilitas versi keduanya.
- (−) Pengembangan memerlukan pemahaman terhadap mekanisme rendering dan pemisahan kode server serta client.
