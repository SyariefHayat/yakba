# TST — Requirements

> Spesifikasi kebutuhan modul Testimonial (TST), yang mencakup pengelolaan data testimoni orang tua dan penyediaan data untuk kebutuhan konten publik. Aturan lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

Modul TST mencakup:

- Pengelolaan data testimoni orang tua.
- Validasi nama pemberi testimoni dan isi kutipan.
- Pengaktifan dan penonaktifan testimoni.
- Pengaturan urutan penampilan testimoni.
- Penyediaan data testimoni aktif untuk digunakan oleh PUB.

### Aktor

| Aktor      | Tanggung jawab                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| Admin      | Menambah, mengubah, dan menonaktifkan testimoni melalui CMS.                                                       |
| Pengunjung | Melihat testimoni yang ditampilkan pada halaman publik.                                                            |
| PUB        | Menggunakan data testimoni aktif dan menentukan apakah bagian testimoni layak ditampilkan berdasarkan jumlah data. |

## Kebutuhan fungsional

Kebutuhan berikut ditelusurkan ke SRS. Tanggung jawab implementasi dibedakan antara TST, CMS, dan PUB.

| ID kebutuhan sumber | Pernyataan kebutuhan                                                                                                                      | Prioritas | Tanggung jawab                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------- |
| `REQ-F-CMS-005`     | Sistem HARUS mengizinkan admin menambah, mengubah, dan menonaktifkan testimoni yang memuat nama pemberi testimoni dan kutipan.            | Wajib     | CMS menyediakan antarmuka; TST menetapkan aturan domain dan validasi. |
| `REQ-F-PUB-007`     | Sistem HARUS menampilkan bagian testimoni orang tua hanya apabila tersedia minimal 3 testimoni aktif.                                     | Wajib     | PUB                                                                   |
| `REQ-F-PUB-008`     | Sistem TIDAK BOLEH menampilkan testimoni bawaan atau rekaan; seluruh testimoni harus berasal dari data yang dimasukkan admin melalui CMS. | Wajib     | TST dan PUB                                                           |

## Kebutuhan validasi dan integritas

- Nama pemberi testimoni HARUS diisi.
- Kutipan testimoni HARUS diisi.
- Testimoni nonaktif TIDAK BOLEH disediakan sebagai data untuk halaman publik.
- Penonaktifan testimoni TIDAK BOLEH menghapus data secara permanen.
- Urutan penampilan testimoni HARUS dapat dikelola oleh admin.
- Sistem TIDAK BOLEH membuat data testimoni otomatis atau menggunakan konten contoh sebagai testimoni publik.

## Kebutuhan integrasi

### CMS

- Admin mengelola testimoni melalui Payload Admin Panel.
- Operasi tambah, ubah, dan nonaktifkan harus mengikuti validasi domain TST.
- Akses operasi administratif harus mengikuti kebijakan otorisasi yang berlaku.

### PUB

- PUB dapat mengambil daftar testimoni aktif dari TST.
- PUB menggunakan urutan penampilan yang ditetapkan pada data testimoni.
- PUB hanya menampilkan bagian testimoni apabila tersedia minimal tiga data aktif.
- Jika jumlah testimoni aktif kurang dari tiga, bagian testimoni tidak ditampilkan.

## Kebutuhan non-fungsional

- Data testimoni harus diakses melalui sisi server dan tidak boleh membuka akses tulis publik.
- Pengambilan data testimoni untuk halaman publik harus mendukung strategi caching dan revalidasi yang digunakan aplikasi.
- Pengelolaan data harus mengikuti batas kepemilikan koleksi Payload sesuai ADR-0010.
- Validasi data harus diterapkan pada sisi server, bukan hanya pada antarmuka CMS.
- Antarmuka pengelolaan testimoni harus dapat digunakan melalui perangkat desktop maupun ponsel.

## Kriteria penerimaan

| ID           | Kriteria penerimaan                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------ |
| `AC-TST-001` | Admin dapat menambahkan testimoni dengan nama pemberi testimoni dan kutipan yang valid.                      |
| `AC-TST-002` | Admin dapat mengubah nama dan kutipan testimoni yang sudah tersimpan.                                        |
| `AC-TST-003` | Admin dapat menonaktifkan testimoni tanpa menghapus data secara permanen.                                    |
| `AC-TST-004` | Testimoni nonaktif tidak muncul pada halaman publik.                                                         |
| `AC-TST-005` | Testimoni aktif dapat diurutkan berdasarkan nilai urutan yang ditetapkan.                                    |
| `AC-TST-006` | Bagian testimoni pada Beranda ditampilkan ketika terdapat minimal tiga testimoni aktif.                      |
| `AC-TST-007` | Bagian testimoni pada Beranda tidak ditampilkan ketika jumlah testimoni aktif kurang dari tiga.              |
| `AC-TST-008` | Sistem tidak menampilkan testimoni bawaan, rekaan, atau data contoh sebagai konten publik.                   |
| `AC-TST-009` | Data testimoni yang disimpan admin dapat digunakan pada halaman publik tanpa perubahan kode oleh pengembang. |

## Batas modul

- TST memiliki aturan domain dan data testimoni.
- CMS bertanggung jawab atas antarmuka administratif.
- PUB bertanggung jawab atas penyajian dan aturan visibilitas bagian testimoni.
- AUTH bertanggung jawab atas batas domain autentikasi dan otorisasi.
- Payload CMS bertanggung jawab atas persistensi dan migrasi koleksi Testimonial.
- TST tidak mengelola konten halaman Tentang Kami, Program, Produk, maupun konfigurasi situs.
