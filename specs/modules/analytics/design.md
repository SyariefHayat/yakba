# ANL — Design

> Rancangan teknis pencatatan aktivitas dan penyediaan metrik analitik website YAKBA. Aturan wajib lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

Modul ANL bertanggung jawab atas:

- Mencatat jumlah lead yang berhasil dibuat.
- Mencatat jumlah klik tombol tanya.
- Mencatat jumlah klik CTA daftar atau pesan.
- Mengelompokkan metrik berdasarkan hari dan sumber kunjungan jika tersedia.
- Menyediakan ringkasan metrik bulanan untuk admin.
- Menyediakan perbandingan metrik dengan target yang ditetapkan.

Modul ANL TIDAK bertanggung jawab atas:

- Menyimpan identitas atau profil pengunjung anonim.
- Menyimpan data pribadi lead.
- Mengelola data program, produk, dan konfigurasi website.
- Mengelola proses pengiriman form lead.
- Menyediakan sistem pelacakan perilaku pengunjung secara individual.

## Kolaborator

| Modul / Komponen | Tanggung jawab integrasi                                    |
| ---------------- | ----------------------------------------------------------- |
| LED              | Mengirim peristiwa lead berhasil dibuat.                    |
| PUB              | Mengirim peristiwa klik CTA dan tombol tanya.               |
| SET              | Menyediakan konfigurasi target metrik jika diperlukan.      |
| CMS              | Menyediakan tampilan ringkasan metrik pada area admin.      |
| AUTH             | Menjadi batas domain autentikasi dan otorisasi akses admin. |
| PostgreSQL       | Menyimpan counter agregat harian.                           |
| Drizzle ORM      | Mengelola skema, query, dan migrasi tabel ANL.              |

CMS hanya menyediakan antarmuka administratif. Aturan perhitungan dan pengambilan metrik tetap dimiliki ANL.

## Data dan kepemilikan

### Entitas Metric Counter

ANL menggunakan tabel `metric_counters` untuk menyimpan jumlah aktivitas secara agregat.

| Atribut         | Tipe konseptual  | Keterangan                                                       |
| --------------- | ---------------- | ---------------------------------------------------------------- |
| `id`            | UUID             | Identitas record.                                                |
| `metric_key`    | String           | Jenis metrik: `lead_created`, `inquiry_click`, atau `cta_click`. |
| `metric_date`   | Date             | Tanggal pencatatan berdasarkan WIB.                              |
| `source`        | String, nullable | Sumber kunjungan, misalnya TikTok atau sumber UTM lainnya.       |
| `managing_unit` | String, nullable | Unit pengelola untuk metrik yang relevan.                        |
| `count`         | Integer          | Jumlah aktivitas agregat.                                        |
| `created_at`    | Timestamp        | Waktu record dibuat.                                             |
| `updated_at`    | Timestamp        | Waktu record terakhir diperbarui.                                |

Kombinasi dimensi yang digunakan harus memiliki constraint unik agar counter dapat diperbarui secara atomik melalui upsert.

Dimensi sumber dan unit pengelola bersifat opsional. Implementasi tidak boleh mengharuskan identitas pengunjung untuk melakukan pengelompokan.

### Jenis metrik

| Metric Key      | Pengertian                         | Sumber peristiwa |
| --------------- | ---------------------------------- | ---------------- |
| `lead_created`  | Jumlah lead berhasil dibuat.       | LED              |
| `inquiry_click` | Jumlah klik tombol tanya langsung. | PUB              |
| `cta_click`     | Jumlah klik CTA daftar atau pesan. | PUB              |

Ketiga metrik harus dihitung secara terpisah. Klik tombol tanya tidak boleh dianggap sebagai lead.

### Strategi agregasi

- Counter dinaikkan melalui operasi upsert atomik.
- Agregasi disimpan per hari menggunakan zona waktu WIB.
- Ringkasan bulanan dihitung dari penjumlahan counter harian.
- Counter tidak menyimpan baris aktivitas individual.
- `lead_created` dinaikkan dalam transaksi yang sama dengan pembuatan lead.
- Penghapusan lead karena permintaan atau retensi tidak mengurangi counter historis.

### Kepemilikan skema

- ANL memiliki tabel `metric_counters`.
- Skema, query, dan migrasi tabel dikelola menggunakan Drizzle.
- Data lead tetap dimiliki LED.
- Data program dan produk tetap dimiliki PRG dan CAT.
- Payload CMS tidak mengambil alih kepemilikan tabel metrik.

## Integritas dan keamanan

- Pencatatan metrik anonim tidak boleh menyimpan nama, email, nomor WhatsApp, alamat IP mentah, atau identitas pribadi lainnya.
- Peristiwa yang berasal dari browser harus divalidasi di server.
- Endpoint pencatatan publik harus memiliki pembatasan laju untuk mengurangi penyalahgunaan.
- Counter harus diperbarui secara atomik agar aktivitas bersamaan tidak menyebabkan kehilangan hitungan.
- Peristiwa `lead_created` hanya boleh dicatat ketika pembuatan lead berhasil.
- Pengiriman ulang lead dengan `client_uuid` yang sama tidak boleh menaikkan counter untuk kedua kalinya.
- Akses ringkasan metrik administratif harus memerlukan sesi admin dan otorisasi yang valid.

## Alur proses penting

### Pencatatan lead berhasil

1. Pengunjung mengirim form melalui LED.
2. LED melakukan validasi dan pemeriksaan anti-spam.
3. LED menyimpan lead.
4. Dalam transaksi yang sama, LED meminta ANL menaikkan counter `lead_created`.
5. Jika transaksi berhasil, data lead dan counter tersimpan bersama.
6. Jika transaksi gagal, keduanya tidak boleh menghasilkan kondisi tersimpan sebagian.

### Pencatatan klik tanya

1. Pengunjung menekan tombol tanya.
2. Browser membuka WhatsApp secara langsung.
3. Komponen klien mengirim peristiwa `inquiry_click` ke endpoint pencatatan.
4. Server memvalidasi peristiwa dan menaikkan counter agregat.
5. Kegagalan pencatatan tidak boleh menghalangi pengalihan ke WhatsApp.

### Pencatatan klik CTA

1. Pengunjung menekan CTA daftar atau pesan.
2. Komponen klien mengirim peristiwa `cta_click`.
3. Server memvalidasi peristiwa dan menaikkan counter agregat.
4. Pengunjung tetap dapat melanjutkan alur form lead meskipun pencatatan metrik gagal.

### Ringkasan metrik bulanan

1. Admin membuka halaman dashboard.
2. CMS memeriksa sesi dan hak akses admin.
3. CMS meminta ringkasan metrik kepada ANL.
4. ANL menjumlahkan counter harian sesuai bulan yang diminta.
5. ANL mengembalikan jumlah lead, klik tanya, klik CTA, dan rasio yang relevan.
6. CMS menampilkan hasil dalam dashboard.

## Ringkasan dan perhitungan metrik

Ringkasan bulanan sekurang-kurangnya mencakup:

- Jumlah lead berhasil dibuat.
- Jumlah klik tombol tanya.
- Jumlah klik CTA daftar atau pesan.
- Rasio lead terhadap klik CTA.
- Perbandingan jumlah lead dengan target bulanan.

Rasio lead terhadap klik CTA dihitung menggunakan:

`jumlah lead / jumlah klik CTA × 100%`

Jika jumlah klik CTA adalah nol, rasio ditampilkan sebagai tidak tersedia, bukan membagi dengan nol.

Target awal 300 lead per bulan berasal dari dokumen discovery. Nilai ini belum dianggap sebagai target operasional permanen dan perlu dapat disesuaikan setelah pemilik mengevaluasi baseline pengukuran.

## Batasan desain dan risiko

- Metrik berbasis klik bukan ukuran unik pengunjung. Satu orang dapat menghasilkan lebih dari satu klik.
- Klik CTA tidak selalu berakhir menjadi lead.
- Klik tombol tanya tidak selalu menghasilkan percakapan WhatsApp.
- Parameter UTM dapat hilang ketika pengunjung berpindah halaman atau membuka tautan tanpa parameter.
- Pencatatan berbasis browser dapat gagal karena jaringan, pemblokiran skrip, atau perpindahan halaman.
- Pengiriman peristiwa publik dapat dimanipulasi; validasi dan rate limit diperlukan.
- Sistem tidak menjanjikan akurasi analitik setara platform analitik khusus.

## Antarmuka dan endpoint

| Endpoint konseptual             | Metode | Akses                | Tanggung jawab                      |
| ------------------------------- | ------ | -------------------- | ----------------------------------- |
| `/api/v1/events`                | POST   | Publik, rate-limited | Mencatat klik tanya dan klik CTA.   |
| `/api/v1/admin/metrics/monthly` | GET    | Admin                | Mengambil ringkasan metrik bulanan. |

Peristiwa `lead_created` tidak dikirim melalui endpoint publik. Peristiwa tersebut dicatat melalui integrasi internal LED dan ANL dalam transaksi pembuatan lead.
