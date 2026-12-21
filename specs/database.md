# Database and Data Management

Dokumen ini menetapkan batas kepemilikan data dan aturan pengelolaan database YAKBA Learning Center. Detail kebutuhan bisnis tetap berada di dokumen modul; keputusan teknologi mengikuti ADR yang tercantum di bawah.

## Ringkasan

- Database utama adalah PostgreSQL terkelola Supabase ([ADR-0005](adr/0005-postgreeSQL.md), [ADR-0006](adr/0006-supabase-database-provider.md)).
- Payload CMS dan Drizzle memakai database yang sama tetapi memiliki tabel dan migration yang berbeda.
- Aplikasi mengakses database hanya dari sisi server. Browser tidak menerima kredensial PostgreSQL.
- Drizzle ORM dan Drizzle Kit mengelola tabel aplikasi di luar kepemilikan Payload ([ADR-0007](adr/0007-drizzle.md)).

## Kepemilikan data dan skema

| Data                                   | Modul/pemilik             | Pemilik skema dan migration |
| -------------------------------------- | ------------------------- | --------------------------- |
| Program                                | PRG                       | Payload CMS                 |
| Produk dan kategori                    | CAT                       | Payload CMS                 |
| Testimoni                              | TST                       | Payload CMS                 |
| Kebijakan privasi dan teks persetujuan | PRV                       | Payload CMS                 |
| Konfigurasi situs                      | SET                       | Payload CMS                 |
| Identitas administrator                | AUTH melalui Payload Auth | Payload CMS                 |
| Metadata media                         | CMS                       | Payload CMS                 |
| Lead dan snapshot konteks target       | LED                       | Drizzle                     |
| Counter metrik agregat                 | ANL                       | Drizzle                     |
| Log job retensi, jika diterapkan       | LED                       | Drizzle                     |

Payload tidak boleh mengubah tabel milik Drizzle, dan Drizzle tidak boleh mengubah tabel milik Payload. Jangan membuat tabel Drizzle untuk menduplikasi koleksi Payload seperti `programs`, `products`, `testimonials`, `site_settings`, atau identitas administrator.

### Migration

- Migration Payload dibuat dan dijalankan melalui alur migration Payload.
- Migration tabel aplikasi dibuat dan dijalankan melalui Drizzle Kit.
- Migration yang sudah diterapkan pada lingkungan bersama tidak diedit; buat migration baru untuk perubahan berikutnya.
- Sebelum rilis, uji migration pada lingkungan non-produksi dan pastikan perubahan hanya menyentuh tabel yang dimiliki tool tersebut.
- Urutan migration dan prosedur pemulihan saat migration gagal harus diverifikasi dalam pipeline deployment.
- File schema SQL terpusat belum tersedia. Jika ditambahkan, file tersebut harus tetap menunjukkan pemilik masing-masing tabel dan tidak menjadi jalur migration ketiga.

## Integritas dan relasi

Aturan berikut berasal dari rancangan arsitektur dan modul LED/ANL:

- `client_uuid` pada lead harus unik untuk mendukung idempotensi pengiriman.
- Constraint lead harus menolak data tanpa nama, tanpa kontak (WhatsApp atau email), atau tanpa bukti persetujuan yang diwajibkan.
- Lead menyimpan snapshot nama target dan referensi polimorfik target; tidak menggunakan foreign key lintas tabel Payload dan Drizzle.
- Counter metrik hanya menyimpan agregat yang diperlukan dan tidak menyimpan identitas pribadi pengunjung.
- Constraint, index, tipe, dan nullability didefinisikan pada pemilik skema yang sesuai.

Nama final schema PostgreSQL, detail tabel, constraint lengkap, serta strategi transaksi lintas operasi perlu ditentukan di schema dan rancangan implementasi.

## Koneksi dan akses

- Koneksi database hanya dilakukan dari server Next.js/Payload.
- Kredensial database tidak boleh dikirim ke browser, dimasukkan ke repository, atau dipakai pada preview dengan akses ke data produksi.
- Terapkan hak minimum untuk setiap koneksi sesuai kebutuhan Payload dan Drizzle.
- Pemisahan PostgreSQL schema, role koneksi, pooler, serta konfigurasi RLS masih perlu diputuskan dan diuji bersama adapter Payload dan Drizzle. Jangan menganggap RLS aktif atau nonaktif tanpa verifikasi konfigurasi aktual.
- Tabel lead dan metrik tidak boleh tersedia melalui kredensial publik.

## Retensi dan data pribadi

| Data                            | Aturan saat ini                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Lead                            | Retensi 12 bulan; penghapusan manual untuk permintaan yang sah; rincian operasional pada modul LED.           |
| Counter metrik agregat          | Tidak dihapus berdasarkan rancangan saat ini; tidak berisi identitas pribadi.                                 |
| Log job                         | Retensi 12 bulan masih usulan jika tabel log diterapkan.                                                      |
| Backup yang berisi data pribadi | Harus mengikuti kebijakan retensi data pribadi; detail jadwal dan metode penghapusan backup belum ditetapkan. |

Job retensi memerlukan scheduler terautentikasi. Hosting dan scheduler produksi belum dipilih.

Pembatasan laju endpoint lead dijalankan oleh Vercel WAF sesuai [ADR-0014](adr/0014-vercel-waf-rate-limitting.md), bukan melalui tabel counter PostgreSQL. Konfigurasi saat ini tidak memerlukan penyimpanan IP oleh aplikasi.

## Backup dan pemulihan

Database mencakup tabel Payload dan Drizzle sehingga backup PostgreSQL harus memulihkan kedua kelompok tanpa mencampur kepemilikan skema. Backup database tidak mencakup objek Supabase Storage; file dan metadata perlu dipulihkan sesuai strategi storage terpisah.

Paket provider, backup eksternal, frekuensi, retensi, serta target RPO/RTO belum diputuskan. Sebelum produksi, tetapkan prosedur dump/restore yang melindungi data pribadi dan lakukan uji pemulihan. Lihat [infrastructure.md](infrastructure.md) untuk langkah operasional.

## Sumber terkait

- [CMS design — database dan migration](modules/cms/design.md)
- [Lead design — data, integritas, dan retensi](modules/lead/design.md)
- [Analytics design — metrik dan agregasi](modules/analytics/design.md)
- [ADR-0010 — Payload CMS](adr/0010-payload-cms.md)
