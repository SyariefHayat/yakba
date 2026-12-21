# ADR-0002: Modular Monolith Architecture

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA memiliki beberapa kapabilitas bisnis yang saling berkaitan, seperti Content Management, Lead Management, Analytics, Site Settings, dan Admin Management.
- Setiap kapabilitas memiliki tanggung jawab berbeda, tetapi belum membutuhkan deployment dan skalabilitas secara independen.
- Tim pengembangan membutuhkan arsitektur yang mudah dikembangkan, diuji, dan dipelihara tanpa menambah kompleksitas infrastruktur yang belum diperlukan.
- Sistem perlu memiliki batas tanggung jawab antarmodul yang jelas agar perubahan pada satu modul tidak menimbulkan ketergantungan yang tidak terkendali pada modul lainnya.

## Keputusan

- Proyek YAKBA menggunakan **Modular Monolith** sebagai arsitektur utama aplikasi.
- Aplikasi dikembangkan sebagai satu kesatuan dengan modul-modul yang memiliki tanggung jawab dan batas dependensi yang jelas.
- Komunikasi antarmodul dilakukan melalui antarmuka atau kontrak internal yang terdefinisi.
- Setiap modul bertanggung jawab atas proses bisnis dan aturan yang menjadi kewenangannya.
- Microservices tidak digunakan sebagai pendekatan arsitektur saat ini.
- Pemisahan modul menjadi service independen dapat dipertimbangkan apabila kebutuhan bisnis, skalabilitas, atau operasional di masa depan membenarkannya. Perubahan tersebut harus melalui keputusan arsitektur baru.

## Konsekuensi

- (+) Struktur aplikasi lebih sederhana untuk dikembangkan dan dipelihara.
- (+) Komunikasi antarmodul tidak membutuhkan jaringan atau API eksternal.
- (+) Transaksi yang melibatkan beberapa proses dalam satu aplikasi lebih mudah dikelola.
- (+) Batas tanggung jawab antarmodul membantu menjaga keteraturan kode.
- (+) Memberikan fleksibilitas untuk mengekstraksi modul menjadi service independen di masa depan.
- (−) Modul berjalan dalam satu unit deployment sehingga tidak dapat di-scale atau di-deploy secara independen.
- (−) Ketergantungan antarmodul harus dikendalikan agar tidak berkembang menjadi tightly coupled architecture.
- (−) Perubahan atau kegagalan pada aplikasi utama dapat memengaruhi keseluruhan modul.
