# ADR-0001: Repository Strategy — Monorepo

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA memiliki beberapa komponen yang saling berkaitan, termasuk aplikasi, spesifikasi, dan dokumentasi.
- Perubahan pada satu bagian proyek dapat memengaruhi bagian lainnya.
- Pengelolaan proyek dalam satu repository diharapkan mempermudah koordinasi perubahan, pemeliharaan, dan penggunaan agen AI.
- Pengembangan dan pemeliharaan proyek perlu memiliki satu sumber utama untuk kode dan dokumentasi.

## Keputusan

- Proyek YAKBA menggunakan strategi **Monorepo**.
- Seluruh komponen proyek dikelola dalam satu repository Git.
- Spesifikasi, dokumentasi, konfigurasi, dan kode sumber proyek ditempatkan dalam repository yang sama.
- Pengaturan struktur direktori dan pipeline CI/CD ditentukan pada tahap perancangan teknis berikutnya.

## Konsekuensi

- (+) Seluruh kode dan dokumentasi terpusat dalam satu repository.
- (+) Perubahan lintas komponen lebih mudah dilacak dan ditinjau.
- (+) Agen AI dapat mengakses konteks proyek secara lebih menyeluruh.
- (+) Pengelolaan version control dan kolaborasi menjadi lebih sederhana.
- (−) Repository dapat berkembang menjadi besar seiring bertambahnya komponen proyek.
- (−) Konfigurasi CI/CD perlu mengatur proses build dan deployment sesuai komponen yang berubah.
- (−) Perlu pengaturan struktur direktori agar setiap komponen tetap terorganisasi.
