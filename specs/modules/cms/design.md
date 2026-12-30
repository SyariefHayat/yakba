# CMS — Design

> Rancangan teknis modul Content Management System (CMS) YAKBA. CMS menggunakan Payload CMS sebagai fondasi admin panel dan pengelolaan konten. Aturan bisnis setiap domain tetap menjadi tanggung jawab modul pemiliknya. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

CMS bertanggung jawab untuk:

- Menyediakan antarmuka administratif melalui Payload Admin Panel.
- Mengintegrasikan Payload CMS ke dalam aplikasi Next.js YAKBA.
- Menyediakan konfigurasi koleksi dan antarmuka pengelolaan konten.
- Menghubungkan operasi administratif dengan modul domain terkait.
- Mengatur akses administratif melalui mekanisme autentikasi dan otorisasi Payload.
- Mengintegrasikan pengelolaan media dengan Supabase Storage.
- Menyediakan pengalaman pengelolaan konten tanpa mengharuskan administrator mengubah kode aplikasi.

CMS bukan pemilik aturan bisnis seluruh domain. Kepemilikan aturan bisnis tetap berada pada modul masing-masing:

- PRG memiliki aturan bisnis Program.
- CAT memiliki aturan bisnis Product dan Product Category.
- TST memiliki aturan bisnis Testimonial.
- SET memiliki aturan bisnis pengaturan situs.
- LED memiliki aturan bisnis Lead.
- ANL memiliki aturan bisnis Analytics.
- PRV memiliki aturan bisnis Privacy dan Consent.
- AUTH menangani kebutuhan autentikasi dan otorisasi aplikasi sesuai batas tanggung jawabnya.

CMS merupakan modul administratif dalam Modular Monolith, bukan aplikasi atau layanan terpisah.

## Teknologi dan komponen

- **Payload CMS:** fondasi CMS, koleksi konten, dan admin panel.
- **Next.js:** aplikasi utama tempat Payload diintegrasikan.
- **PostgreSQL (Supabase):** database utama aplikasi YAKBA yang digunakan Payload melalui PostgreSQL adapter.
- **Supabase Storage:** penyimpanan file dan media.
- **Payload Auth:** autentikasi administrator CMS.
- **Drizzle ORM:** pengelolaan data aplikasi yang berada di luar kepemilikan skema Payload.

Payload dijalankan secara self-hosted dan berada dalam repository serta aplikasi Next.js yang sama.

## Kolaborator

| Modul/Komponen      | Tanggung jawab                                                                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| AUTH                | Integrasi kebutuhan autentikasi dan otorisasi aplikasi di luar autentikasi bawaan Payload, jika diperlukan. |
| PRG                 | Aturan bisnis dan operasi data Program.                                                                     |
| CAT                 | Aturan bisnis dan operasi data Product serta Product Category.                                              |
| TST                 | Aturan bisnis dan operasi data Testimonial.                                                                 |
| SET                 | Aturan bisnis dan data pengaturan situs.                                                                    |
| LED                 | Pengelolaan data Lead.                                                                                      |
| ANL                 | Pengelolaan metrik dan aktivitas analitik.                                                                  |
| PRV                 | Pengelolaan persetujuan dan kebijakan privasi.                                                              |
| Supabase PostgreSQL | Penyimpanan data aplikasi dan koleksi Payload.                                                              |
| Supabase Storage    | Penyimpanan media.                                                                                          |
| Next.js             | Runtime aplikasi, routing, dan integrasi Payload.                                                           |

## Kepemilikan data dan aturan bisnis

### Data yang dikelola Payload

Payload menjadi pengelola skema dan persistensi untuk koleksi konten yang ditetapkan menjadi tanggung jawabnya, meliputi:

- Program.
- Product Category.
- Product.
- Testimonial.
- Isi Syarat & Ketentuan melalui global `terms-settings`.
- Akun administrator melalui Auth Collection.

Koleksi tersebut menggunakan PostgreSQL yang dikelola melalui Supabase.

### Aturan bisnis modul domain

Kepemilikan data melalui Payload tidak memindahkan tanggung jawab aturan bisnis dari modul domain.

- PRG tetap menentukan aturan validasi dan status Program.
- CAT tetap menentukan aturan validasi dan status Product serta Product Category.
- TST tetap menentukan aturan pengelolaan Testimonial.
- SET tetap memiliki pengaturan situs.
- Modul lain tetap memiliki data dan aturan bisnis masing-masing.

Operasi administratif yang melibatkan aturan bisnis harus mengikuti mekanisme modul pemilik domain. Integrasi dapat menggunakan Payload Local API, hooks, atau endpoint aplikasi sesuai kebutuhan implementasi.

Operasi langsung terhadap koleksi Payload tidak boleh melewati validasi dan aturan bisnis yang diwajibkan oleh modul pemilik domain.

## Pengelolaan database dan migrasi

- Payload menggunakan PostgreSQL adapter untuk mengakses Supabase PostgreSQL.
- Payload bertanggung jawab atas skema dan migrasi koleksi yang dikelolanya.
- Drizzle bertanggung jawab atas skema dan migrasi tabel aplikasi di luar kepemilikan Payload.
- Tabel internal Payload tidak dikelola ulang melalui migrasi Drizzle.
- Perubahan skema harus mengikuti pemilik masing-masing agar tidak terjadi konflik migrasi.
- Relasi atau integrasi data lintas modul harus memperhatikan batas kepemilikan skema.

## Autentikasi dan otorisasi

- Payload Auth digunakan untuk autentikasi administrator CMS.
- Akses Admin Panel dilindungi oleh mekanisme autentikasi Payload.
- Hak akses administratif diperiksa pada sisi server.
- Administrator hanya dapat melakukan operasi yang diizinkan oleh konfigurasi akses Payload dan aturan aplikasi.
- Kebutuhan autentikasi pengguna umum berada di luar cakupan CMS saat ini.
- Rincian kebijakan akun dan hak akses administrator mengikuti rancangan autentikasi yang berlaku.

## Pengelolaan media

- File dan gambar dikelola melalui integrasi Payload dengan Supabase Storage.
- File tidak disimpan sebagai binary langsung di PostgreSQL.
- Metadata media disimpan pada database sesuai konfigurasi koleksi media Payload.
- Validasi tipe dan ukuran file dilakukan sebelum file disimpan.
- Akses terhadap media publik dan privat mengikuti kebijakan bucket dan kebutuhan akses.
- Mekanisme upload, penghapusan, serta pengelolaan URL media harus disesuaikan dengan integrasi storage yang dipilih.

### Deduplikasi dan penghapusan Media yatim

- Koleksi Media menyimpan SHA-256 dari byte file asli pada field unik `content_hash`.
- Hook `beforeChange` menghitung hash dari file yang diterima dan mencari Media dengan hash yang sama sebelum Payload menjalankan upload. Jika ditemukan dokumen lain, operasi ditolak dan administrator diminta memilih Media yang sudah ada.
- Constraint unik database menjadi pengaman untuk unggahan bersamaan: hanya satu Media dengan hash yang sama dapat tersimpan; kegagalan constraint terjadi sebelum hook upload `afterChange` mengirim file ke Storage.
- Program dan Product menyimpan referensi Media. Sesudah salah satunya dihapus, CMS memeriksa referensi yang tersisa pada seluruh Program dan Product lalu menghapus dokumen Media yang sudah tidak direferensikan melalui Local API Payload.
- Penghapusan dokumen Media menjalankan adapter cloud storage Payload yang menghapus file asli beserta varian `imageSizes`. Jangan menghapus objek Storage langsung melalui SQL.
- Media tetap tersimpan jika masih dipakai konten lain. Kegagalan pemeriksaan referensi menghentikan cleanup agar file tidak terhapus keliru.

## Alur utama

### 1. Akses Admin Panel

1. Administrator membuka halaman Admin Panel Payload.
2. Payload memeriksa sesi autentikasi administrator.
3. Jika sesi valid dan akun memiliki akses, administrator dapat menggunakan Admin Panel.
4. Jika tidak valid, akses ke area administratif ditolak.

### 2. Pengelolaan konten

1. Administrator memilih jenis konten yang akan dikelola.
2. Payload menampilkan antarmuka pengelolaan koleksi terkait.
3. Administrator memasukkan atau memperbarui data.
4. Validasi input dilakukan sesuai konfigurasi koleksi dan aturan domain.
5. Operasi diteruskan melalui mekanisme yang sesuai dengan modul pemilik domain.
6. Data disimpan melalui mekanisme persistensi Payload.
7. Perubahan konten dapat ditampilkan pada website publik setelah proses pembaruan dan revalidasi yang relevan.

### 3. Pengelolaan media

1. Administrator memilih file untuk diunggah.
2. Sistem memvalidasi tipe dan ukuran file.
3. File dikirim ke Supabase Storage melalui integrasi yang digunakan.
4. Metadata file dicatat melalui koleksi media Payload.
5. Referensi media digunakan oleh konten yang terkait.

### 3a. Menghapus konten dan membersihkan media

1. Hook `afterDelete` Program atau Product mengumpulkan ID Media yang sebelumnya direferensikan.
2. CMS mencari referensi yang tersisa pada Program dan Product.
3. Untuk setiap ID tanpa pemakai, CMS menghapus dokumen Media melalui Payload Local API.
4. Adapter Supabase Storage Payload menghapus file sumber dan semua varian ukuran; Media yang masih dipakai dipertahankan.

### 4. Pengelolaan pengaturan situs

1. Administrator membuka antarmuka pengaturan situs.
2. CMS meneruskan operasi kepada modul SET.
3. SET memvalidasi dan menyimpan perubahan.
4. Perubahan diterapkan pada bagian website yang menggunakan pengaturan tersebut.

### Pengelolaan Syarat & Ketentuan

- Global Payload `terms-settings` menyimpan satu field teks `content` yang dapat diperbarui administrator terautentikasi.
- Halaman publik `/terms` mengambil global melalui Payload Local API pada Server Component yang berada di dalam Suspense boundary.
- Isi dirender sebagai teks biasa dengan spasi dan baris baru dipertahankan; input tidak diperlakukan sebagai HTML.
- Akses baca global tersedia untuk halaman publik, sedangkan perubahan hanya tersedia bagi administrator yang terautentikasi.
- Skema global dimigrasikan menggunakan migration tool Payload.

## Batasan dan risiko

- Payload memiliki mekanisme koleksi, autentikasi, akses, dan migrasi sendiri yang harus diikuti.
- Penggunaan Payload dan Drizzle dalam satu database membutuhkan pembagian kepemilikan skema yang tegas.
- Integrasi dengan Supabase Storage membutuhkan penyesuaian adapter atau mekanisme upload yang sesuai.
- Operasi melalui Payload Admin Panel harus tetap mematuhi aturan bisnis modul domain.
- Perubahan konten harus memicu pembaruan atau revalidasi halaman publik yang terdampak.
- Perubahan konfigurasi Payload perlu memperhatikan kompatibilitas dengan skema database yang sudah digunakan.
- Detail integrasi teknis yang belum diputuskan tidak boleh diasumsikan sebagai keputusan implementasi final.

## Di luar cakupan

- Pembuatan layanan CMS terpisah dari aplikasi Next.js.
- Pengembangan admin panel CRUD dari awal sebagai pengganti Payload Admin Panel.
- Pengelolaan aturan bisnis Program, Product, Testimonial, dan domain lainnya secara langsung oleh CMS.
- Autentikasi pengguna umum.
- Audit log dan version history konten, kecuali ditetapkan sebagai kebutuhan baru.
