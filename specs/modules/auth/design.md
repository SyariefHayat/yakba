# AUTH — Design

> Rancangan teknis autentikasi dan otorisasi aplikasi YAKBA. Autentikasi administrator CMS menggunakan Payload Auth sesuai ADR-0011. AUTH tidak menyediakan sistem autentikasi administrator yang terpisah. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

AUTH bertanggung jawab untuk:

- Menentukan batas tanggung jawab autentikasi dan otorisasi pada aplikasi YAKBA.
- Menjadi batas integrasi autentikasi untuk kebutuhan aplikasi di luar autentikasi bawaan Payload.
- Mendefinisikan kebutuhan otorisasi aplikasi yang tidak ditangani langsung oleh modul pemilik domain.
- Menjadi tempat pengembangan integrasi autentikasi pengguna umum apabila kebutuhan tersebut ditetapkan di masa mendatang.

AUTH tidak bertanggung jawab untuk:

- Mengelola autentikasi administrator CMS secara terpisah.
- Membuat sistem login administrator di luar Payload Auth.
- Mengelola sesi administrator secara mandiri.
- Mengelola ulang identitas administrator dalam tabel `admin_users`.
- Mengambil alih aturan akses dan otorisasi yang menjadi tanggung jawab modul domain.

## Teknologi dan komponen

- **Payload Auth:** mengelola identitas, autentikasi, dan sesi administrator CMS.
- **Payload Access Control:** mengatur hak akses administrator terhadap Admin Panel, koleksi, dan operasi administratif.
- **Next.js:** menyediakan runtime aplikasi dan integrasi server-side dengan Payload.
- **Supabase Auth:** tidak digunakan untuk autentikasi administrator saat ini. Penggunaannya untuk autentikasi umum belum diputuskan.

## Kolaborator

| Modul/Komponen         | Tanggung jawab                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------ |
| CMS                    | Mengintegrasikan Payload Auth dan melindungi Admin Panel.                            |
| Payload Auth           | Mengelola identitas, autentikasi, dan sesi administrator.                            |
| Payload Access Control | Memeriksa hak akses administrator terhadap fitur dan data CMS.                       |
| Next.js                | Menyediakan runtime dan batas eksekusi server-side.                                  |
| Modul domain           | Menegakkan aturan akses terhadap operasi dan data yang dimiliki masing-masing modul. |

## Kepemilikan data

- Identitas dan kredensial administrator dikelola melalui Auth Collection Payload.
- Informasi autentikasi dan sesi mengikuti mekanisme internal Payload.
- AUTH tidak memiliki tabel identitas administrator tersendiri.
- Tidak ada tabel `admin_users` yang diwajibkan hanya untuk menduplikasi identitas administrator Payload.
- Informasi profil tambahan administrator, jika dibutuhkan, dapat ditambahkan melalui konfigurasi Auth Collection atau rancangan data yang terpisah.
- Data autentikasi pengguna umum belum menjadi bagian dari implementasi saat ini.

## Autentikasi administrator

- Administrator melakukan login melalui mekanisme autentikasi Payload.
- Payload memvalidasi kredensial administrator.
- Payload mengelola sesi autentikasi sesuai konfigurasi yang digunakan.
- Admin Panel hanya dapat diakses oleh administrator dengan sesi yang valid.
- Pengelolaan akun administrator mengikuti mekanisme Payload Auth.
- Registrasi administrator secara publik tidak dibuka secara default; pembuatan akun mengikuti proses provisioning yang ditetapkan YAKBA.

### Provisioning awal

- Halaman `create-first-user` Payload hanya digunakan sebagai bootstrap pada database kosong.
- Bootstrap development dilakukan pada lingkungan lokal dengan database development.
- Bootstrap database operasional hanya boleh dilakukan sebelum aplikasi menerima trafik publik dan dalam lingkungan yang dibatasi aksesnya.
- Setelah administrator pertama tersedia, administrator kedua dibuat melalui Admin Panel dengan sesi administrator yang valid.
- Aplikasi tidak menyediakan formulir registrasi administrator umum.

## Otorisasi

- Pemeriksaan hak akses Admin Panel dilakukan melalui Payload Access Control.
- Operasi administratif harus memeriksa hak akses pada sisi server.
- Akses terhadap koleksi dan operasi administratif mengikuti konfigurasi access control Payload.
- Operasi yang melibatkan modul domain tetap harus mematuhi aturan otorisasi dan validasi modul pemilik domain.
- Hak akses awal administrator mengikuti kebutuhan YAKBA, yaitu dua akun administrator dengan tingkat akses yang sama.
- Penambahan role atau pembagian hak akses yang lebih terperinci memerlukan kebutuhan dan keputusan tersendiri.

## Alur utama

### 1. Login administrator

1. Administrator membuka halaman login Payload Admin Panel.
2. Administrator memasukkan kredensial.
3. Payload memvalidasi kredensial melalui Payload Auth.
4. Jika valid, Payload membuat sesi autentikasi.
5. Administrator dapat mengakses Admin Panel sesuai hak aksesnya.
6. Jika tidak valid, akses ditolak.

### 2. Akses operasi administratif

1. Administrator menjalankan operasi melalui Admin Panel.
2. Payload memeriksa sesi autentikasi.
3. Payload Access Control memeriksa izin operasi.
4. Jika diizinkan, operasi diteruskan ke mekanisme pengelolaan data yang sesuai.
5. Modul pemilik domain tetap menjalankan aturan bisnis dan validasinya.

### 3. Logout administrator

1. Administrator menjalankan logout.
2. Payload mengakhiri sesi autentikasi sesuai mekanismenya.
3. Akses ke area administratif yang dilindungi memerlukan autentikasi kembali.

## Batasan dan risiko

- Implementasi autentikasi administrator mengikuti mekanisme dan konfigurasi Payload Auth.
- Perubahan konfigurasi autentikasi Payload harus memperhatikan keamanan sesi dan akses Admin Panel.
- Pemeriksaan otorisasi tidak boleh hanya bergantung pada penyembunyian menu atau komponen antarmuka.
- Operasi server-side harus tetap melakukan pemeriksaan akses yang sesuai.
- Integrasi autentikasi pengguna umum belum ditetapkan.
- Jika autentikasi pengguna umum dibutuhkan, penyedia dan mekanisme autentikasinya harus dievaluasi secara terpisah.

## Di luar cakupan

- Autentikasi administrator menggunakan Supabase Auth.
- Sistem autentikasi administrator terpisah dari Payload.
- Registrasi dan login pengguna umum.
- Social login.
- Multi-factor authentication, kecuali ditetapkan sebagai kebutuhan baru.
- Role-based access control yang kompleks di luar kebutuhan awal YAKBA.
