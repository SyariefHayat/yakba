# Infrastructure and Operations

Dokumen ini mencatat lingkungan, deployment, konfigurasi, backup, dan operasi YAKBA Learning Center. Vercel dipilih untuk development/pengujian; hosting produksi, CI/CD, paket layanan, monitoring, dan beberapa target operasional masih terbuka.

## Arsitektur operasional

- Aplikasi berupa satu Next.js Modular Monolith dengan Payload CMS terintegrasi.
- Supabase menyediakan PostgreSQL terkelola dan Supabase Storage ([ADR-0006](adr/0006-supabase-database-provider.md), [ADR-0008](adr/0008-supabase-storage.md)).
- Vercel dipilih untuk tahap pengembangan dan pengujian dengan paket Hobby sesuai [ADR-0013](adr/0013-vercel.md). Paket Hobby tidak digunakan untuk produksi komersial. Hosting dan paket produksi tetap perlu dievaluasi.
- GitHub adalah source control. GitHub Actions direncanakan, tetapi provider dan pipeline CI/CD final belum ditetapkan.

## Lingkungan

| Lingkungan  | Tujuan             | Data dan rahasia                                                                         |
| ----------- | ------------------ | ---------------------------------------------------------------------------------------- |
| Development | Pengembangan lokal | Database pengembangan terpisah; secret lokal tidak dilacak Git.                          |
| Preview     | Meninjau perubahan | Deployment pratinjau dengan data uji, bukan data usaha; secret terpisah dari production. |
| Production  | Operasional YAKBA  | Database, storage, dan secret operasional; backup dan pemantauan perlu tersedia.         |

Jangan gunakan salinan data pribadi produksi di preview/development kecuali sudah melalui proses sanitasi yang disetujui.

## Environment variables

Nama berikut adalah nama rancangan yang tercantum dalam architecture overview; implementasi harus mengonfirmasi nama dan penggunaan aktual. Nilai rahasia tidak dimasukkan ke repository.

| Nama                           | Tujuan                                | Rahasia                                             |
| ------------------------------ | ------------------------------------- | --------------------------------------------------- |
| `DATABASE_URL`                 | Koneksi PostgreSQL untuk server       | Ya                                                  |
| `PAYLOAD_SECRET`               | Secret aplikasi Payload               | Ya                                                  |
| `SUPABASE_URL`                 | Alamat project Supabase               | Umumnya bukan secret; tetap pisahkan per lingkungan |
| `SUPABASE_STORAGE_BUCKET`      | Nama bucket untuk media Payload       | Tidak                                               |
| `SUPABASE_STORAGE_ACCESS_KEY_ID` | Access key S3 Supabase Storage       | Ya                                                  |
| `SUPABASE_STORAGE_SECRET_ACCESS_KEY` | Secret key S3 Supabase Storage  | Ya                                                  |
| `SUPABASE_STORAGE_ENDPOINT`    | Endpoint S3 Storage dari dashboard    | Umumnya bukan secret; tetap pisahkan per lingkungan |
| `SUPABASE_STORAGE_REGION`      | Region S3 Storage dari dashboard      | Tidak                                               |
| `CRON_SECRET`                  | Autentikasi job internal/scheduler    | Ya                                                  |
| `REVALIDATE_SECRET`            | Autentikasi pemicu revalidasi         | Ya                                                  |
| `NEXT_PUBLIC_SITE_URL`         | URL situs yang boleh diketahui client | Tidak, tetapi nilainya harus khusus lingkungan      |

Untuk `DATABASE_URL` Supabase, gunakan connection string **Session pooler** dari menu **Connect** (port `5432`). Host direct database dapat menggunakan IPv6 dan tidak terjangkau dari sebagian jaringan IPv4-only. Salin host, username, dan parameter persis dari dashboard; jangan menebak nilai pooler. Simpan connection string hanya di environment lokal atau secret manager.

Simpan secret di environment lokal yang diabaikan Git atau secret manager platform. Batasi akses dan rotasi setelah kebocoran. Variabel berawalan `NEXT_PUBLIC_` dianggap dapat dilihat publik.

Integrasi upload Payload menggunakan adapter S3 kompatibel Supabase Storage. Buat bucket untuk media Payload dan aktifkan S3 protocol di pengaturan Storage Supabase. Access key S3 memiliki akses server-side lintas bucket, jadi simpan hanya pada environment server dan jangan gunakan key publishable/anon. Adapter baru diaktifkan setelah kelima variabel `SUPABASE_STORAGE_*` tersedia; sebelum itu upload memakai penyimpanan lokal Payload.

## Deployment dan release

Urutan rancangan release:

1. Jalankan lint, type checking, unit/integration tests, dan build sesuai pipeline yang disepakati.
2. Uji migration Payload dan Drizzle di lingkungan non-produksi.
3. Pastikan migration hanya mengubah tabel yang dimiliki tool terkait dan jalankan dengan urutan yang disepakati.
4. Deploy aplikasi.
5. Periksa health endpoint, Admin Panel, pengiriman lead, dan tampilan halaman publik.
6. Hentikan rilis dan investigasi bila migration atau health check gagal.

Perintah konkret, approval release, rollback aplikasi, dan penanganan migration yang sudah mengubah data perlu ditetapkan setelah hosting dan pipeline dipilih. Jangan mengandalkan rollback kode untuk membatalkan migration destruktif.

## Cache dan revalidasi

Halaman publik dapat memakai cache Next.js/CDN. Konten yang direncanakan untuk cache meliputi program, produk, testimoni, dan konfigurasi publik. Perubahan CMS perlu memicu revalidasi halaman/data terkait tanpa deployment ulang. Endpoint revalidasi harus dilindungi secret.

Durasi cache, tag/path yang direvalidasi, retry, serta perilaku saat database atau revalidasi gagal belum final. Tetapkan nilai berdasarkan implementasi dan uji bahwa halaman publik tidak menampilkan data lama lebih lama dari batas yang disepakati. Halaman yang telah di-cache tetap dapat ditampilkan saat database mengalami gangguan, sesuai kemampuan platform.

## Rate limiting

Vercel WAF membatasi endpoint penerimaan lead sesuai [ADR-0014](adr/0014-vercel-waf-rate-limitting.md): 10 request per IP per 10 menit, fixed window, dan respons HTTP 429. Aturan hanya mencocokkan metode POST pada endpoint lead. Request yang dibatasi dipantau melalui Vercel Firewall Traffic.

Rate limit ini berlaku sebelum request mencapai aplikasi dan tidak memakai counter PostgreSQL, Redis, atau memori proses. Penghitungan per-region dapat melewati batas agregat; pengunjung yang berbagi IP dapat terkena batas yang sama. ADR-0014 hanya menetapkan aturan untuk endpoint lead; kebijakan untuk endpoint event belum ditentukan.

## Scheduler dan job retensi

Job retensi dirancang untuk menghapus lead berumur lebih dari 12 bulan. Endpoint konseptual `POST /api/v1/internal/jobs/retention` harus terautentikasi.

- Scheduler/platform belum dipilih.
- Frekuensi job dan kebijakan retry belum final.
- Jika job logs diterapkan, minimalkan data yang dicatat dan tetapkan retensinya.
- Pantau kegagalan agar retensi tidak berhenti tanpa diketahui.

## Monitoring dan logging

Monitoring dan penyedia log belum ditetapkan. Sebelum production, minimal siapkan:

- pemeriksaan uptime/health aplikasi;
- pelacakan error server, kegagalan penyimpanan lead, kegagalan job retensi, dan kegagalan revalidasi;
- alert yang ditujukan ke penanggung jawab operasional;
- redaksi secret dan data pribadi di log;
- masa retensi log sesuai kebutuhan operasional dan privasi.

Target ketersediaan 99,5% per bulan dalam architecture overview masih usulan, bukan SLA atau hasil yang telah terukur.

## Backup dan pemulihan

- Backup PostgreSQL harus mencakup tabel Payload dan Drizzle; backup objek Supabase Storage perlu dipertimbangkan terpisah.
- Ekspor lead CSV rutin disebut sebagai lapisan backup usulan. Penyimpanan harus dibatasi ke tempat aman yang dikendalikan pemilik data.
- Backup bawaan Supabase bergantung pada paket layanan. Paket, retensi, biaya, backup eksternal, dan cakupan media belum diputuskan.
- Uji restore database dan pemulihan media sebelum menyatakan backup dapat dipulihkan.
- Target RPO ≤ 7 hari dan RTO ≤ 1 hari kerja masih usulan; jangan menyatakannya sebagai target final sampai prosedur dan uji mendukungnya.
- Backup yang berisi data pribadi harus mengikuti kebijakan retensi data pribadi.

Prosedur restore tingkat tinggi: hentikan perubahan data yang dapat memperburuk kerusakan, pilih backup tervalidasi, pulihkan database dan objek media sesuai urutan, jalankan migration yang diperlukan dengan hati-hati, verifikasi health dan alur inti, lalu catat hasil pemulihan. Langkah provider-specific harus ditambahkan setelah provider/paket final dipilih.

## Keputusan yang perlu ditutup sebelum production

- Hosting dan paket production yang mendukung Payload, scheduler, penggunaan komersial, dan kebutuhan resource.
- Pipeline CI/CD, pengelolaan secret, serta proses release dan rollback.
- Scheduler dan frekuensi job retensi.
- Monitoring, logging, alert, dan penanggung jawab operasional.
- Strategi backup database dan media, biaya, retensi, serta hasil uji restore.
- Target ketersediaan, RPO/RTO, serta durasi cache dan strategi revalidasi.

## Sumber terkait

- [Database and Data Management](database.md)
- [Security](security.md)
- [Architecture overview](../ARCHITECTURE.MD)
- [Settings design](modules/settings/design.md)
