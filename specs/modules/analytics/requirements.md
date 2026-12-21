# ANL — Requirements

> Spesifikasi kebutuhan modul Analytics (ANL), yang mencakup pencatatan metrik aktivitas website dan penyediaan ringkasan analitik bagi administrator. Aturan wajib lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

Modul ANL mencakup:

- Penghitungan lead yang berhasil dibuat.
- Pencatatan klik tombol tanya.
- Pencatatan klik CTA daftar atau pesan.
- Pencatatan sumber kunjungan melalui parameter UTM jika tersedia.
- Penyimpanan metrik dalam bentuk agregat tanpa identitas pribadi pengunjung.
- Penyediaan ringkasan metrik bulanan.
- Perhitungan rasio lead terhadap klik CTA.
- Perbandingan jumlah lead dengan target bulanan.

### Aktor

| Aktor      | Tanggung jawab                                    |
| ---------- | ------------------------------------------------- |
| Pengunjung | Menghasilkan aktivitas klik CTA dan tombol tanya. |
| Admin      | Melihat ringkasan metrik melalui dashboard.       |
| LED        | Mengirim informasi keberhasilan pembuatan lead.   |
| PUB        | Mengirim peristiwa klik CTA dan tombol tanya.     |
| CMS        | Menyediakan antarmuka dashboard administratif.    |

## Kebutuhan fungsional

| ID              | Pernyataan kebutuhan                                                                                              | Prioritas |
| --------------- | ----------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-ANL-001` | Sistem HARUS menghitung jumlah lead per bulan sebagai metrik utama keberhasilan.                                  | Wajib     |
| `REQ-F-ANL-002` | Sistem HARUS mencatat jumlah klik tombol tanya per bulan sebagai metrik pendukung yang terpisah dari lead.        | Wajib     |
| `REQ-F-ANL-003` | Sistem SEBAIKNYA mencatat jumlah klik CTA daftar atau pesan agar rasio pengunjung terhadap lead dapat dievaluasi. | Sebaiknya |
| `REQ-F-ANL-004` | Sistem SEBAIKNYA mencatat sumber kunjungan, misalnya parameter UTM dari TikTok.                                   | Sebaiknya |
| `REQ-F-ANL-005` | Pencatatan metrik TIDAK BOLEH menyimpan identitas pribadi pengunjung anonim.                                      | Wajib     |
| `REQ-F-ANL-006` | Sistem SEBAIKNYA menampilkan ringkasan lead per bulan, klik tanya per bulan, dan rasionya pada area admin.        | Sebaiknya |
| `REQ-F-ANL-007` | Sistem SEBAIKNYA menampilkan jumlah lead bulanan per unit pengelola.                                              | Sebaiknya |

## Kebutuhan pengolahan metrik

- Sistem harus membedakan metrik `lead_created`, `inquiry_click`, dan `cta_click`.
- Jumlah lead hanya dihitung ketika pembuatan lead berhasil.
- Klik tombol tanya tidak boleh dihitung sebagai lead.
- Pencatatan klik CTA dan tombol tanya tidak boleh menghambat navigasi pengunjung.
- Metrik disimpan sebagai counter agregat harian berdasarkan zona waktu WIB.
- Ringkasan bulanan dihitung dari akumulasi counter harian.
- Pembuatan lead dan peningkatan counter `lead_created` harus dilakukan dalam transaksi yang sama.
- Pengiriman ulang lead yang sama tidak boleh menaikkan counter lebih dari satu kali.
- Penghapusan data lead tidak boleh menghapus riwayat agregat metrik yang sudah tercatat.

## Kebutuhan integrasi

### LED

- LED mengirim peristiwa `lead_created` ketika lead berhasil disimpan.
- Peningkatan counter lead harus menjadi bagian dari transaksi penyimpanan lead.
- Peristiwa duplikat akibat pengiriman ulang tidak boleh dihitung kembali.

### PUB

- PUB mengirim peristiwa `inquiry_click` ketika pengunjung menekan tombol tanya.
- PUB mengirim peristiwa `cta_click` ketika pengunjung menekan CTA daftar atau pesan.
- Kegagalan pencatatan peristiwa tidak boleh menghalangi fungsi navigasi atau konversi.

### CMS dan AUTH

- CMS menyediakan tampilan ringkasan metrik pada area admin.
- Pengambilan ringkasan metrik harus melalui layanan ANL.
- Akses ringkasan hanya diberikan kepada admin yang memiliki sesi dan otorisasi valid.

## Kebutuhan non-fungsional

### Privasi dan keamanan

- Pencatatan metrik anonim tidak boleh menyimpan nama, email, nomor WhatsApp, atau identitas pribadi pengunjung.
- Alamat IP mentah tidak boleh disimpan sebagai bagian dari data metrik.
- Endpoint pencatatan publik harus menerapkan validasi dan pembatasan laju.
- Endpoint ringkasan metrik administratif harus dilindungi autentikasi dan otorisasi di sisi server.

### Integritas data

- Counter harus diperbarui secara atomik untuk menghindari kehilangan hitungan akibat permintaan bersamaan.
- Dimensi counter harus memiliki constraint unik yang sesuai dengan kombinasi metrik, tanggal, sumber, dan unit pengelola.
- Jumlah lead historis harus tetap tersedia setelah data lead dihapus berdasarkan kebijakan retensi.

### Kinerja dan keandalan

- Pencatatan metrik tidak boleh memperlambat pengalihan pengunjung ke WhatsApp.
- Kegagalan pencatatan klik tidak boleh mengganggu fungsi utama website.
- Pengambilan ringkasan bulanan harus menggunakan agregasi counter, bukan memindai seluruh riwayat lead.

### Pemeliharaan

- Tabel counter dimiliki ANL dan dikelola menggunakan Drizzle ORM.
- Perubahan skema dilakukan melalui migrasi berversi.
- Implementasi tidak boleh bergantung pada penyimpanan memori lokal proses serverless untuk menjaga konsistensi counter.

## Kriteria penerimaan

| ID           | Kriteria penerimaan                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `AC-ANL-001` | Sistem dapat menampilkan jumlah lead yang berhasil dibuat untuk setiap bulan.                                                               |
| `AC-ANL-002` | Sistem dapat mencatat dan menampilkan jumlah klik tombol tanya secara terpisah dari jumlah lead.                                            |
| `AC-ANL-003` | Jika pencatatan CTA diaktifkan, setiap klik CTA daftar atau pesan dapat menambah counter `cta_click`.                                       |
| `AC-ANL-004` | Jika parameter UTM tersedia, sistem dapat mengelompokkan metrik berdasarkan sumber kunjungan tanpa menyimpan identitas pribadi.             |
| `AC-ANL-005` | Data metrik anonim tidak mengandung identitas pribadi pengunjung.                                                                           |
| `AC-ANL-006` | Admin dapat melihat ringkasan jumlah lead, klik tanya, dan rasio lead terhadap klik CTA pada area admin apabila fitur ringkasan diaktifkan. |
| `AC-ANL-007` | Admin dapat melihat jumlah lead bulanan berdasarkan unit pengelola apabila pengelompokan unit diaktifkan.                                   |
| `AC-ANL-008` | Pembuatan lead dan peningkatan counter `lead_created` berhasil atau gagal sebagai satu transaksi.                                           |
| `AC-ANL-009` | Pengiriman ulang lead dengan identitas idempotensi yang sama tidak meningkatkan counter lead untuk kedua kalinya.                           |
| `AC-ANL-010` | Penghapusan lead tidak menghilangkan jumlah lead historis pada ringkasan metrik.                                                            |
| `AC-ANL-011` | Kegagalan pencatatan klik tidak menghalangi pengunjung membuka WhatsApp atau melanjutkan alur form lead.                                    |

## Batas modul

- ANL memiliki data agregat metrik dan aturan perhitungannya.
- LED memiliki data lead dan mengirim peristiwa keberhasilan pembuatan lead.
- PUB menangani interaksi pengunjung dan mengirim peristiwa klik.
- CMS hanya menyediakan tampilan administratif.
- AUTH menjadi batas domain autentikasi dan otorisasi.
- SET dapat menyediakan nilai target metrik yang dikonfigurasi.
- ANL tidak menyimpan data pribadi atau riwayat aktivitas individual pengunjung.
