# PRV — Design

> Rancangan teknis pengelolaan kebijakan privasi dan persetujuan penggunaan data pribadi. Aturan wajib lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

Modul PRV bertanggung jawab atas:

- Mengelola konten Kebijakan Privasi.
- Mengelola teks persetujuan penggunaan data pada form lead.
- Mengelola versi teks persetujuan.
- Menyediakan teks persetujuan aktif kepada LED.
- Menyediakan informasi pihak pengelola data pribadi.
- Menyediakan informasi tujuan penggunaan dan masa retensi data.
- Menyediakan informasi kontak resmi untuk permintaan penghapusan data.

PRV TIDAK bertanggung jawab atas:

- Menyimpan data pribadi lead.
- Menyimpan bukti persetujuan setiap lead.
- Memproses form lead.
- Melaksanakan penghapusan data lead.
- Mengelola autentikasi administrator.
- Mengelola pengiriman komunikasi atau pemasaran kepada pengunjung.

## Kolaborator

| Modul / Komponen | Tanggung jawab integrasi                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------- |
| LED              | Mengambil teks dan versi persetujuan serta menyimpan bukti persetujuan pada lead.        |
| CMS              | Menyediakan antarmuka admin untuk mengelola kebijakan privasi dan teks persetujuan.      |
| AUTH             | Menjadi batas domain autentikasi dan otorisasi administrator.                            |
| Payload CMS      | Menyediakan pengelolaan dan penyimpanan konten kebijakan privasi serta teks persetujuan. |
| PostgreSQL       | Menyimpan data konten yang dikelola Payload.                                             |
| PUB              | Menampilkan halaman Kebijakan Privasi kepada pengunjung.                                 |

CMS menyediakan antarmuka pengelolaan, sedangkan PRV memiliki aturan dan tanggung jawab domain terkait privasi serta persetujuan.

## Data dan kepemilikan

### Kebijakan Privasi

Kebijakan Privasi merupakan konten yang ditampilkan kepada publik dan sekurang-kurangnya menjelaskan:

- Jenis data yang dikumpulkan.
- Tujuan pengumpulan dan penggunaan data, termasuk komunikasi dan pemasaran oleh YAKBA.
- Masa retensi data selama 12 bulan.
- Cara mengajukan permintaan penghapusan data.
- Kontak resmi untuk permintaan penghapusan data.
- Pihak yang bertanggung jawab atas pengelolaan data pribadi.

Konten Kebijakan Privasi dikelola melalui Payload CMS dan ditampilkan pada halaman publik.

### Teks Persetujuan

Teks persetujuan digunakan pada form lead dan sekurang-kurangnya menjelaskan:

- Penggunaan data untuk komunikasi oleh YAKBA.
- Penggunaan data untuk pemasaran oleh YAKBA.
- Penggunaan data oleh unit terkait, termasuk Qur'an Fun Academy.
- Jika form mendaftarkan anak, pengumpulan nama anak dan asal sekolah/daerah, tujuan penggunaannya, retensi, dan persetujuan orang tua/wali.
- Tautan menuju halaman Kebijakan Privasi.
- Pihak pengelola data pribadi yang relevan.

Teks persetujuan harus memiliki identitas versi yang dapat disimpan oleh LED sebagai bukti persetujuan.

### Versi Persetujuan

Setiap perubahan teks persetujuan yang memengaruhi isi atau cakupan persetujuan harus menghasilkan versi baru.

Informasi versi sekurang-kurangnya mencakup:

| Atribut      | Keterangan                                                |
| ------------ | --------------------------------------------------------- |
| `version`    | Identitas versi teks persetujuan.                         |
| `content`    | Isi teks persetujuan.                                     |
| `status`     | Status penggunaan versi, misalnya aktif atau tidak aktif. |
| `created_at` | Waktu versi dibuat.                                       |
| `updated_at` | Waktu versi terakhir diperbarui.                          |

Hanya satu versi yang boleh aktif untuk penggunaan form lead pada satu waktu.

Versi lama harus tetap dapat ditelusuri agar bukti persetujuan historis dapat dipahami berdasarkan teks yang berlaku ketika persetujuan diberikan.

### Pihak Pengelola Data

Kebijakan Privasi dan teks persetujuan harus menyebut YAKBA sebagai pihak pengelola data pribadi.

Apabila Qur'an Fun Academy (QFA) merupakan badan hukum yang terpisah, identitas dan perannya harus disebutkan sesuai hubungan pengelolaan data yang berlaku.

Penetapan status hukum dan peran masing-masing pihak perlu dikonfirmasi oleh pemilik sebelum konten dipublikasikan.

## Integritas dan akses

- Perubahan Kebijakan Privasi hanya dapat dilakukan oleh administrator yang memiliki otorisasi.
- Perubahan teks persetujuan harus menghasilkan versi yang dapat ditelusuri.
- Sistem harus memastikan hanya satu versi persetujuan yang aktif.
- LED harus menerima identitas versi persetujuan yang jelas.
- Versi persetujuan yang sudah pernah digunakan tidak boleh ditimpa sehingga bukti persetujuan historis kehilangan maknanya.
- Pengunjung dapat membaca Kebijakan Privasi tanpa harus masuk.
- Pengunjung tidak dapat mengubah konten Kebijakan Privasi maupun teks persetujuan.
- Akses pengelolaan konten harus dilindungi melalui Payload Auth dan mekanisme otorisasi CMS.

## Alur proses penting

### Pengelolaan Kebijakan Privasi

1. Admin masuk ke CMS.
2. CMS memeriksa sesi dan hak akses administrator.
3. Admin membuka pengelolaan Kebijakan Privasi.
4. Admin membuat atau memperbarui konten.
5. Sistem memvalidasi konten sebelum disimpan.
6. Konten yang dipublikasikan tersedia pada halaman Kebijakan Privasi publik.

### Pengelolaan Teks Persetujuan

1. Admin membuka pengelolaan teks persetujuan.
2. Admin membuat atau memperbarui teks persetujuan.
3. Sistem menghasilkan identitas versi baru ketika isi atau cakupan persetujuan berubah.
4. Admin menetapkan versi yang akan digunakan.
5. Sistem memastikan hanya satu versi aktif.
6. LED mengambil teks dan identitas versi aktif untuk ditampilkan pada form lead.

### Pemberian Persetujuan oleh Pengunjung

1. Pengunjung membuka form lead.
2. LED mengambil teks persetujuan aktif dari PRV.
3. Form menampilkan teks persetujuan dan tautan Kebijakan Privasi.
4. Pengunjung membaca dan memberikan persetujuan secara eksplisit.
5. LED menyimpan identitas versi dan waktu persetujuan bersama data lead.
6. Bukti persetujuan menjadi bagian dari catatan lead.

Persetujuan tidak boleh diberikan secara otomatis atau melalui kotak centang yang sudah aktif.

### Permintaan Penghapusan Data

1. Pengunjung menemukan informasi kontak resmi pada Kebijakan Privasi.
2. Pengunjung mengajukan permintaan penghapusan data melalui kontak tersebut.
3. Pemilik melakukan verifikasi dan menindaklanjuti permintaan.
4. Penghapusan data lead dilaksanakan melalui mekanisme yang dimiliki LED.
5. PRV memastikan informasi prosedur permintaan penghapusan tetap tersedia dan sesuai kondisi operasional.

## Batas kepemilikan data

| Data                       | Pemilik | Implementasi penyimpanan   |
| -------------------------- | ------- | -------------------------- |
| Konten Kebijakan Privasi   | PRV     | Payload CMS                |
| Teks persetujuan           | PRV     | Payload CMS                |
| Versi teks persetujuan     | PRV     | Payload CMS                |
| Bukti persetujuan per lead | LED     | PostgreSQL melalui Drizzle |
| Data pribadi lead          | LED     | PostgreSQL melalui Drizzle |
| Proses penghapusan lead    | LED     | Layanan dan prosedur LED   |

## Batasan desain dan risiko

- Perubahan teks persetujuan dapat memengaruhi makna bukti persetujuan historis jika versi lama tidak dipertahankan.
- Perubahan Kebijakan Privasi perlu ditinjau agar isi halaman publik tetap sesuai dengan praktik pengumpulan dan penggunaan data.
- Identitas pihak pengelola data, khususnya hubungan YAKBA dan QFA, perlu dikonfirmasi oleh pemilik.
- PRV tidak boleh menjadi tempat penyimpanan salinan data pribadi lead.
- Ketidaksesuaian antara versi persetujuan yang ditampilkan dan versi yang disimpan LED dapat merusak keterlacakan bukti persetujuan.

## Antarmuka dan integrasi

PRV menyediakan antarmuka internal bagi LED untuk:

- Mengambil teks persetujuan aktif.
- Mengambil identitas versi persetujuan aktif.
- Mengambil informasi atau tautan Kebijakan Privasi.

PUB menyediakan halaman publik Kebijakan Privasi berdasarkan konten yang dipublikasikan.

CMS menyediakan pengelolaan konten dan versi persetujuan melalui Payload CMS.
