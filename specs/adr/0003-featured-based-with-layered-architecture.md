# ADR-0003: Feature-Based Modular Architecture with Layered Separation

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA menggunakan arsitektur Modular Monolith sebagaimana ditetapkan dalam ADR-0002.
- Aplikasi memiliki beberapa kapabilitas bisnis, seperti Content Management, Programs, Products, Lead Management, Analytics, Site Settings, dan Admin Management.
- Proyek menggunakan Next.js App Router dan TypeScript dengan pemisahan halaman publik, area admin, API, serta layanan bisnis.
- Sistem membutuhkan struktur kode yang memisahkan tanggung jawab UI, proses bisnis, aturan domain, dan akses infrastruktur.
- Arsitektur harus mudah dikembangkan dan dipelihara tanpa menambahkan abstraksi yang tidak diperlukan.

## Keputusan

- Proyek YAKBA menggunakan **Feature-Based Modular Architecture dengan Layered Architecture di dalam setiap modul**.
- Kode aplikasi dikelompokkan berdasarkan kapabilitas atau fitur bisnis.
- Setiap modul dapat memisahkan tanggung jawab ke dalam lapisan presentation, application, domain, dan infrastructure sesuai kebutuhan.
- Lapisan domain dan application tidak boleh bergantung langsung pada detail framework, database, maupun layanan eksternal.
- Komunikasi antarmodul dilakukan melalui antarmuka atau kontrak internal yang terdefinisi.
- Penerapan prinsip Clean Architecture dilakukan secara pragmatis tanpa mewajibkan seluruh abstraksi pada setiap modul.
- Struktur folder dan tingkat pemisahan lapisan disesuaikan dengan kompleksitas masing-masing modul.

## Konsekuensi

- (+) Struktur kode dikelompokkan berdasarkan kapabilitas bisnis sehingga lebih mudah ditemukan dan dipelihara.
- (+) Tanggung jawab UI, proses bisnis, domain, dan infrastruktur lebih jelas.
- (+) Ketergantungan terhadap framework dan database dapat dikendalikan.
- (+) Modul lebih mudah diuji secara terpisah.
- (+) Mendukung pengembangan Modular Monolith dan kemungkinan ekstraksi modul di masa depan.
- (−) Memerlukan disiplin dalam menjaga batas dependensi antarmodul dan antarlapisan.
- (−) Beberapa fitur sederhana dapat membutuhkan struktur tambahan jika pemisahan diterapkan secara berlebihan.
- (−) Tim perlu menyepakati aturan komunikasi dan kepemilikan kode setiap modul.
