# Security

Dokumen ini merangkum kontrol keamanan lintas sistem YAKBA Learning Center. Kebutuhan terperinci tetap didefinisikan dalam dokumen modul AUTH, LED, PRV, CMS, dan SET.

## Prinsip

- Terapkan pemeriksaan otorisasi di server pada setiap operasi administratif; menyembunyikan kontrol UI bukan otorisasi.
- Batasi akses data dan kredensial sesuai kebutuhan minimum.
- Jangan mengumpulkan atau menyimpan data pribadi yang tidak diperlukan.
- Catat keputusan yang belum final sebagai pekerjaan terbuka, bukan kontrol yang sudah diterapkan.

## Identitas dan otorisasi

- Payload Auth mengelola identitas, login, dan sesi administrator sesuai [ADR-0011](adr/0011-payload-auth.md). Supabase Auth tidak digunakan untuk administrator.
- Registrasi admin publik tidak tersedia. Akun disediakan melalui proses provisioning yang dikendalikan YAKBA; prosedur provisioning dan pemulihan akun perlu ditetapkan secara operasional.
- Payload Access Control melindungi Admin Panel dan operasi koleksi Payload.
- Rute dan layanan yang memakai Drizzle harus memvalidasi sesi serta izin di sisi server sebelum membaca atau mengubah data lead dan metrik.
- Konfigurasi cookie, masa sesi, proteksi CSRF, dan pembatasan percobaan login harus mengikuti konfigurasi Payload yang dipilih dan diuji sebelum produksi; nilai final belum ditetapkan.

## Perlindungan input dan endpoint publik

- Endpoint publik memvalidasi input di server menggunakan aturan domain dan schema validation.
- Form lead memakai honeypot sesuai ADR-0012, validasi kontak, dan idempotensi; CAPTCHA tidak diwajibkan (modul LED).
- Endpoint lead dibatasi oleh Vercel WAF sesuai ADR-0014: 10 request per IP per 10 menit, fixed window, dan HTTP 429. Aturan hanya mencocokkan POST endpoint lead.
- Endpoint pencatatan event publik hanya menerima metrik agregat yang dikenal. Kegagalan pencatatan event tidak boleh menghalangi alur pengunjung.
- Endpoint job internal, termasuk retensi, harus memerlukan autentikasi scheduler/secret dan tidak boleh terbuka untuk pemanggilan publik tanpa autentikasi.

## Database dan storage

- Koneksi PostgreSQL hanya dari server; rahasia database tidak boleh diekspos ke client atau repository.
- Tabel lead tidak dapat diakses oleh publik. RLS dan role database harus disesuaikan dengan pola koneksi Payload/Drizzle, lalu diverifikasi lewat pengujian akses positif dan negatif.
- Supabase Storage digunakan untuk media ([ADR-0008](adr/0008-supabase-storage.md)). Validasi tipe/ukuran file perlu dilakukan di server. Bucket publik/privat, kebijakan akses, batas ukuran final, dan adapter Payload-storage perlu dikonfirmasi saat implementasi.
- Jangan menyimpan secret, token, atau data sensitif dalam log aplikasi.

## Privasi dan data lead

- Lead hanya dapat dibaca oleh administrator berwenang.
- Persetujuan harus eksplisit, tidak tercentang secara bawaan, dan versi teks persetujuan disimpan sebagai bukti sesuai modul PRV/LED.
- Lead dihapus setelah 12 bulan sesuai rancangan saat ini dan dapat dihapus untuk memenuhi permintaan yang sah.
- Rate limit ADR-0014 menggunakan IP sebagai counting key di Vercel WAF. Aplikasi tidak menyimpan IP untuk counter rate limit. Efek pembatasan per-region dan pengguna dalam jaringan dengan IP bersama perlu diperhitungkan.
- Backup yang memuat data pribadi tunduk pada aturan retensi dan perlindungan yang sama. Prosedur penghapusan data dari backup belum ditetapkan.

## Secret dan konfigurasi

Secret disimpan pada pengelola secret platform atau environment lokal yang tidak dilacak Git. Contoh nama yang disebut arsitektur meliputi `DATABASE_URL`, `PAYLOAD_SECRET`, `SUPABASE_STORAGE_CREDENTIALS`, `CRON_SECRET`, dan `REVALIDATE_SECRET`; nama final harus sesuai implementasi.

- Jangan commit file `.env` berisi nilai rahasia.
- Pisahkan secret development, preview, dan production.
- Batasi akses secret ke orang dan proses yang membutuhkannya.
- Rotasi secret bila terpapar dan tinjau log/riwayat repository bila kebocoran terjadi.
- Variabel `NEXT_PUBLIC_*` hanya boleh berisi nilai yang aman untuk publik.

## Logging dan respons insiden

Log harus membantu mendiagnosis kegagalan tanpa merekam kredensial, isi formulir lengkap, atau data pribadi yang tidak diperlukan. Monitoring, retensi log, kanal notifikasi insiden, dan penanggung jawab respons belum ditetapkan. Sebelum produksi, tetapkan proses untuk mencabut secret, membatasi akses terdampak, memeriksa log, dan memberi tahu pemilik sistem.

## Verifikasi keamanan minimum sebelum produksi

- Uji akses Admin Panel tanpa sesi, dengan sesi tidak valid, serta dengan hak yang tidak memadai.
- Uji akses langsung ke endpoint administratif dan data lead tanpa otorisasi.
- Uji validasi input, honeypot, rate limit, dan idempotensi form lead.
- Uji bahwa kredensial database dan storage tidak masuk bundle client atau respons publik.
- Uji konfigurasi RLS/role terhadap pola koneksi aplikasi yang sesungguhnya.
- Tinjau upload media, secret, log, backup, dan prosedur retensi.

## Sumber terkait

- [AUTH requirements](modules/auth/requirements.md) dan [AUTH design](modules/auth/design.md)
- [Lead requirements](modules/lead/requirements.md) dan [Lead design](modules/lead/design.md)
- [Privacy design](modules/privacy/design.md)
- [Database and Data Management](database.md)
