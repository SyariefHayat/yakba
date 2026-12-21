# ADR-0008: Object Storage Provider

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA membutuhkan object storage untuk menyimpan berbagai jenis file, seperti gambar produk, gambar program, thumbnail, foto kegiatan, dokumen PDF, materi pembelajaran, dan dokumen pendukung.
- Sistem membutuhkan layanan penyimpanan file yang mendukung distribusi aset, pengaturan akses, serta pengelolaan file melalui aplikasi.
- Object storage perlu mendukung integrasi dengan Next.js dan TypeScript.
- Kandidat provider yang dipertimbangkan meliputi Supabase Storage, Cloudinary, Cloudflare R2, dan Amazon S3.
- Setiap provider memiliki karakteristik berbeda dalam hal kemudahan pengelolaan, optimasi media, distribusi file, model biaya, dan fleksibilitas integrasi.
- YAKBA memprioritaskan kemudahan pengelolaan object storage dibandingkan fleksibilitas konfigurasi infrastruktur.
- YAKBA telah menggunakan Supabase sebagai managed database provider sehingga penggunaan layanan storage dari platform yang sama dapat menyederhanakan pengelolaan infrastruktur.

## Keputusan

- Proyek YAKBA menggunakan **Supabase Storage** sebagai object storage utama.
- Supabase Storage digunakan untuk menyimpan aset visual, dokumen pembelajaran, dokumen administrasi, dan file pendukung lainnya.
- Pengelolaan file dilakukan melalui API atau SDK Supabase Storage.
- Public bucket digunakan untuk aset yang memang ditujukan agar dapat diakses secara publik.
- Private bucket digunakan untuk file yang membutuhkan pembatasan akses.
- Akses terhadap file privat diberikan melalui mekanisme signed URL atau mekanisme akses terkontrol lainnya.
- Metadata file yang dibutuhkan aplikasi dikelola melalui database YAKBA.
- Penggunaan fitur image transformation dan optimasi media dilakukan sesuai kebutuhan sistem dan kemampuan paket layanan yang digunakan.

## Konsekuensi

- (+) Memudahkan pengelolaan database dan object storage melalui satu platform Supabase.
- (+) Mengurangi kebutuhan konfigurasi dan administrasi provider penyimpanan file tambahan.
- (+) Mendukung penyimpanan berbagai jenis file, termasuk gambar, video, PDF, dan dokumen generik.
- (+) Menyediakan public bucket dan private bucket untuk membedakan kebutuhan akses file.
- (+) Menyediakan signed URL untuk memberikan akses sementara terhadap file privat.
- (+) Menyediakan fitur image transformation dan optimasi gambar sesuai paket layanan.
- (+) Mendukung integrasi dengan Next.js dan TypeScript melalui API dan SDK.
- (+) Memungkinkan metadata file dikelola secara terpisah dalam PostgreSQL YAKBA.
- (−) Menimbulkan ketergantungan operasional terhadap layanan dan kebijakan Supabase.
- (−) Biaya storage, bandwidth, dan penggunaan fitur tambahan perlu diperhitungkan berdasarkan paket layanan.
- (−) Penggunaan Supabase Storage bersamaan dengan Supabase Database meningkatkan konsentrasi ketergantungan terhadap satu provider.
- (−) Migrasi ke provider object storage lain membutuhkan pemindahan file, metadata, konfigurasi bucket, URL, dan kebijakan akses.
- (−) Strategi backup dan pemulihan file perlu direncanakan secara terpisah dari backup database.
