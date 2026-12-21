# ADR-0004: Relational Database Model

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA memiliki entitas bisnis yang saling berhubungan, seperti programs, products, product_categories, leads, consent_texts, admin_users, dan metric_counters.
- Data membutuhkan integritas relasi dan konsistensi transaksi, khususnya pada proses penyimpanan lead dan bukti persetujuan.
- Sistem membutuhkan query relasional untuk pengelolaan konten, pencarian data lead, serta laporan dan agregasi metrik.
- Struktur data utama memiliki skema dan hubungan yang relatif terdefinisi.
- Pemilihan model database perlu mempertimbangkan kebutuhan bisnis dan konsistensi data, tanpa mengunci pilihan DBMS atau penyedia layanan.

## Keputusan

- Proyek YAKBA menggunakan **Relational Database Model** sebagai model penyimpanan data utama.
- Relasi antartabel didefinisikan secara eksplisit sesuai hubungan antarentitas bisnis.
- Integritas data dijaga menggunakan primary key, foreign key, unique constraint, check constraint, dan transaksi sesuai kebutuhan.
- Data yang memiliki kebutuhan histori dapat menggunakan snapshot untuk mempertahankan informasi pada saat transaksi terjadi.
- Pemilihan DBMS dan penyedia database ditentukan melalui keputusan arsitektur terpisah.

## Konsekuensi

- (+) Relasi dan integritas data dapat dikelola secara eksplisit.
- (+) Transaksi membantu menjaga konsistensi data.
- (+) Query dan agregasi laporan lebih sesuai dengan kebutuhan sistem.
- (+) Struktur data lebih terorganisasi dan mudah ditelusuri.
- (+) Mendukung kebutuhan Content Management, Lead Management, dan Analytics.
- (−) Perubahan struktur data membutuhkan pengelolaan skema dan migrasi.
- (−) Desain relasi dan normalisasi perlu direncanakan dengan baik.
- (−) Struktur data yang sangat fleksibel membutuhkan pendekatan tambahan, misalnya kolom JSON, apabila memang diperlukan.
