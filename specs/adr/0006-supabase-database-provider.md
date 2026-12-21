# ADR-0006: Supabase Managed Database Provider

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA menggunakan PostgreSQL sebagai Database Management System (DBMS) utama.
- Sistem membutuhkan managed database provider untuk mengurangi beban pengelolaan infrastruktur database secara mandiri.
- Database harus mendukung kebutuhan operasional sistem, termasuk konektivitas, connection pooling, backup, pemulihan data, dan pemantauan.
- Kandidat provider yang dipertimbangkan meliputi Supabase, Neon, dan AWS RDS.
- Ketiga provider mendukung PostgreSQL terkelola, tetapi memiliki perbedaan dalam kemudahan pengelolaan, model biaya, fleksibilitas compute, dan kontrol infrastruktur.
- YAKBA memprioritaskan kemudahan pengelolaan database dibandingkan fleksibilitas konfigurasi infrastruktur.
- Layanan autentikasi dan object storage dikelola secara terpisah sehingga provider database hanya bertanggung jawab atas layanan PostgreSQL.

## Keputusan

- Proyek YAKBA menggunakan **Supabase** sebagai managed database provider untuk PostgreSQL.
- Penggunaan Supabase dibatasi pada layanan managed PostgreSQL Database.
- Supabase Auth dan Supabase Storage tidak digunakan sebagai bagian dari keputusan ini.
- Aplikasi mengakses database melalui koneksi PostgreSQL standar agar integrasi dengan ORM dan komponen aplikasi tetap fleksibel.
- Connection pooling digunakan sesuai kebutuhan lingkungan deployment aplikasi.
- Fasilitas backup dan pemulihan database memanfaatkan kemampuan yang disediakan oleh provider sesuai paket layanan yang digunakan.

## Konsekuensi

- (+) Mengurangi beban pengelolaan infrastruktur PostgreSQL secara mandiri.
- (+) Menyediakan dashboard untuk pengelolaan, pemantauan, dan administrasi database.
- (+) Menyediakan fasilitas connection pooling untuk membantu pengelolaan koneksi aplikasi.
- (+) Menyediakan backup otomatis dan opsi pemulihan data sesuai paket layanan.
- (+) Memungkinkan penggunaan PostgreSQL tanpa mengharuskan penggunaan layanan Auth dan Storage dari Supabase.
- (+) Mendukung integrasi dengan aplikasi Next.js dan ORM melalui koneksi PostgreSQL standar.
- (−) Menimbulkan ketergantungan operasional terhadap layanan dan kebijakan Supabase.
- (−) Biaya layanan tetap perlu diperhitungkan meskipun beberapa fitur platform tidak digunakan.
- (−) Fitur backup, retensi, dan point-in-time recovery bergantung pada paket serta add-on yang dipilih.
- (−) Migrasi ke provider lain tetap membutuhkan penyesuaian konfigurasi koneksi, backup, dan proses pemulihan database.
