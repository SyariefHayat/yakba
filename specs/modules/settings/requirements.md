# SET — Requirements

> Spesifikasi kebutuhan fungsional dan kriteria penerimaan untuk pengelolaan konfigurasi situs YAKBA Learning Center. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

Modul SET mencakup:

- Pengelolaan nomor WhatsApp tujuan.
- Pengelolaan template pesan WhatsApp untuk lead.
- Pengelolaan template pesan WhatsApp untuk pertanyaan umum.
- Pengelolaan teks atau angka trust signal.
- Pengelolaan alamat dan email resmi.
- Pengelolaan tautan media sosial.
- Pengelolaan URL sematan Google Maps.
- Penyediaan konfigurasi pusat kepada modul yang membutuhkan.

### Aktor

| Aktor          | Peran                                                         |
| -------------- | ------------------------------------------------------------- |
| Administrator  | Mengelola konfigurasi situs melalui CMS.                      |
| Pengunjung     | Menggunakan fitur publik yang memanfaatkan konfigurasi situs. |
| Modul aplikasi | Mengambil konfigurasi sesuai kebutuhan masing-masing.         |

## Kebutuhan fungsional

### Pengelolaan konfigurasi

| ID              | Kebutuhan                                                                                                                                   | Prioritas |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-SET-001` | Sistem HARUS menyediakan pengelolaan konfigurasi situs melalui CMS.                                                                         | Wajib     |
| `REQ-F-SET-002` | Sistem HARUS menyediakan satu konfigurasi pusat untuk nomor WhatsApp dan template pesan agar seluruh CTA menggunakan tujuan yang konsisten. | Wajib     |
| `REQ-F-SET-003` | Sistem HARUS memungkinkan administrator mengubah nomor WhatsApp tujuan.                                                                     | Wajib     |
| `REQ-F-SET-004` | Sistem HARUS memungkinkan administrator mengubah template pesan WhatsApp untuk form lead.                                                   | Wajib     |
| `REQ-F-SET-005` | Sistem HARUS memungkinkan administrator mengubah template pesan WhatsApp untuk pertanyaan umum.                                             | Wajib     |
| `REQ-F-SET-006` | Sistem HARUS memungkinkan administrator mengubah teks atau angka trust signal pada halaman publik.                                          | Wajib     |
| `REQ-F-SET-007` | Sistem HARUS memungkinkan administrator mengubah alamat dan email resmi YAKBA.                                                              | Wajib     |
| `REQ-F-SET-008` | Sistem HARUS memungkinkan administrator mengelola tautan TikTok, Instagram, Facebook, X, dan Linktree.                                      | Wajib     |
| `REQ-F-SET-009` | Sistem HARUS memungkinkan administrator mengubah URL sematan Google Maps.                                                                   | Wajib     |
| `REQ-F-SET-010` | Perubahan konfigurasi yang disimpan HARUS dapat ditampilkan pada situs publik tanpa perubahan kode oleh pengembang.                         | Wajib     |

### Penggunaan konfigurasi

| ID              | Kebutuhan                                                                                                         | Prioritas |
| --------------- | ----------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-SET-011` | Modul LED HARUS menggunakan nomor WhatsApp dan template pesan dari konfigurasi pusat SET.                         | Wajib     |
| `REQ-F-SET-012` | Komponen tombol Tanya HARUS menggunakan nomor WhatsApp dan template pertanyaan umum dari konfigurasi pusat SET.   | Wajib     |
| `REQ-F-SET-013` | PUB HARUS menggunakan konfigurasi SET untuk menampilkan trust signal dan informasi kontak.                        | Wajib     |
| `REQ-F-SET-014` | Halaman Kontak HARUS menggunakan konfigurasi SET untuk menampilkan alamat, email, tautan sosial, dan Google Maps. | Wajib     |
| `REQ-F-SET-015` | Template pesan lead HARUS mendukung placeholder `{nama}` dan `{target}`.                                          | Wajib     |
| `REQ-F-SET-016` | Sistem HARUS menghilangkan elemen publik yang tidak memiliki konfigurasi valid atau belum diisi.                  | Wajib     |

## Kebutuhan validasi dan akses

| ID              | Kebutuhan                                                                            | Prioritas |
| --------------- | ------------------------------------------------------------------------------------ | --------- |
| `REQ-F-SET-017` | Sistem HARUS memvalidasi format nomor WhatsApp sebelum konfigurasi disimpan.         | Wajib     |
| `REQ-F-SET-018` | Sistem HARUS memvalidasi placeholder template pesan sesuai kebutuhan penggunaannya.  | Wajib     |
| `REQ-F-SET-019` | Sistem HARUS memvalidasi format URL tautan media sosial dan URL sematan Google Maps. | Wajib     |
| `REQ-F-SET-020` | Pengelolaan konfigurasi HARUS dibatasi untuk administrator yang memiliki hak akses.  | Wajib     |
| `REQ-F-SET-021` | Sistem HARUS memvalidasi masukan konfigurasi di sisi server sebelum menyimpannya.    | Wajib     |
| `REQ-F-SET-022` | Formulir Kontak HARUS mengirim topik, nama, alamat email pengunjung, dan pesan ke email kontak resmi YAKBA melalui layanan email sisi server. | Wajib |

## Kebutuhan non-fungsional

| ID                | Kebutuhan                                                                                                        | Prioritas |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-NFR-SET-001` | Konfigurasi publik HARUS dapat dibaca oleh halaman publik tanpa mengharuskan pengunjung melakukan autentikasi.   | Wajib     |
| `REQ-NFR-SET-002` | Perubahan konfigurasi HARUS memicu mekanisme pembaruan cache atau revalidasi halaman publik yang terdampak.      | Wajib     |
| `REQ-NFR-SET-003` | Kegagalan mengambil konfigurasi HARUS ditangani agar tidak menyebabkan seluruh halaman publik gagal ditampilkan. | Wajib     |
| `REQ-NFR-SET-004` | Sistem TIDAK BOLEH mengekspos konfigurasi internal yang tidak diperlukan oleh pengunjung.                        | Wajib     |
| `REQ-NFR-SET-005` | Kredensial pengiriman email HARUS disimpan sebagai secret sisi server dan TIDAK BOLEH dikirim ke browser atau dicatat bersama isi pesan. | Wajib |

## Kebutuhan integrasi antarmodul

| Modul | Kebutuhan integrasi                                                                     |
| ----- | --------------------------------------------------------------------------------------- |
| CMS   | Menyediakan antarmuka pengelolaan konfigurasi situs.                                    |
| AUTH  | Melindungi operasi pengelolaan konfigurasi melalui pemeriksaan hak akses administrator. |
| LED   | Mengambil nomor WhatsApp dan template pesan lead.                                       |
| PUB   | Mengambil trust signal dan informasi kontak.                                            |
| ANL   | Menerima peristiwa klik dari komponen interaksi; SET bukan pemilik metrik.              |

## Kriteria penerimaan

| ID           | Kriteria penerimaan                                                                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `AC-SET-001` | Administrator dapat membuka pengaturan situs melalui CMS.                                                        |
| `AC-SET-002` | Administrator dapat mengubah nomor WhatsApp dan perubahan tersebut digunakan oleh seluruh CTA yang terintegrasi. |
| `AC-SET-003` | Administrator dapat mengubah template pesan lead.                                                                |
| `AC-SET-004` | Template pesan lead dapat mengganti `{nama}` dan `{target}` dengan konteks lead yang sesuai.                     |
| `AC-SET-005` | Administrator dapat mengubah template pesan pertanyaan umum dan tombol Tanya menggunakannya.                     |
| `AC-SET-006` | Administrator dapat mengubah trust signal dan nilai terbaru ditampilkan pada halaman publik.                     |
| `AC-SET-007` | Administrator dapat mengubah alamat dan email, dan halaman Kontak menampilkan nilai terbaru.                     |
| `AC-SET-008` | Administrator dapat mengelola tautan media sosial dan tautan yang tidak diisi tidak ditampilkan.                 |
| `AC-SET-009` | Administrator dapat mengubah URL Google Maps dan halaman Kontak menggunakan URL yang valid.                      |
| `AC-SET-010` | Perubahan konfigurasi yang dipublikasikan terlihat tanpa perubahan kode atau deployment aplikasi.                |
| `AC-SET-011` | Nomor WhatsApp dengan format tidak valid ditolak ketika disimpan.                                                |
| `AC-SET-012` | Template pesan dengan placeholder yang tidak didukung ditolak ketika disimpan.                                   |
| `AC-SET-013` | URL media sosial dan Google Maps yang tidak valid ditolak ketika disimpan.                                       |
| `AC-SET-014` | Administrator tanpa hak akses yang sesuai tidak dapat mengubah konfigurasi.                                      |
| `AC-SET-015` | Kegagalan mengambil konfigurasi tidak menyebabkan seluruh halaman publik mengalami error.                        |
| `AC-SET-016` | Pengunjung dapat menggunakan tombol Tanya tanpa mengisi form lead, dan klik tersebut tidak membuat catatan lead. |
| `AC-SET-017` | Pengiriman formulir Kontak yang valid mengirim email berisi topik, nama, email pengunjung, dan pesan ke email kontak resmi YAKBA. |
| `AC-SET-018` | Kredensial SMTP tidak dikirim ke browser; jika pengiriman gagal, formulir menampilkan pesan kegagalan agar pengunjung dapat mencoba lagi. |

## Batasan modul

- SET hanya mengelola konfigurasi situs, bukan data bisnis milik modul lain.
- SET tidak mengirim pesan melalui WhatsApp API.
- SET tidak menyimpan data lead atau metrik klik.
- SET tidak mengelola konten Kebijakan Privasi.
- SET tidak mengelola konten halaman Tentang Kami yang ditetapkan sebagai konten statis.
- Seluruh modul dan komponen yang membutuhkan konfigurasi global harus mengambilnya dari SET, bukan menyimpan salinan konfigurasi masing-masing.
