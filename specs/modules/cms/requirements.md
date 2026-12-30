# CMS — Requirements

> Spesifikasi kebutuhan modul Content Management System (CMS) YAKBA. Modul ini menggunakan Payload CMS sebagai fondasi admin panel dan pengelolaan konten administratif. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

CMS menyediakan antarmuka administratif untuk mengelola konten dan mengakses fungsi pengelolaan aplikasi YAKBA.

Cakupan CMS meliputi:

- Admin Panel berbasis Payload CMS.
- Pengelolaan Program melalui modul PRG.
- Pengelolaan Product dan Product Category melalui modul CAT.
- Pengelolaan Testimonial melalui modul TST.
- Pengelolaan pengaturan situs melalui modul SET.
- Pengelolaan media melalui integrasi Supabase Storage.
- Integrasi autentikasi administrator melalui Payload Auth.

CMS tidak mengambil alih kepemilikan aturan bisnis modul domain.

### Aktor

- **Administrator:** pengguna yang memiliki akun dan hak akses untuk mengelola aplikasi melalui Admin Panel.
- **Pengunjung:** pengguna website publik yang melihat konten hasil pengelolaan CMS.

## Functional Requirements

### Akses administratif

| ID            | Kebutuhan                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| REQ-F-CMS-001 | Sistem MUST menyediakan area administratif yang dilindungi autentikasi dan hanya dapat diakses oleh administrator yang memiliki hak akses. |
| REQ-F-CMS-002 | Sistem MUST mendukung dua akun administrator dengan hak akses yang sama sesuai kebutuhan awal YAKBA.                                       |

### Pengelolaan Program

| ID            | Kebutuhan                                                                                                                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-F-CMS-003 | Administrator MUST dapat menambahkan, mengubah, dan menonaktifkan Program melalui Admin Panel. Data yang dikelola mencakup nama, ringkasan, deskripsi, harga, gambar, dan status Program. |

### Pengelolaan Product

| ID            | Kebutuhan                                                                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| REQ-F-CMS-004 | Administrator MUST dapat menambahkan, mengubah, dan menonaktifkan Product melalui Admin Panel. Data yang dikelola mencakup nama, deskripsi, harga, gambar, dan status Product. |

### Pengelolaan Testimonial

| ID            | Kebutuhan                                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-F-CMS-005 | Administrator MUST dapat menambahkan, mengubah, dan menonaktifkan Testimonial melalui Admin Panel. Data yang dikelola mencakup nama pemberi testimonial dan kutipan testimonial. |

### Pengaturan situs

| ID            | Kebutuhan                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-F-CMS-006 | Administrator MUST dapat mengubah pengaturan situs yang mencakup tujuan WhatsApp, template pesan, nilai trust signal, alamat, email, dan tautan media sosial. |

### Publikasi dan validasi konten

| ID            | Kebutuhan                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-F-CMS-007 | Perubahan konten yang berhasil disimpan MUST dapat ditampilkan pada website publik tanpa memerlukan perubahan kode atau deployment aplikasi.   |
| REQ-F-CMS-008 | Sistem MUST memvalidasi input administrator, termasuk tipe data, panjang teks, tipe file gambar, dan ukuran file sesuai batas yang ditetapkan. |
| REQ-F-CMS-009 | Sistem tidak diwajibkan menyediakan audit log atau version history untuk perubahan konten.                                                     |
| REQ-F-CMS-010 | Sistem SHOULD menyediakan kemampuan preview konten sebelum dipublikasikan.                                                                     |
| REQ-F-CMS-011 | Administrator MUST dapat menentukan unit pengelola pada setiap Program, yaitu YAKBA atau QFA.                                                  |
| REQ-F-CMS-012 | Sistem MUST mengenali file Media identik berdasarkan hash konten dan menolak pembuatan Media duplikat sebelum file diunggah ke object storage.          |
| REQ-F-CMS-013 | Saat Program atau Product dihapus, sistem MUST menghapus Media yang tidak lagi direferensikan konten lain melalui operasi koleksi Media Payload.        |
| REQ-F-CMS-014 | Administrator MUST dapat mengubah isi Syarat & Ketentuan melalui Payload dan konten tersimpan MUST ditampilkan pada halaman publik tanpa perubahan kode. |

## Non-Functional Requirements

### Autentikasi dan keamanan

- Admin Panel MUST menggunakan mekanisme autentikasi Payload Auth.
- Sistem MUST menolak akses administratif dari pengguna yang belum terautentikasi atau tidak memiliki hak akses.
- Pemeriksaan otorisasi MUST dilakukan pada sisi server.
- Operasi administratif MUST mengikuti konfigurasi access control Payload dan aturan akses modul terkait.
- Kredensial administrator MUST dikelola melalui mekanisme autentikasi Payload dan tidak disimpan sebagai password biasa pada tabel domain aplikasi.

### Integrasi dan konsistensi data

- CMS MUST berjalan dalam aplikasi Next.js YAKBA yang sama.
- CMS MUST menggunakan Supabase PostgreSQL melalui adapter PostgreSQL Payload.
- CMS MUST menggunakan Supabase Storage untuk penyimpanan media sesuai integrasi yang ditetapkan.
- Pengelolaan skema dan migrasi koleksi Payload MUST mengikuti mekanisme migrasi Payload.
- Migrasi Drizzle MUST tidak mengubah atau mengambil alih tabel internal yang dikelola Payload.
- Operasi administratif MUST mempertahankan validasi dan aturan bisnis modul pemilik domain.

### Kinerja dan ketersediaan

- Admin Panel SHOULD dapat digunakan melalui browser desktop modern.
- Operasi pengelolaan konten SHOULD memberikan umpan balik yang jelas ketika proses berhasil atau gagal.
- Perubahan konten SHOULD segera tercermin pada website publik setelah proses penyimpanan dan pembaruan cache yang relevan.

## Acceptance Criteria

| ID         | Kriteria penerimaan                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------- |
| AC-CMS-001 | Administrator dapat masuk ke Admin Panel menggunakan akun yang terdaftar melalui Payload Auth. |
| AC-CMS-002 | Pengguna tanpa sesi atau hak akses administrator tidak dapat mengakses fungsi administratif.   |
| AC-CMS-003 | Dua akun administrator dapat menggunakan Admin Panel dengan hak akses yang sama.               |
| AC-CMS-004 | Administrator dapat menambahkan, mengubah, dan menonaktifkan Program.                          |
| AC-CMS-005 | Administrator dapat menambahkan, mengubah, dan menonaktifkan Product.                          |
| AC-CMS-006 | Administrator dapat menambahkan, mengubah, dan menonaktifkan Testimonial.                      |
| AC-CMS-007 | Administrator dapat mengubah pengaturan situs yang menjadi tanggung jawab modul SET.           |
| AC-CMS-008 | Sistem menolak input yang tidak memenuhi aturan validasi.                                      |
| AC-CMS-009 | Administrator dapat mengunggah media dan sistem menyimpan file melalui Supabase Storage.       |
| AC-CMS-010 | Konten yang telah disimpan dapat ditampilkan pada website publik tanpa deployment ulang.       |
| AC-CMS-011 | Administrator dapat menentukan unit pengelola YAKBA atau QFA pada Program.                     |
| AC-CMS-012 | Unggahan dengan konten file yang sudah ada ditolak sebelum membuat object baru di Supabase Storage. |
| AC-CMS-013 | Penghapusan Program atau Product membersihkan Media yang tidak direferensikan lagi; Media yang masih digunakan konten lain tetap ada. |
| AC-CMS-014 | Administrator dapat mengubah isi Syarat & Ketentuan pada Payload dan perubahan tampil pada halaman `/terms` setelah disimpan. |

## Batas tanggung jawab modul

- AUTH tidak mengelola autentikasi Admin Panel Payload; autentikasi administrator ditangani oleh Payload Auth.
- PRG tetap menjadi pemilik aturan bisnis Program.
- CAT tetap menjadi pemilik aturan bisnis Product dan Product Category.
- TST tetap menjadi pemilik aturan bisnis Testimonial.
- SET tetap menjadi pemilik pengaturan situs.
- LED, ANL, dan PRV tetap mengelola domain masing-masing.
- CMS menyediakan antarmuka administratif dan integrasi untuk mengakses fungsi modul terkait.
- Payload mengelola koleksi dan persistensi data yang ditetapkan sebagai tanggung jawabnya.

## Catatan

- Payload CMS merupakan keputusan arsitektur berdasarkan ADR-0010.
- Payload Auth merupakan keputusan arsitektur berdasarkan ADR-0011.
- Supabase Auth tidak digunakan untuk autentikasi administrator dalam cakupan saat ini.
- Detail integrasi Supabase Storage, preview konten, serta mekanisme revalidasi halaman publik perlu ditentukan dalam rancangan teknis implementasi.
- Kebutuhan autentikasi pengguna umum berada di luar cakupan dokumen ini.
