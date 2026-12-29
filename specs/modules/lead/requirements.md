# LED — Requirements

> Spesifikasi kebutuhan modul Lead Management (LED), yang mencakup penerimaan lead dari pengunjung, penyimpanan data, pengalihan ke WhatsApp, dan pengelolaan data lead oleh administrator. Aturan lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

Modul LED mencakup:

- Penerimaan lead melalui form publik.
- Validasi data pengunjung dan konteks target.
- Penyimpanan data lead dan bukti persetujuan.
- Pencegahan pengiriman lead ganda.
- Perlindungan form dari spam dan penyalahgunaan.
- Pengalihan pengunjung ke WhatsApp.
- Pengelolaan daftar dan detail lead oleh admin.
- Pencarian, penyaringan, dan ekspor lead.
- Penghapusan lead berdasarkan permintaan.
- Penghapusan lead berdasarkan masa retensi.

### Aktor

| Aktor      | Tanggung jawab                                                    |
| ---------- | ----------------------------------------------------------------- |
| Pengunjung | Mengisi form lead dan memberikan persetujuan penggunaan data.     |
| Admin      | Melihat, mencari, menyaring, mengekspor, dan menghapus data lead. |
| PRG        | Menyediakan informasi program dan unit pengelolanya.              |
| CAT        | Menyediakan informasi produk.                                     |
| PRV        | Menyediakan teks dan versi persetujuan serta kebijakan privasi.   |
| SET        | Menyediakan nomor WhatsApp tujuan dan template pesan.             |
| ANL        | Menggunakan informasi kejadian lead untuk kebutuhan analitik.     |

## Kebutuhan fungsional

### Penerimaan dan penyimpanan lead

| ID              | Pernyataan kebutuhan                                                                                                                                                                     | Prioritas                |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `REQ-F-LED-001` | Sistem HARUS menampilkan form lead setiap kali pengunjung menekan CTA daftar atau pesan, sebelum pengunjung diarahkan ke WhatsApp.                                                       | Wajib                    |
| `REQ-F-LED-002` | Form HARUS memuat kolom nama (wajib), nomor WhatsApp (opsional), email (opsional), dan kotak persetujuan data.                                                                           | Wajib                    |
| `REQ-F-LED-003` | Sistem HARUS menolak pengiriman form apabila nama kosong, persetujuan tidak dicentang, atau nomor WhatsApp maupun email sama-sama kosong.                                                | Wajib — Usulan dalam SRS |
| `REQ-F-LED-004` | Sistem HARUS memeriksa format nomor WhatsApp Indonesia dan format email yang diisi serta menampilkan pesan kesalahan yang jelas di dekat kolom terkait.                                  | Wajib                    |
| `REQ-F-LED-005` | Sistem HARUS menyimpan lead yang memuat nama, nomor WhatsApp, email, nama program atau produk, halaman asal, waktu pengiriman, dan bukti persetujuan (waktu dan versi teks persetujuan). | Wajib                    |
| `REQ-F-LED-006` | Setelah lead tersimpan, sistem HARUS mengarahkan pengunjung ke WhatsApp dengan pesan terisi otomatis yang memuat nama pengunjung serta nama program atau produk.                         | Wajib                    |
| `REQ-F-LED-007` | Jika penyimpanan lead gagal atau melewati batas waktu, sistem HARUS tetap mengarahkan pengunjung ke WhatsApp dan mencatat kegagalan pada log sistem.                                     | Wajib                    |
| `REQ-F-LED-008` | Sistem HARUS mencegah pembuatan lead ganda akibat ketukan ganda atau pengiriman ulang.                                                                                                   | Wajib                    |
| `REQ-F-LED-009` | Sistem HARUS menerapkan honeypot dan pembatasan laju pada form, serta TIDAK BOLEH mewajibkan CAPTCHA.                                                                                    | Wajib                    |
| `REQ-F-LED-010` | Kotak persetujuan TIDAK BOLEH tercentang secara bawaan.                                                                                                                                  | Wajib                    |
| `REQ-F-LED-011` | Sistem HARUS mencatat unit pengelola pada setiap lead mengikuti program yang dipilih; produk dicatat sebagai YAKBA. Nilai ini ditentukan sistem, bukan diisi pengunjung.                 | Wajib                    |
| `REQ-F-LED-012` | Form pendaftaran program HARUS meminta nama anak dan asal sekolah/daerah serta meminta pengisi menyatakan dirinya orang tua/wali dan menyetujui pemrosesan data anak. | Wajib |

### Pengelolaan lead oleh admin

| ID              | Pernyataan kebutuhan                                                                                                                     | Prioritas |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-LDA-001` | Sistem HARUS menampilkan daftar lead kepada admin, diurutkan dari yang terbaru.                                                          | Wajib     |
| `REQ-F-LDA-002` | Sistem HARUS menyediakan penyaringan lead berdasarkan rentang tanggal dan program atau produk, serta pencarian berdasarkan nama.         | Wajib     |
| `REQ-F-LDA-003` | Sistem HARUS menyediakan ekspor lead ke CSV yang memuat nama, nomor WhatsApp, email, program atau produk, waktu, dan status persetujuan. | Wajib     |
| `REQ-F-LDA-004` | Ekspor CSV HARUS mengikuti penyaringan yang sedang aktif.                                                                                | Wajib     |
| `REQ-F-LDA-005` | Sistem HARUS mengizinkan admin menghapus lead secara permanen untuk menindaklanjuti permintaan penghapusan data.                         | Wajib     |
| `REQ-F-LDA-006` | Sistem HARUS menghapus lead yang berumur lebih dari 12 bulan, secara otomatis atau melalui prosedur yang dijalankan pemilik.             | Wajib     |
| `REQ-F-LDA-007` | Data lead HARUS hanya dapat dilihat oleh admin yang telah masuk.                                                                         | Wajib     |
| `REQ-F-LDA-008` | Daftar lead admin HARUS menampilkan nama anak dan asal sekolah/daerah bersama lead, dan hanya tersedia melalui endpoint admin terotorisasi. | Wajib |

## Kebutuhan validasi dan integritas

- Nama pengunjung wajib diisi.
- Minimal satu informasi kontak, yaitu nomor WhatsApp atau email, wajib tersedia.
- Nomor WhatsApp dan email harus divalidasi apabila diisi.
- Persetujuan data harus diberikan secara eksplisit.
- Sistem harus memverifikasi bahwa konteks program atau produk masih valid dan aktif.
- Unit pengelola ditentukan berdasarkan data target, bukan masukan pengunjung.
- Snapshot nama program atau produk harus dipertahankan pada data lead.
- Nama anak dan asal sekolah/daerah dikumpulkan hanya untuk menindaklanjuti pendaftaran program serta ditampilkan kepada admin berotorisasi.
- Pengajuan form lead bukan bukti pendaftaran yang telah dikonfirmasi; jumlah peserta terkonfirmasi dikelola terpisah pada Program.
- Identitas pengiriman harus unik untuk mencegah penyimpanan ganda.
- Seluruh validasi dan pemeriksaan otorisasi harus dilakukan di sisi server.

## Kebutuhan integrasi

### PRG dan CAT

- Form lead harus menerima konteks program atau produk dari halaman asal.
- LED harus memvalidasi target melalui modul pemiliknya.
- LED harus menyimpan snapshot nama dan unit pengelola yang relevan.
- Data lead historis tidak boleh berubah hanya karena nama atau status target berubah.

### PRV

- Form harus menampilkan teks persetujuan yang dikelola PRV.
- Bukti persetujuan harus menyimpan waktu dan versi teks yang disetujui.
- Persyaratan persetujuan mengikuti `REQ-F-PRV-002` dan `REQ-F-PRV-003`.

### SET

- Nomor WhatsApp tujuan harus bersumber dari konfigurasi pusat.
- Template pesan harus bersumber dari konfigurasi pusat.
- Form lead tidak boleh memiliki konfigurasi nomor tujuan yang terpisah dari tombol tanya umum.

### ANL

- Keberhasilan penyimpanan lead dapat digunakan sebagai peristiwa untuk pengukuran.
- Informasi untuk analitik harus mengikuti batas privasi dan tidak menyalin data pribadi secara tidak perlu.

### CMS dan AUTH

- Admin harus dapat mengakses pengelolaan lead melalui CMS.
- CMS meneruskan operasi pengelolaan data ke LED.
- Daftar, detail, ekspor, dan penghapusan lead harus dilindungi otorisasi di sisi server.
- Pengunjung publik tidak boleh mengakses data lead yang tersimpan.

## Kebutuhan non-fungsional

### Keamanan dan privasi

- Data lead hanya boleh diakses melalui sisi server.
- Akses publik ke data lead harus ditolak.
- Operasi administratif harus memerlukan sesi admin yang valid dan otorisasi yang sesuai.
- Data pribadi tidak boleh dimasukkan ke log secara berlebihan.
- Masa retensi data mengikuti kebijakan privasi selama 12 bulan.

### Keandalan

- Kegagalan penyimpanan lead tidak boleh menghalangi pengunjung untuk melanjutkan komunikasi melalui WhatsApp.
- Pencegahan duplikasi harus tetap berlaku pada pengiriman ulang.
- Proses penghapusan berdasarkan retensi harus dapat dijalankan secara konsisten.

### Kinerja

- Form lead harus tetap responsif pada perangkat seluler.
- Pengalihan ke WhatsApp tidak boleh bergantung pada keberhasilan penyimpanan lead.
- Pengambilan daftar lead dan ekspor harus mendukung penyaringan tanpa harus mengambil seluruh data ke sisi klien.

### Pemeliharaan

- Skema dan migrasi tabel operasional lead dikelola menggunakan Drizzle.
- Proses terjadwal untuk retensi menjadi tanggung jawab LED.
- Rate limit dan idempotensi tidak boleh bergantung pada memori lokal proses serverless; rate limit ditangani Vercel WAF dan idempotensi dijamin database.

## Kriteria penerimaan

### Pengiriman lead

| ID           | Kriteria penerimaan                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `AC-LED-001` | CTA daftar atau pesan membuka form lead sebelum pengunjung diarahkan ke WhatsApp.                                          |
| `AC-LED-002` | Form menampilkan nama, nomor WhatsApp, email, dan persetujuan data.                                                        |
| `AC-LED-003` | Form menolak nama kosong, persetujuan yang belum diberikan, atau kondisi ketika nomor WhatsApp dan email sama-sama kosong. |
| `AC-LED-004` | Format nomor WhatsApp dan email yang tidak valid menghasilkan pesan kesalahan yang jelas.                                  |
| `AC-LED-005` | Lead yang valid tersimpan dengan data pengunjung, konteks target, halaman asal, waktu, dan bukti persetujuan.              |
| `AC-LED-006` | Setelah penyimpanan berhasil, pengunjung diarahkan ke WhatsApp dengan pesan yang memuat nama dan konteks target.           |
| `AC-LED-007` | Jika penyimpanan gagal atau melewati batas waktu, pengunjung tetap dapat diarahkan ke WhatsApp dan kegagalan tercatat.     |
| `AC-LED-008` | Pengiriman ulang dengan identitas pengiriman yang sama tidak menghasilkan lead ganda.                                      |
| `AC-LED-009` | Honeypot dan rate limit diterapkan tanpa mewajibkan CAPTCHA.                                                               |
| `AC-LED-010` | Kotak persetujuan tidak tercentang secara bawaan.                                                                          |
| `AC-LED-011` | Unit pengelola ditentukan sistem berdasarkan program atau produk yang dipilih.                                             |
| `AC-LED-012` | Form meminta nama anak dan asal sekolah/daerah serta pernyataan persetujuan orang tua/wali; nilai tersebut tersimpan bersama lead dan tampil di pengelolaan lead admin. |

### Pengelolaan lead

| ID           | Kriteria penerimaan                                                                                            |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| `AC-LDA-001` | Admin dapat melihat daftar lead dengan urutan terbaru.                                                         |
| `AC-LDA-002` | Admin dapat menyaring lead berdasarkan rentang tanggal dan program atau produk serta mencari berdasarkan nama. |
| `AC-LDA-003` | Admin dapat mengekspor data lead ke CSV dengan kolom yang disyaratkan.                                         |
| `AC-LDA-004` | Hasil ekspor CSV mengikuti filter yang sedang diterapkan.                                                      |
| `AC-LDA-005` | Admin dapat menghapus lead secara permanen untuk memenuhi permintaan penghapusan data.                         |
| `AC-LDA-006` | Lead yang berumur lebih dari 12 bulan dapat dihapus melalui prosedur retensi.                                  |
| `AC-LDA-007` | Data lead tidak dapat dilihat oleh pengunjung publik atau pihak yang tidak memiliki otorisasi admin.           |
| `AC-LDA-008` | Admin berotorisasi dapat melihat nama anak dan asal sekolah/daerah pada lead program; endpoint publik tidak mengembalikan kedua nilai tersebut. |

## Batas modul

- LED memiliki data lead dan aturan penerimaannya.
- PRG memiliki data dan aturan program.
- CAT memiliki data dan aturan produk.
- PRV memiliki teks persetujuan dan kebijakan privasi.
- SET memiliki konfigurasi nomor WhatsApp dan template pesan.
- ANL memiliki data agregat dan metrik analitik.
- CMS menyediakan antarmuka administratif, bukan pemilik data lead.
- AUTH menyediakan batas domain autentikasi dan otorisasi.
- Proses retensi merupakan tanggung jawab LED dan tidak memerlukan modul JOB tersendiri.
