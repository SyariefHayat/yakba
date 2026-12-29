# PRV — Requirements

> Spesifikasi kebutuhan fungsional dan kriteria penerimaan untuk pengelolaan kebijakan privasi dan persetujuan penggunaan data pribadi. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

Modul PRV mencakup:

- Penyediaan halaman Kebijakan Privasi.
- Pengelolaan teks persetujuan penggunaan data.
- Pengelolaan versi teks persetujuan.
- Penyediaan informasi pihak pengelola data pribadi.
- Penyediaan informasi masa retensi dan prosedur permintaan penghapusan data.
- Integrasi teks dan versi persetujuan dengan modul LED.

### Aktor

| Aktor         | Peran                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------- |
| Pengunjung    | Membaca Kebijakan Privasi dan memberikan persetujuan pada form lead.                        |
| Administrator | Mengelola Kebijakan Privasi dan teks persetujuan melalui CMS.                               |
| Pemilik YAKBA | Bertanggung jawab atas kebijakan pengelolaan data dan tindak lanjut permintaan penghapusan. |

## Kebutuhan fungsional

| ID              | Kebutuhan                                                                                                                                                                                                | Prioritas |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-PRV-001` | Sistem HARUS menyediakan halaman Kebijakan Privasi yang menjelaskan data yang dikumpulkan, tujuan penggunaan termasuk pemasaran oleh YAKBA, masa retensi 12 bulan, dan cara meminta penghapusan data.    | Wajib     |
| `REQ-F-PRV-002` | Form lead HARUS menampilkan teks persetujuan yang menyebut penggunaan data untuk komunikasi dan pemasaran oleh YAKBA beserta unitnya, termasuk Qur'an Fun Academy, disertai tautan ke Kebijakan Privasi. | Wajib     |
| `REQ-F-PRV-003` | Sistem HARUS menyimpan bukti persetujuan setiap lead berupa waktu dan versi teks persetujuan yang digunakan.                                                                                             | Wajib     |
| `REQ-F-PRV-004` | Kebijakan Privasi HARUS mencantumkan kontak resmi untuk permintaan penghapusan data, dan pemilik HARUS menangani permintaan tersebut melalui mekanisme pengelolaan lead.                                 | Wajib     |
| `REQ-F-PRV-005` | Kebijakan Privasi dan teks persetujuan HARUS menyebut pihak pengelola data pribadi, yaitu YAKBA serta QFA apabila merupakan badan hukum terpisah.                                                        | Wajib     |

## Kebutuhan pengelolaan persetujuan

| ID              | Kebutuhan                                                                                                                                    | Prioritas |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-PRV-006` | Sistem HARUS memberikan identitas versi pada setiap perubahan teks persetujuan yang mengubah isi atau cakupan persetujuan.                   | Wajib     |
| `REQ-F-PRV-007` | Sistem HARUS mempertahankan versi teks persetujuan yang pernah digunakan agar bukti persetujuan historis tetap dapat ditelusuri.             | Wajib     |
| `REQ-F-PRV-008` | Sistem HARUS memastikan hanya satu versi teks persetujuan yang aktif untuk form lead pada satu waktu.                                        | Wajib     |
| `REQ-F-PRV-009` | Sistem HARUS menyediakan teks dan identitas versi persetujuan aktif kepada modul LED.                                                        | Wajib     |
| `REQ-F-PRV-010` | Sistem HARUS mengharuskan pengunjung memberikan persetujuan secara eksplisit dan tidak boleh mengaktifkan kotak persetujuan secara otomatis. | Wajib     |
| `REQ-F-PRV-011` | Untuk pendaftaran program yang mengumpulkan nama anak dan asal sekolah/daerah, teks persetujuan aktif HARUS menjelaskan data tersebut, tujuan pemrosesan, masa retensi, dan persetujuan orang tua/wali. | Wajib |

## Kebutuhan integrasi antarmodul

| Modul | Kebutuhan integrasi                                                                               |
| ----- | ------------------------------------------------------------------------------------------------- |
| LED   | Menggunakan teks dan versi persetujuan aktif serta menyimpan bukti persetujuan bersama data lead. |
| CMS   | Menyediakan antarmuka administrator untuk mengelola Kebijakan Privasi dan teks persetujuan.       |
| AUTH  | Memastikan pengelolaan konten hanya dapat dilakukan administrator yang memiliki hak akses.        |
| PUB   | Menampilkan halaman Kebijakan Privasi kepada pengunjung.                                          |

## Kebutuhan non-fungsional

| ID                | Kebutuhan                                                                                                         | Prioritas |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-NFR-PRV-001` | Konten Kebijakan Privasi dan teks persetujuan HARUS dapat diakses dengan baik melalui perangkat mobile.           | Wajib     |
| `REQ-NFR-PRV-002` | Sistem HARUS menjaga konsistensi identitas versi persetujuan antara PRV dan bukti persetujuan yang disimpan LED.  | Wajib     |
| `REQ-NFR-PRV-003` | Pengunjung HARUS dapat membaca Kebijakan Privasi tanpa autentikasi.                                               | Wajib     |
| `REQ-NFR-PRV-004` | Pengelolaan Kebijakan Privasi dan teks persetujuan HARUS dilindungi melalui pemeriksaan otorisasi di sisi server. | Wajib     |

## Kriteria penerimaan

| ID           | Kriteria penerimaan                                                                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AC-PRV-001` | Halaman Kebijakan Privasi tersedia dan menjelaskan data yang dikumpulkan, tujuan penggunaan, masa retensi 12 bulan, serta cara meminta penghapusan data. |
| `AC-PRV-002` | Halaman Kebijakan Privasi mencantumkan kontak resmi untuk permintaan penghapusan data.                                                                   |
| `AC-PRV-003` | Form lead menampilkan teks persetujuan yang menjelaskan penggunaan data untuk komunikasi dan pemasaran oleh YAKBA beserta unit terkait.                  |
| `AC-PRV-004` | Form lead menyediakan tautan menuju halaman Kebijakan Privasi.                                                                                           |
| `AC-PRV-005` | Kotak persetujuan tidak aktif secara otomatis ketika form dibuka.                                                                                        |
| `AC-PRV-006` | Pengiriman form tidak dapat dilanjutkan apabila pengunjung belum memberikan persetujuan.                                                                 |
| `AC-PRV-007` | Setiap lead yang berhasil disimpan memiliki waktu dan identitas versi persetujuan.                                                                       |
| `AC-PRV-008` | Perubahan isi atau cakupan teks persetujuan menghasilkan versi baru dan tidak mengubah versi historis yang sudah digunakan.                              |
| `AC-PRV-009` | Hanya satu versi persetujuan yang aktif pada satu waktu.                                                                                                 |
| `AC-PRV-010` | LED dapat mengambil teks dan identitas versi persetujuan yang sedang aktif.                                                                              |
| `AC-PRV-011` | Pengunjung dapat membaca Kebijakan Privasi tanpa login.                                                                                                  |
| `AC-PRV-012` | Administrator tanpa hak akses yang sesuai tidak dapat mengubah Kebijakan Privasi maupun teks persetujuan.                                                |
| `AC-PRV-013` | Permintaan penghapusan data yang diterima melalui kontak resmi dapat ditindaklanjuti melalui mekanisme penghapusan lead pada LED.                        |
| `AC-PRV-014` | Versi persetujuan form pendaftaran anak menyebut nama anak, asal sekolah/daerah, tujuan pemrosesan, masa retensi, dan persetujuan orang tua/wali. |

## Batasan modul

- PRV tidak menyimpan data pribadi lead.
- PRV tidak menyimpan bukti persetujuan per lead; tanggung jawab tersebut berada pada LED.
- PRV tidak menjalankan proses penghapusan data lead.
- PRV tidak mengelola autentikasi administrator.
- CMS hanya menyediakan antarmuka pengelolaan dan tidak mengambil alih aturan domain PRV.
- Penyimpanan data persetujuan historis harus mempertahankan keterkaitan antara versi teks dan bukti persetujuan yang disimpan LED.
