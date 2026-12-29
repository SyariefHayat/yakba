# LED — Design

> Rancangan teknis modul Lead Management (LED). Modul ini bertanggung jawab atas penerimaan, validasi, penyimpanan, dan pengelolaan data lead serta proses pengalihan pengunjung ke WhatsApp. Aturan lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

LED bertanggung jawab untuk:

- Menyediakan proses penerimaan lead dari form publik.
- Memvalidasi data yang dikirim pengunjung.
- Menyimpan data lead beserta konteks program atau produk.
- Menyimpan referensi bukti persetujuan yang diberikan pengunjung.
- Mencegah duplikasi pengiriman lead.
- Menerapkan perlindungan anti-spam.
- Mengarahkan pengunjung ke WhatsApp setelah pengiriman form.
- Menyediakan pengelolaan data lead untuk admin.
- Menangani penghapusan lead berdasarkan permintaan dan masa retensi.

LED tidak bertanggung jawab untuk:

- Mengelola data Program dan Product.
- Mengelola teks serta versi persetujuan.
- Mengelola metrik agregat dan laporan analitik.
- Mengelola konfigurasi nomor WhatsApp dan template pesan.
- Menyediakan autentikasi administrator.
- Mengelola percakapan WhatsApp setelah pengunjung dialihkan.

## Kolaborator

| Modul/Komponen      | Tanggung jawab                                                        |
| ------------------- | --------------------------------------------------------------------- |
| PRG                 | Menyediakan identitas program dan unit pengelola program.             |
| CAT                 | Menyediakan identitas produk.                                         |
| PRV                 | Mengelola teks persetujuan, versi persetujuan, dan kebijakan privasi. |
| SET                 | Menyediakan nomor WhatsApp tujuan dan template pesan.                 |
| ANL                 | Menerima data atau peristiwa agregat untuk pengukuran.                |
| AUTH                | Menentukan batas domain autentikasi dan otorisasi administrator.      |
| CMS                 | Menyediakan antarmuka administratif untuk melihat dan mengelola lead. |
| Drizzle ORM         | Mengelola akses data dan migrasi tabel operasional lead.              |
| Supabase PostgreSQL | Menyimpan data lead dan data pendukung operasional.                   |
| Next.js             | Menyediakan halaman, form, dan endpoint server untuk proses lead.     |
| WhatsApp            | Tujuan pengalihan percakapan pengunjung.                              |

## Data dan kepemilikan

### Entitas Lead

Lead merupakan catatan ketertarikan pengunjung terhadap program atau produk YAKBA.

Atribut yang dibutuhkan:

| Atribut           | Keterangan                                                     |
| ----------------- | -------------------------------------------------------------- |
| `id`              | Identitas unik lead.                                           |
| `client_uuid`     | Identitas pengiriman dari sisi klien untuk mencegah duplikasi. |
| `name`            | Nama pengunjung.                                               |
| `child_name`      | Nama anak yang didaftarkan melalui form program.               |
| `child_origin`    | Asal sekolah atau daerah anak.                                 |
| `whatsapp`        | Nomor WhatsApp pengunjung, opsional.                           |
| `email`           | Alamat email pengunjung, opsional.                             |
| `target_type`     | Jenis target: program atau produk.                             |
| `target_id`       | Identitas target yang dipilih.                                 |
| `target_name`     | Snapshot nama program atau produk ketika lead dibuat.          |
| `source_page`     | Halaman asal pengiriman form.                                  |
| `managing_unit`   | Unit pengelola lead: YAKBA atau QFA.                           |
| `consent_version` | Versi teks persetujuan yang disetujui.                         |
| `consented_at`    | Waktu pengunjung memberikan persetujuan.                       |
| `created_at`      | Waktu lead dibuat.                                             |

Atribut teknis dan tipe data final mengikuti rancangan basis data.

### Data pendukung

LED juga menggunakan log kegagalan penyimpanan lead untuk menelusuri kegagalan tanpa mengekspos data pribadi secara tidak perlu. Rate limiting dilakukan di Vercel WAF sesuai [ADR-0014](../../adr/0014-vercel-waf-rate-limitting.md); counter rate limit tidak disimpan pada database aplikasi.

### Kepemilikan dan persistensi

- LED memiliki data dan aturan bisnis Lead.
- Data operasional lead disimpan pada PostgreSQL.
- Drizzle mengelola skema, query, dan migrasi tabel lead.
- Payload CMS tidak mengambil alih kepemilikan skema tabel operasional lead.
- CMS menyediakan antarmuka pengelolaan lead melalui integrasi dengan LED.
- PRV memiliki data teks persetujuan; LED hanya menyimpan referensi versi dan waktu persetujuan pada setiap lead.
- Data program dan produk tetap dimiliki PRG dan CAT.

## Aturan bisnis dan integritas

### Validasi lead

- Nama pengunjung wajib diisi.
- Nomor WhatsApp dan email bersifat opsional, tetapi minimal salah satunya harus diisi.
- Format nomor WhatsApp Indonesia dan email harus divalidasi apabila diisi.
- Persetujuan data wajib diberikan sebelum lead disimpan.
- Pendaftaran program meminta nama anak dan asal sekolah/daerah serta pernyataan bahwa pengisi adalah orang tua/wali.
- Data anak disimpan bersama lead, digunakan untuk tindak lanjut pendaftaran, dan hanya dikembalikan ke endpoint admin terotorisasi.
- Lead tetap merupakan minat pendaftaran; jumlah peserta terkonfirmasi tidak dihitung dari jumlah lead.
- Kotak persetujuan tidak boleh tercentang secara bawaan.
- Validasi harus dilakukan di sisi server.

### Konteks target

- Setiap lead harus memiliki konteks program atau produk yang dipilih pengunjung.
- Sistem menyimpan jenis, identitas, dan snapshot nama target.
- Snapshot nama dipertahankan meskipun data program atau produk berubah atau dinonaktifkan.
- Sistem menentukan unit pengelola berdasarkan target yang dipilih.
- Lead dari program mengikuti `managing_unit` program pada PRG.
- Lead dari produk menggunakan unit YAKBA.
- Pengunjung tidak boleh menentukan sendiri nilai unit pengelola.

### Bukti persetujuan

- Setiap lead harus menyimpan versi teks persetujuan dan waktu persetujuan.
- Versi teks persetujuan harus merujuk pada data yang dikelola PRV.
- Lead tidak boleh disimpan tanpa bukti persetujuan yang valid.

### Pencegahan duplikasi

- Sistem menggunakan `client_uuid` sebagai identitas unik pengiriman.
- `client_uuid` dibuat ketika form lead dibuka.
- Database harus menjamin keunikan nilai tersebut.
- Pengiriman ulang dengan identitas yang sama tidak boleh membuat lead baru.

### Perlindungan anti-spam

- Form menggunakan honeypot untuk mendeteksi pengiriman otomatis.
- Vercel WAF menerapkan rate limit pada endpoint penerimaan lead sebelum request mencapai aplikasi.
- Konfigurasi awal: 10 request per IP per 10 menit, fixed window, HTTP 429 ketika batas tercapai. Aturan hanya mencocokkan POST ke endpoint lead.
- Rate limit tidak menggunakan counter dalam memori proses atau tabel PostgreSQL.
- Sistem tidak boleh mewajibkan CAPTCHA.

### Retensi dan penghapusan

- Data lead disimpan maksimal 12 bulan.
- Lead dapat dihapus permanen untuk menindaklanjuti permintaan penghapusan data.
- Penghapusan berdasarkan permintaan ditangani oleh pemilik sesuai prosedur privasi.
- Penghapusan berdasarkan retensi dapat dijalankan secara otomatis atau melalui prosedur operasional.
- Proses retensi merupakan tanggung jawab LED, bukan modul JOB tersendiri.

## Integrasi dengan modul lain

### PRG dan CAT

- LED menerima identitas target dari pilihan pengunjung.
- Sistem memeriksa keberadaan dan status target melalui modul pemiliknya.
- Target yang tidak tersedia atau tidak aktif tidak boleh menghasilkan lead baru.
- LED menyimpan snapshot nama target untuk menjaga konteks historis.

### PRV

- Form mengambil teks persetujuan yang berlaku dari PRV.
- Pengunjung harus memberikan persetujuan secara eksplisit.
- LED menyimpan versi teks dan waktu persetujuan.
- Penghapusan data mengikuti kebijakan privasi dan prosedur PRV.

### SET

- LED mengambil nomor WhatsApp tujuan dari konfigurasi pusat.
- LED mengambil template pesan yang sesuai dengan proses daftar atau pesan.
- Nomor WhatsApp dan template tidak boleh ditanam secara terpisah pada setiap halaman.

### ANL

- LED menyediakan informasi kejadian lead yang berhasil disimpan untuk kebutuhan pengukuran.
- ANL bertanggung jawab mengolah dan menyimpan metrik agregat.
- Data pribadi lead tidak boleh disalin ke penyimpanan metrik anonim.

### CMS dan AUTH

- Admin dapat melihat daftar lead melalui antarmuka administratif.
- CMS meneruskan operasi pengelolaan lead ke LED.
- Akses daftar, detail, ekspor, dan penghapusan lead harus diperiksa di sisi server.
- Data lead tidak boleh dapat diakses oleh pengunjung publik.

## Alur utama

### 1. Pengiriman lead dan pengalihan ke WhatsApp

1. Pengunjung menekan CTA daftar pada program atau CTA pesan pada produk.
2. Sistem menampilkan form lead beserta konteks target.
3. Sistem menampilkan teks persetujuan dari PRV.
4. Pengunjung mengisi nama dan minimal salah satu kontak, kemudian memberikan persetujuan.
5. Sistem memvalidasi masukan di sisi server.
6. Sistem memeriksa honeypot, rate limit, dan identitas pengiriman.
7. Sistem mencoba menyimpan lead beserta snapshot target dan bukti persetujuan.
8. Sistem mengarahkan pengunjung ke WhatsApp dengan pesan terisi otomatis.
9. ANL menerima informasi kejadian lead yang berhasil untuk pengukuran.

### 2. Kegagalan penyimpanan

1. Pengunjung mengirim form yang valid.
2. Sistem mencoba menyimpan lead.
3. Penyimpanan gagal atau melewati batas waktu yang ditetapkan.
4. Sistem mencatat kegagalan pada log.
5. Pengunjung tetap diarahkan ke WhatsApp.
6. Kegagalan penyimpanan tidak boleh menghambat jalur komunikasi pengunjung.

### 3. Pengelolaan lead oleh admin

1. Admin masuk melalui mekanisme autentikasi yang berlaku.
2. Admin membuka halaman pengelolaan lead.
3. CMS meminta data lead kepada LED.
4. LED memeriksa hak akses dan menyediakan data.
5. Admin dapat melihat daftar lead berdasarkan urutan terbaru.
6. Admin dapat melakukan pencarian dan penyaringan.
7. Admin dapat mengekspor hasil penyaringan ke CSV.

### 4. Penghapusan lead

1. Pemilik menerima permintaan penghapusan data.
2. Admin menindaklanjuti permintaan melalui mekanisme pengelolaan lead.
3. LED memeriksa otorisasi operasi.
4. Data lead dihapus secara permanen.
5. Penghapusan tidak boleh meninggalkan data pribadi lead pada penyimpanan operasional yang masih digunakan.

### 5. Retensi lead

1. Prosedur retensi dijalankan secara terjadwal atau manual.
2. LED mengidentifikasi lead yang telah melewati masa retensi 12 bulan.
3. Sistem menghapus lead yang memenuhi kriteria.
4. Hasil eksekusi dicatat untuk kebutuhan operasional.

## Antarmuka dan endpoint

Antarmuka teknis awal yang direncanakan:

| Antarmuka                   | Fungsi                                                                             |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `POST /api/v1/leads`        | Menerima dan memproses pengiriman lead.                                            |
| `GET /api/v1/admin/leads` | Menyediakan daftar lead berhalaman, termasuk identitas anak dan asal, dengan pencarian nama dan filter target/tanggal. |
| `GET /api/v1/admin/leads/export` | Mengekspor hasil yang sama dengan filter aktif ke CSV. |
| `DELETE /api/v1/admin/leads/{id}` | Menghapus lead secara permanen setelah memeriksa sesi admin. |

Endpoint administratif menggunakan Payload Auth dari cookie sesi dan memeriksa autentikasi di server. Respons daftar dan ekspor tidak disimpan dalam cache. Nama anak dan asal sekolah/daerah hanya tersedia melalui endpoint tersebut. UI admin menggunakan custom view Payload, sedangkan query tabel `leads` dan migration tetap dimiliki Drizzle.

Rincian endpoint administratif, kontrak request/response, dan implementasi akses ditentukan pada tahap desain API.

## Batasan dan risiko

- Kegagalan database tidak boleh menghentikan pengalihan pengunjung ke WhatsApp.
- Pencegahan duplikasi harus tetap berlaku pada pengiriman ulang dan ketukan ganda.
- Rate limit harus menggunakan penyimpanan bersama, bukan memori proses lokal.
- Data lead mengandung informasi pribadi sehingga seluruh akses harus dilakukan dari sisi server.
- Snapshot target harus dipertahankan agar riwayat lead tetap bermakna.
- Proses retensi harus dijalankan secara konsisten dan dapat diperiksa.
- Pengiriman ke WhatsApp bukan bukti bahwa percakapan atau transaksi telah selesai.
- Penyimpanan lead yang gagal berarti data tersebut tidak tercatat sebagai lead, meskipun pengunjung tetap dapat melanjutkan komunikasi ke WhatsApp.

## Di luar cakupan

- Pengelolaan data program dan produk.
- Pengelolaan teks persetujuan dan kebijakan privasi.
- Pengelolaan metrik agregat dan dashboard analitik.
- Pengelolaan konfigurasi nomor WhatsApp.
- Pengiriman pesan WhatsApp otomatis melalui API.
- Pengelolaan percakapan atau tindak lanjut pelanggan.
- Keranjang, checkout, pembayaran, dan pendaftaran penuh.
