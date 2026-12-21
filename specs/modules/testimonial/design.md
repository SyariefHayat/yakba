# TST — Design

> Rancangan teknis modul Testimonial (TST). Modul ini bertanggung jawab atas kepemilikan data dan aturan bisnis testimoni orang tua YAKBA. Pengelolaan administratif dan persistensi konten menggunakan Payload CMS sesuai ADR-0010. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

TST bertanggung jawab untuk:

- Mengelola data testimoni orang tua.
- Menentukan aturan validasi data testimoni.
- Mengelola status aktif dan nonaktif testimoni.
- Menyediakan data testimoni untuk kebutuhan halaman publik.
- Menjaga agar testimoni yang ditampilkan berasal dari data yang benar-benar dimasukkan administrator.

TST tidak bertanggung jawab untuk:

- Menyediakan antarmuka administratif CMS.
- Mengelola autentikasi administrator.
- Menentukan tata letak dan desain bagian testimoni pada halaman publik.
- Menentukan konfigurasi halaman Beranda.
- Membuat atau menyediakan testimoni bawaan maupun rekaan.

## Kolaborator

| Modul/Komponen      | Tanggung jawab                                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| CMS                 | Menyediakan antarmuka administratif untuk mengelola testimoni melalui Payload.                                         |
| AUTH                | Menentukan batas otorisasi aplikasi dan integrasinya dengan autentikasi administrator.                                 |
| PUB                 | Menggunakan data testimoni untuk ditampilkan pada halaman publik dan menerapkan aturan minimal jumlah testimoni aktif. |
| Payload CMS         | Mengelola koleksi dan persistensi data testimoni.                                                                      |
| Supabase PostgreSQL | Menyimpan data testimoni melalui mekanisme Payload.                                                                    |
| Next.js             | Menyajikan bagian testimoni pada halaman publik.                                                                       |

## Data dan kepemilikan

### Entitas Testimonial

Testimonial merupakan entitas utama yang dikelola TST.

Atribut yang dibutuhkan:

| Atribut         | Keterangan                   |
| --------------- | ---------------------------- |
| `id`            | Identitas unik testimoni.    |
| `provider_name` | Nama pemberi testimoni.      |
| `quote`         | Isi atau kutipan testimoni.  |
| `sort_order`    | Urutan penampilan testimoni. |
| `status`        | Status aktif atau nonaktif.  |

Atribut teknis seperti timestamp dan metadata mengikuti konfigurasi koleksi Payload.

### Kepemilikan dan persistensi

- TST memiliki aturan bisnis dan definisi domain Testimonial.
- Payload mengelola koleksi dan persistensi data testimoni.
- CMS menyediakan antarmuka untuk operasi administratif.
- Drizzle tidak mengelola ulang tabel yang menjadi tanggung jawab koleksi Testimonial Payload.
- PUB hanya menggunakan data yang disediakan TST dan tidak mengubah data testimoni secara langsung.

## Aturan bisnis dan integritas

### Data testimoni

- Setiap testimoni HARUS memiliki nama pemberi testimoni.
- Setiap testimoni HARUS memiliki isi kutipan.
- Isi testimoni disimpan sebagai teks.
- Testimoni yang ditampilkan pada website publik HARUS berasal dari data yang dimasukkan administrator melalui CMS.
- Sistem TIDAK BOLEH menyediakan testimoni bawaan atau rekaan.

### Status testimoni

- Testimoni aktif dapat digunakan oleh halaman publik.
- Testimoni nonaktif tidak boleh ditampilkan pada halaman publik.
- Penonaktifan testimoni tidak menghapus data secara permanen.

### Urutan penampilan

- Testimoni memiliki atribut `sort_order`.
- PUB menggunakan urutan tersebut ketika menampilkan testimoni.
- Perubahan urutan tidak mengubah identitas testimoni.

### Jumlah minimal testimoni

- TST menyediakan data testimoni aktif kepada PUB.
- PUB bertanggung jawab memastikan bagian testimoni hanya ditampilkan apabila tersedia minimal tiga testimoni aktif.
- TST tidak menentukan tata letak atau visibilitas bagian testimoni pada halaman Beranda.

## Integrasi dengan modul lain

### CMS

- Administrator mengelola testimoni melalui Payload Admin Panel.
- CMS menyediakan operasi tambah, ubah, dan nonaktifkan testimoni.
- Operasi administratif HARUS mengikuti validasi dan aturan domain TST.
- CMS tidak boleh melewati aturan domain TST ketika menyimpan perubahan.

### PUB

- PUB mengambil data testimoni aktif dari TST.
- PUB mengurutkan testimoni berdasarkan `sort_order`.
- PUB hanya menampilkan bagian testimoni jika jumlah testimoni aktif minimal tiga.
- Jika jumlah testimoni aktif kurang dari tiga, bagian testimoni tidak ditampilkan.
- PUB tidak boleh menampilkan data testimoni nonaktif.

## Alur utama

### 1. Menampilkan testimoni pada halaman publik

1. Pengunjung membuka halaman Beranda.
2. PUB meminta data testimoni aktif dari TST.
3. TST menyediakan data testimoni aktif.
4. PUB memeriksa jumlah data yang tersedia.
5. Jika jumlahnya minimal tiga, PUB menampilkan bagian testimoni berdasarkan urutan.
6. Jika jumlahnya kurang dari tiga, bagian testimoni tidak ditampilkan.

### 2. Menambahkan testimoni

1. Administrator membuka koleksi Testimonial melalui Payload Admin Panel.
2. Administrator memasukkan nama pemberi testimoni dan kutipan.
3. Administrator menentukan status dan urutan penampilan.
4. Sistem memvalidasi data sesuai aturan TST.
5. Data disimpan melalui mekanisme persistensi Payload.
6. PUB dapat menggunakan testimoni tersebut sesuai aturan jumlah minimal.

### 3. Menonaktifkan testimoni

1. Administrator mengubah status testimoni melalui CMS.
2. Operasi mengikuti aturan domain TST.
3. Status testimoni diperbarui melalui Payload.
4. Testimoni tidak lagi disediakan sebagai data aktif untuk halaman publik.
5. Data testimoni tetap tersimpan.

## Halaman dan presentasi publik

TST menyediakan sumber data untuk bagian testimoni pada halaman:

- `/`: bagian testimoni orang tua di Beranda.

Penyajian visual, komponen UI, tata letak, dan strategi rendering merupakan tanggung jawab lapisan presentasi PUB.

## Batasan dan risiko

- Data testimoni dikelola melalui Payload, sehingga perubahan skema mengikuti mekanisme migrasi Payload.
- Validasi domain TST tidak boleh hanya bergantung pada validasi formulir Admin Panel.
- Testimoni tidak boleh ditampilkan apabila berstatus nonaktif.
- Perubahan jumlah testimoni aktif dapat memengaruhi visibilitas bagian testimoni di Beranda.
- Sumber testimoni harus benar-benar tersedia dan ditetapkan sebelum konten dipublikasikan.
- Strategi revalidasi halaman publik harus ditentukan dalam rancangan teknis implementasi.

## Di luar cakupan

- Pengelolaan Program.
- Pengelolaan Product dan Product Category.
- Pengelolaan Lead.
- Pengelolaan autentikasi administrator.
- Pengelolaan konfigurasi situs.
- Pembuatan testimoni otomatis atau fiktif.
- Pengelolaan tata letak halaman Beranda.
