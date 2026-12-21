# ADR-0009: Authentication Provider

## Status

Digantikan oleh ADR-0011 — 2026-12-21

## Konteks

- Proyek YAKBA membutuhkan mekanisme autentikasi untuk membatasi akses ke halaman administrasi dan fitur pengelolaan sistem.
- Pada tahap awal, autentikasi hanya diperlukan untuk pengguna dengan peran admin.
- Sistem berpotensi dikembangkan untuk mendukung autentikasi pengguna umum pada tahap berikutnya.
- Authentication provider perlu mendukung pengelolaan akun, verifikasi identitas, session management, dan integrasi dengan Next.js serta TypeScript.
- Kandidat provider yang dipertimbangkan meliputi Supabase Auth, Auth.js, Better Auth, dan Clerk.
- Supabase Auth menyediakan layanan autentikasi terkelola dengan dukungan email/password, OAuth, OTP, session management, dan integrasi dengan ekosistem Supabase.
- Auth.js dan Better Auth memberikan fleksibilitas lebih besar dalam pengelolaan autentikasi melalui aplikasi, sedangkan Clerk menyediakan layanan autentikasi terkelola dengan komponen antarmuka siap pakai.
- YAKBA memprioritaskan kemudahan pengelolaan autentikasi dibandingkan pengelolaan infrastruktur autentikasi secara mandiri.

## Keputusan

- Proyek YAKBA menggunakan **Supabase Auth** sebagai authentication provider.
- Pada tahap awal, autentikasi dibatasi untuk pengguna dengan peran admin.
- Arsitektur autentikasi disiapkan agar dapat mendukung pengguna umum apabila kebutuhan tersebut ditambahkan pada tahap pengembangan berikutnya.
- Pengelolaan akun autentikasi dan session dilakukan melalui layanan Supabase Auth.
- Data profil dan informasi peran pengguna aplikasi dikelola secara terpisah melalui tabel aplikasi, seperti `admin_users`.
- Identitas pengguna pada tabel aplikasi dihubungkan dengan identitas pengguna yang dikelola oleh Supabase Auth.
- Aplikasi bertanggung jawab melakukan validasi session dan pemeriksaan otorisasi sebelum pengguna dapat mengakses fitur administrasi.
- Integrasi autentikasi dengan Next.js dilakukan melalui SDK Supabase sesuai kebutuhan lingkungan server dan client.
- Drizzle ORM tetap digunakan untuk mengelola data aplikasi dan tidak digunakan untuk mengelola tabel internal Supabase Auth.

## Konsekuensi

- (+) Mengurangi beban implementasi dan pemeliharaan sistem autentikasi secara mandiri.
- (+) Menyediakan pengelolaan akun dan session melalui layanan terkelola.
- (+) Mendukung berbagai metode autentikasi yang dapat digunakan sesuai kebutuhan sistem.
- (+) Memudahkan pengembangan autentikasi pengguna umum pada tahap berikutnya.
- (+) Memungkinkan pemisahan data autentikasi dan data bisnis aplikasi.
- (+) Memanfaatkan integrasi Supabase dengan PostgreSQL yang telah digunakan sebagai managed database provider.
- (+) Memungkinkan Drizzle ORM tetap digunakan secara independen untuk pengelolaan data aplikasi.
- (−) Menimbulkan ketergantungan terhadap layanan dan kebijakan Supabase Auth.
- (−) Memerlukan implementasi pemeriksaan otorisasi pada aplikasi agar akses admin tetap terlindungi.
- (−) Memerlukan penyesuaian konfigurasi autentikasi, session, dan callback pada lingkungan deployment.
- (−) Migrasi ke authentication provider lain membutuhkan penyesuaian proses autentikasi, pengelolaan session, dan pemetaan identitas pengguna.
- (−) Penggunaan layanan autentikasi terpisah dari aplikasi membuat pengelolaan data akun internal Supabase perlu mengikuti mekanisme dan batasan yang disediakan oleh provider.
