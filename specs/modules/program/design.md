# PRG — Design

> Rancangan teknis modul Program (PRG). Modul ini bertanggung jawab atas aturan bisnis, validasi, dan kepemilikan domain Program. Pengelolaan administratif dan persistensi konten menggunakan Payload CMS sesuai ADR-0010. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

PRG bertanggung jawab untuk:

- Mengelola domain Program YAKBA dan Qur'an Fun Academy (QFA).
- Menentukan aturan bisnis dan validasi data Program.
- Menentukan status aktif dan nonaktif Program.
- Menentukan unit pengelola setiap Program.
- Menentukan satu atau beberapa kategori Program yang digunakan katalog publik.
- Menyediakan data Program untuk kebutuhan website publik.
- Menyediakan konteks Program bagi modul Lead.
- Menjaga agar Program yang telah digunakan dalam transaksi bisnis sebelumnya tidak kehilangan konteks historisnya.

PRG tidak bertanggung jawab untuk:

- Menyediakan antarmuka administratif CMS.
- Mengelola autentikasi administrator.
- Mengelola data Lead.
- Mengelola konfigurasi WhatsApp dan template pesan.
- Mengelola tampilan visual halaman website secara langsung.

## Kolaborator

| Modul/Komponen      | Tanggung jawab                                                                         |
| ------------------- | -------------------------------------------------------------------------------------- |
| CMS                 | Menyediakan antarmuka administratif untuk pengelolaan Program melalui Payload.         |
| AUTH                | Menentukan batas otorisasi aplikasi dan integrasinya dengan autentikasi administrator. |
| LED                 | Menggunakan identitas dan konteks Program pada proses pembuatan Lead.                  |
| ANL                 | Menerima peristiwa aktivitas Program yang relevan jika diperlukan.                     |
| SET                 | Menyediakan konfigurasi situs yang digunakan oleh halaman dan CTA Program.             |
| Payload CMS         | Mengelola koleksi dan persistensi data Program.                                        |
| Next.js             | Menyajikan halaman daftar dan detail Program.                                          |
| Supabase PostgreSQL | Menyimpan data Program melalui mekanisme Payload.                                      |

## Data dan kepemilikan

### Entitas Program

Program merupakan entitas utama yang dikelola PRG.

Atribut yang dibutuhkan:

| Atribut         | Keterangan                                                             |
| --------------- | ---------------------------------------------------------------------- |
| `id`            | Identitas unik Program.                                                |
| `slug`          | Identitas URL unik Program.                                            |
| `name`          | Nama Program.                                                          |
| `summary`       | Ringkasan Program.                                                     |
| `description`   | Deskripsi Program berupa teks polos.                                   |
| `learning_outcomes` | Daftar materi atau hal yang dipelajari.                             |
| `teaching_methods` | Daftar metode pembelajaran.                                           |
| `class_schedule` | Daftar hari, waktu, dan mata pelajaran.                               |
| `price_amount`  | Nilai biaya numerik jika telah ditetapkan.                             |
| `price_period`  | Periode biaya, misalnya per bulan.                                     |
| `price_detail`  | Catatan tambahan tentang biaya, frekuensi, atau batas peserta.         |
| `price_label`   | Keterangan biaya jika nilai numerik belum ditetapkan.                 |
| `gallery`       | Daftar referensi media Program dengan urutan yang dapat diatur.         |
| `thumbnail`     | Referensi ke satu media dalam galeri yang dipakai sebagai thumbnail.    |
| `sort_order`    | Urutan penampilan Program.                                             |
| `status`        | Status aktif atau nonaktif.                                            |
| `managing_unit` | Unit pengelola, yaitu `yakba` atau `qfa`.                              |
| `capacity_total` | Kapasitas kursi yang ditetapkan administrator.                         |
| `enrolled_count` | Jumlah peserta yang telah dikonfirmasi administrator.                  |

Atribut teknis seperti timestamp dan metadata mengikuti konfigurasi koleksi Payload.

### Kepemilikan dan persistensi

- PRG memiliki aturan bisnis dan definisi domain Program.
- Payload mengelola koleksi dan persistensi data Program.
- CMS menyediakan antarmuka untuk operasi administratif.
- Drizzle tidak mengelola ulang tabel yang menjadi tanggung jawab koleksi Program Payload.
- Modul lain mengakses data Program melalui mekanisme integrasi yang ditetapkan, bukan mengubah tabel Program secara langsung.

## Aturan bisnis dan integritas

### Identitas Program

- Setiap Program MUST memiliki slug yang unik.
- Slug digunakan sebagai identitas pada halaman detail Program.
- Perubahan slug harus mempertimbangkan tautan publik yang telah digunakan.

### Status Program

- Program aktif dapat ditampilkan pada website publik.
- Program nonaktif tidak ditampilkan pada halaman daftar dan detail publik.
- Program nonaktif tidak dihapus secara permanen hanya karena tidak lagi ditawarkan.
- Data Lead yang pernah terkait dengan Program tetap dipertahankan.

### Harga Program

- Program dapat menggunakan harga numerik melalui `price_amount`.
- Jika harga belum ditetapkan, Program dapat menggunakan `price_label`.
- Website menampilkan harga dalam format Rupiah atau label harga sesuai data yang tersedia.
- Aturan validasi harus memastikan representasi harga tidak ambigu.
- Materi dan metode pembelajaran disimpan sebagai daftar butir yang bisa diurutkan.
- Jadwal menyimpan hari, rentang waktu, dan mata pelajaran per entri.
- Periode dan catatan biaya ditampilkan bersama nominal biaya jika diisi.

### Unit pengelola

- Setiap Program memiliki `managing_unit`.
- Nilai yang diperbolehkan adalah `yakba` dan `qfa`.
- Nilai bawaan adalah `yakba`.
- Unit pengelola ditentukan administrator melalui CMS.
- Program dengan unit `qfa` menggunakan identitas visual QFA pada halaman publik.

### Galeri gambar

- Administrator dapat mengelola beberapa media untuk setiap Program dan mengatur urutannya.
- Tepat satu media pada galeri dipilih sebagai thumbnail jika galeri berisi gambar.
- Server memvalidasi bahwa thumbnail termasuk dalam galeri sebelum menyimpan Program.
- Jika galeri berisi gambar dan thumbnail belum ditentukan, media pertama pada galeri menjadi thumbnail.
- Saat Program dihapus permanen, PRG meminta CMS mengevaluasi Media yang dirujuk galeri dan thumbnail. Media hanya dihapus jika tidak direferensikan Program atau Product lain.

### Urutan penampilan

- Program dapat memiliki `sort_order`.
- Halaman daftar Program menggunakan urutan tersebut untuk menampilkan kartu Program.
- Jika pengurutan khusus tidak ditetapkan, sistem menggunakan urutan bawaan yang konsisten.

### Kategori Program

- Program dapat diberi satu atau beberapa kategori, baik kategori yang sudah dipakai maupun kategori baru yang dibuat administrator.
- Nilai kategori disimpan pada koleksi Program Payload, bukan disimpulkan dari teks nama atau ringkasan.
- Katalog menggunakan nilai kategori tersimpan untuk filter dan badge Program.

### Kapasitas dan peserta terkonfirmasi

- `capacity_total` diisi administrator sebagai kapasitas maksimal kelas dan boleh kosong jika kapasitas belum ditetapkan.
- `enrolled_count` adalah jumlah peserta yang sudah dikonfirmasi administrator, bukan jumlah Lead.
- Nilai awal `enrolled_count` adalah 0 dan nilainya tidak boleh negatif atau melebihi `capacity_total` jika kapasitas diisi.
- Halaman publik hanya menampilkan jumlah agregat peserta terkonfirmasi, kapasitas, dan sisa kursi; halaman publik tidak menerima atau menampilkan nama maupun asal anak.
- Admin mengubah `enrolled_count` setelah konfirmasi pendaftaran dilakukan di luar sistem. Alur Lead/WhatsApp tidak otomatis mengonfirmasi pendaftaran.

## Integrasi dengan modul lain

### CMS

- CMS menggunakan Payload Admin Panel untuk mengelola Program.
- Operasi administratif harus mengikuti validasi dan aturan bisnis PRG.
- CMS tidak boleh melewati aturan domain PRG ketika menyimpan perubahan.

### LED

- Setiap Lead yang berasal dari Program harus menyimpan referensi konteks Program.
- LED menggunakan identitas Program untuk menghubungkan Lead dengan sumbernya.
- Unit pengelola Lead ditentukan berdasarkan `managing_unit` Program oleh server, bukan berdasarkan nilai yang dikirim langsung oleh klien.
- Konteks historis Lead harus tetap tersedia meskipun Program kemudian dinonaktifkan atau mengalami perubahan.

### SET

- CTA Program menggunakan konfigurasi WhatsApp dan template pesan yang dikelola SET.
- Tidak ada nomor WhatsApp terpisah untuk unit QFA.

### ANL

- Aktivitas Program yang relevan dapat diteruskan ke ANL untuk pengukuran.
- PRG tidak bertanggung jawab atas penyimpanan dan agregasi metrik analitik.

## Alur utama

### 1. Menampilkan daftar Program

1. Pengunjung membuka halaman `/program`.
2. Sistem mengambil Program dengan status aktif.
3. Sistem mengurutkan Program berdasarkan `sort_order`.
4. Sistem menampilkan kartu berisi nama, ringkasan, harga, dan tautan detail.
5. Program QFA menampilkan lencana identitas QFA.

### 2. Menampilkan detail Program

1. Pengunjung membuka `/program/[slug]`.
2. Sistem mencari Program berdasarkan slug.
3. Sistem memastikan Program berstatus aktif.
4. Sistem menampilkan deskripsi, harga, galeri gambar, thumbnail, dan CTA daftar.
5. Jika Program dikelola QFA, halaman menggunakan identitas visual QFA.

### 3. Menggunakan Program sebagai konteks Lead

1. Pengunjung memilih CTA daftar pada Program.
2. Sistem membuka form Lead dengan konteks Program terpilih.
3. LED menerima identitas Program.
4. Server memvalidasi keberadaan dan status Program.
5. Server menentukan unit pengelola berdasarkan data Program.
6. LED menyimpan konteks Program pada Lead.

### 4. Menonaktifkan Program

1. Administrator mengubah status Program melalui CMS.
2. Operasi mengikuti aturan domain PRG.
3. Status Program diperbarui melalui Payload.
4. Program tidak lagi ditampilkan pada website publik.
5. Data historis Lead yang terkait tetap dipertahankan.

## Halaman dan presentasi publik

PRG menyediakan sumber data untuk kebutuhan halaman berikut:

- `/program`: daftar Program aktif.
- `/program/[slug]`: detail Program.
- `/quran-fun-academy`: daftar Program dengan `managing_unit = qfa`.

Halaman QFA menggunakan pengantar statis, identitas visual khusus, dan daftar Program yang dikelola QFA.

Penyajian halaman, komponen UI, metadata SEO, cache, dan strategi rendering merupakan tanggung jawab lapisan presentasi aplikasi.

## Batasan dan risiko

- Data Program dikelola melalui Payload, sehingga perubahan skema mengikuti mekanisme migrasi Payload.
- Integrasi PRG dengan Payload harus menjaga agar validasi domain tidak hanya bergantung pada validasi formulir Admin Panel.
- Penonaktifan Program tidak boleh menghilangkan konteks Lead historis.
- Perubahan slug harus mempertimbangkan dampak terhadap tautan publik dan SEO.
- Integrasi data lintas modul harus mengikuti batas kepemilikan masing-masing modul.
- Strategi revalidasi halaman publik harus ditentukan dalam rancangan teknis implementasi.

## Di luar cakupan

- Pengelolaan Product dan Product Category.
- Pengelolaan Testimonial.
- Pengelolaan Lead dan proses pendaftaran.
- Pengelolaan pembayaran atau transaksi Program.
- Pengelolaan autentikasi administrator.
- Pengelolaan konten statis halaman Tentang Kami dan pengantar halaman QFA.
