# PRG — Requirements

> Spesifikasi kebutuhan fungsional dan kriteria penerimaan modul Program (PRG). Kebutuhan mengikuti batas tanggung jawab modul yang ditetapkan dalam Design. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Ruang lingkup

Modul PRG bertanggung jawab atas pengelolaan data dan aturan bisnis Program YAKBA dan Qur'an Fun Academy (QFA).

Modul ini mencakup:

- Penyediaan daftar Program aktif.
- Penyediaan halaman detail Program.
- Pengelolaan informasi dan harga Program.
- Pengelolaan status aktif dan nonaktif Program.
- Pengelolaan unit pengelola Program.
- Pengaturan urutan penampilan Program.
- Penyediaan konteks Program untuk proses Lead.

Pengelolaan administratif dilakukan melalui CMS berbasis Payload. CMS bertindak sebagai antarmuka pengelolaan, sedangkan PRG tetap menjadi pemilik aturan bisnis Program.

## Aktor

| Aktor         | Hak akses dan tanggung jawab                                                        |
| ------------- | ----------------------------------------------------------------------------------- |
| Pengunjung    | Melihat daftar dan detail Program serta memulai proses pendaftaran.                 |
| Administrator | Mengelola informasi, harga, status, urutan, dan unit pengelola Program melalui CMS. |
| Modul LED     | Menggunakan identitas dan konteks Program dalam proses pembuatan Lead.              |
| Modul CMS     | Menyediakan antarmuka administratif untuk operasi Program.                          |

## Kebutuhan fungsional

| ID              | Pernyataan kebutuhan                                                                                                                                                         | Prioritas |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-PRG-001` | Sistem **HARUS** menyediakan halaman Program yang menampilkan seluruh Program aktif dalam bentuk kartu berisi thumbnail, nama, ringkasan, harga, dan tautan ke halaman detail. | Wajib     |
| `REQ-F-PRG-002` | Sistem **HARUS** mengakomodasi Program awal: Belajar Mengaji, Kelas Bahasa (Inggris dan Arab), Kreativitas Seni dan Karya, serta Program Ekstra (Eksplorasi Alam dan Sains). | Wajib     |
| `REQ-F-PRG-003` | Sistem **HARUS** menyediakan halaman detail untuk setiap Program yang memuat galeri gambar, deskripsi, harga, dan CTA daftar.                                               | Wajib     |
| `REQ-F-PRG-004` | Sistem **HARUS** menampilkan harga Program pada kartu dan halaman detail; jika harga belum ditetapkan, sistem menampilkan keterangan yang ditentukan administrator.          | Wajib     |
| `REQ-F-PRG-005` | Setiap kartu dan halaman detail Program **HARUS** memiliki CTA daftar yang membuka form Lead dengan konteks Program terpilih.                                                | Wajib     |
| `REQ-F-PRG-006` | Program yang dinonaktifkan **HARUS** tidak tampil pada situs publik, sementara data Lead yang pernah terkait tetap tersimpan.                                                | Wajib     |
| `REQ-F-PRG-007` | Sistem **SEBAIKNYA** memungkinkan administrator mengatur urutan tampil Program.                                                                                              | Sebaiknya |
| `REQ-F-PRG-008` | Sistem **HARUS** menyimpan atribut unit pengelola (YAKBA atau Qur'an Fun Academy) pada setiap Program; nilai bawaannya YAKBA.                                                | Wajib     |
| `REQ-F-PRG-009` | Kartu dan halaman detail Program yang dikelola QFA **HARUS** menampilkan lencana "oleh Qur'an Fun Academy" dan memakai identitas visual QFA pada halaman detailnya.          | Wajib     |
| `REQ-F-PRG-010` | Halaman Program **SEBAIKNYA** menyediakan penyaringan berdasarkan unit pengelola.                                                                                            | Sebaiknya |
| `REQ-F-PRG-011` | Administrator **HARUS** dapat mengelola beberapa gambar pada Program dan memilih tepat satu gambar dari galeri tersebut sebagai thumbnail.                                      | Wajib     |
| `REQ-F-PRG-012` | Administrator **HARUS** dapat mengelola deskripsi Program yang terstruktur, meliputi materi, metode pembelajaran, jadwal kelas, biaya, dan catatan biaya.                   | Wajib     |
| `REQ-F-PRG-013` | Penghapusan permanen Program **HARUS** menghapus Media yang tidak lagi dipakai konten lain dan mempertahankan Media yang masih direferensikan.                            | Wajib     |
| `REQ-F-PRG-014` | Administrator **HARUS** dapat memilih kategori Program yang ada atau menambahkan kategori baru, dan katalog publik **HARUS** menggunakan kategori tersimpan untuk badge serta filter. | Wajib     |
| `REQ-F-PRG-015` | Administrator **HARUS** dapat mengatur kapasitas dan jumlah peserta yang telah dikonfirmasi; halaman detail publik hanya menampilkan jumlah agregat dan sisa kursi, tanpa identitas peserta. | Wajib |

## Kebutuhan validasi dan integritas

- Setiap Program HARUS memiliki slug unik.
- Nama Program HARUS tersedia dan tidak boleh kosong.
- Program HARUS memiliki status aktif atau nonaktif.
- Unit pengelola hanya boleh bernilai `yakba` atau `qfa`.
- Unit pengelola bawaan adalah `yakba`.
- Nilai harga numerik tidak boleh negatif.
- Jika harga belum ditetapkan, sistem HARUS dapat menggunakan label harga seperti "Hubungi kami".
- Gambar thumbnail Program HARUS merupakan salah satu gambar pada galeri Program tersebut.
- Jika Program memiliki galeri gambar, tepat satu gambar HARUS dipilih sebagai thumbnail.
- Referensi Program yang digunakan oleh Lead HARUS tetap dapat dikenali meskipun Program dinonaktifkan.
- Pengunjung tidak boleh mengubah unit pengelola melalui data yang dikirim dari sisi klien.
- Jadwal Program menyimpan hari, rentang waktu, dan mata pelajaran sebagai entri terstruktur.
- Materi dan metode pembelajaran disimpan sebagai daftar butir yang dapat diurutkan.
- Biaya dapat memiliki periode dan keterangan tambahan, misalnya frekuensi kelas dan batas peserta.

## Kebutuhan integrasi

### Integrasi CMS

- Administrator mengelola Program melalui Payload Admin Panel.
- CMS HARUS menggunakan aturan validasi dan integritas domain PRG.
- Perubahan data Program HARUS tersimpan melalui mekanisme persistensi yang dimiliki Payload.
- CMS tidak boleh mengelola Product, Product Category, atau Testimonial sebagai bagian dari tanggung jawab PRG.

### Integrasi LED

- CTA daftar HARUS meneruskan identitas Program yang dipilih kepada LED.
- LED HARUS memvalidasi identitas dan status Program melalui PRG.
- Unit pengelola Lead HARUS ditentukan server berdasarkan data Program.
- Penonaktifan atau perubahan informasi Program tidak boleh menghapus konteks Lead historis.

### Integrasi SET

- CTA daftar menggunakan konfigurasi WhatsApp dan template pesan yang dikelola SET.
- Program QFA tetap menggunakan konfigurasi WhatsApp YAKBA.
- PRG tidak menyediakan konfigurasi nomor WhatsApp terpisah untuk QFA.

## Kebutuhan nonfungsional

- Halaman daftar dan detail Program HARUS responsif pada perangkat seluler.
- Data Program publik hanya boleh menampilkan atribut yang memang diperlukan pengunjung.
- Program nonaktif tidak boleh dapat diakses sebagai konten publik melalui URL detail.
- Pengambilan data Program HARUS mendukung strategi caching dan revalidasi halaman publik.
- Operasi administratif HARUS memerlukan autentikasi dan otorisasi yang sesuai.
- Kegagalan pengambilan data Program HARUS ditangani tanpa menampilkan informasi internal sistem kepada pengunjung.

## Kriteria penerimaan

| ID           | Kriteria penerimaan                                                                                                                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AC-PRG-001` | Halaman `/program` menampilkan seluruh Program aktif dengan thumbnail, nama, ringkasan, harga, dan tautan detail.                                                  |
| `AC-PRG-002` | Empat kelompok Program awal tersedia sebagai data awal sistem sesuai kebutuhan SRS.                                                                              |
| `AC-PRG-003` | Halaman detail menampilkan galeri gambar, deskripsi, harga, dan CTA daftar untuk Program aktif.                                                                   |
| `AC-PRG-004` | Program dengan harga numerik menampilkan harga dalam format Rupiah, sedangkan Program tanpa harga numerik menampilkan label harga yang ditetapkan administrator. |
| `AC-PRG-005` | CTA daftar membuka form Lead dengan identitas Program yang benar.                                                                                                |
| `AC-PRG-006` | Program nonaktif tidak muncul pada daftar publik dan tidak dapat diakses melalui halaman detail publik; Lead historisnya tetap tersedia.                         |
| `AC-PRG-007` | Administrator dapat mengatur urutan Program melalui CMS apabila fitur pengurutan diterapkan.                                                                     |
| `AC-PRG-008` | Program baru secara bawaan memiliki unit pengelola YAKBA dan administrator dapat memilih QFA.                                                                    |
| `AC-PRG-009` | Program QFA menampilkan lencana identitas QFA dan halaman detailnya menggunakan identitas visual QFA.                                                            |
| `AC-PRG-010` | Pengunjung dapat menyaring daftar Program berdasarkan unit pengelola apabila fitur penyaringan diterapkan.                                                       |
| `AC-PRG-011` | Administrator dapat menambah dan mengurutkan beberapa gambar pada Program serta memilih satu gambar galeri sebagai thumbnail; thumbnail di luar galeri ditolak.   |
| `AC-PRG-012` | Administrator dapat mengisi dan mengurutkan materi, metode pembelajaran, jadwal kelas, biaya beserta periode, dan catatan biaya; halaman detail menampilkan bagian yang terisi. |
| `AC-PRG-013` | Setelah Program dihapus, Media khusus Program terhapus dari koleksi Media; Media yang masih digunakan Product atau Program lain tetap tersedia. |
| `AC-PRG-014` | Administrator dapat memilih kategori Program yang ada atau mengetik kategori baru di Payload; badge dan filter katalog menampilkan kategori tersimpan. |
| `AC-PRG-015` | Administrator dapat mengatur kapasitas dan jumlah peserta terkonfirmasi; halaman detail menampilkan jumlah agregat serta sisa kursi, tidak menampilkan nama atau asal anak. |

## Batasan modul

- PRG hanya mengelola domain Program.
- Product dan Product Category dikelola oleh modul CAT.
- Antarmuka pengelolaan Program disediakan oleh CMS.
- Autentikasi administrator ditangani Payload Auth melalui integrasi CMS dan batas domain AUTH.
- Data Lead dimiliki oleh LED.
- Konfigurasi WhatsApp dimiliki oleh SET.
- PRG tidak menyediakan keranjang, checkout, atau pembayaran daring.
- PRG tidak mengelola pendaftaran secara langsung; proses tersebut ditangani oleh LED.
