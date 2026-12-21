# AUTH — Requirements

> Spesifikasi kebutuhan autentikasi dan otorisasi aplikasi YAKBA. Autentikasi administrator CMS menggunakan Payload Auth sesuai ADR-0011. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Cakupan dan aktor

### Cakupan

AUTH mencakup batas tanggung jawab autentikasi dan otorisasi aplikasi YAKBA, dengan implementasi autentikasi administrator melalui Payload Auth.

Cakupan meliputi:

- Autentikasi administrator melalui Payload Auth.
- Pengelolaan sesi administrator melalui mekanisme Payload.
- Pembatasan akses Admin Panel dan operasi administratif.
- Pemeriksaan hak akses pada sisi server.
- Persiapan batas integrasi untuk kebutuhan autentikasi pengguna umum di masa mendatang.

Di luar cakupan saat ini:

- Autentikasi pengguna umum.
- Social login.
- Sistem autentikasi terpisah dari Payload.
- Penggunaan Supabase Auth untuk administrator.

### Aktor

- **Administrator:** pengguna yang memiliki akun Payload Auth dan berhak mengakses Admin Panel.
- **Sistem:** aplikasi YAKBA yang memeriksa sesi dan hak akses melalui mekanisme Payload.

## Functional Requirements

### Autentikasi administrator

| ID             | Kebutuhan                                                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| REQ-F-AUTH-001 | Sistem MUST menyediakan mekanisme login administrator melalui Payload Auth.                                                                                    |
| REQ-F-AUTH-002 | Sistem MUST memvalidasi kredensial administrator sebelum memberikan akses ke Admin Panel.                                                                      |
| REQ-F-AUTH-003 | Sistem MUST mengelola sesi administrator menggunakan mekanisme sesi Payload Auth.                                                                              |
| REQ-F-AUTH-004 | Sistem MUST menyediakan mekanisme logout administrator yang mengakhiri sesi autentikasi.                                                                       |
| REQ-F-AUTH-005 | Sistem MUST membatasi pembuatan akun administrator melalui proses provisioning yang ditetapkan YAKBA dan tidak membuka registrasi administrator secara publik. |

### Otorisasi administrator

| ID             | Kebutuhan                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| REQ-F-AUTH-006 | Sistem MUST membatasi akses Admin Panel hanya kepada administrator yang memiliki sesi autentikasi valid. |
| REQ-F-AUTH-007 | Sistem MUST memeriksa hak akses administrator sebelum menjalankan operasi administratif.                 |
| REQ-F-AUTH-008 | Sistem MUST melakukan pemeriksaan otorisasi pada sisi server, bukan hanya pada antarmuka pengguna.       |
| REQ-F-AUTH-009 | Sistem MUST mendukung dua akun administrator dengan hak akses yang sama sesuai kebutuhan awal YAKBA.     |

## Non-Functional Requirements

### Keamanan

- Autentikasi administrator MUST menggunakan mekanisme keamanan bawaan Payload Auth.
- Sesi administrator MUST dikelola sesuai konfigurasi keamanan Payload.
- Akses ke operasi administratif MUST ditolak apabila sesi tidak valid atau hak akses tidak mencukupi.
- Kredensial administrator MUST tidak disimpan sebagai password biasa pada tabel domain aplikasi.
- Pemeriksaan otorisasi MUST diterapkan pada setiap operasi administratif yang dilindungi.

### Integrasi

- Autentikasi administrator MUST terintegrasi langsung dengan Payload CMS.
- Sistem MUST tidak membutuhkan Supabase Auth untuk autentikasi administrator.
- Pengelolaan identitas administrator MUST mengikuti Auth Collection Payload.
- Sistem MUST tidak menduplikasi identitas administrator melalui tabel `admin_users` tanpa kebutuhan bisnis yang jelas.
- Integrasi autentikasi MUST berjalan dalam aplikasi Next.js YAKBA yang sama.

### Ketersediaan dan pemeliharaan

- Mekanisme autentikasi MUST mengikuti kompatibilitas versi Payload CMS yang digunakan.
- Konfigurasi autentikasi SHOULD dapat dikelola melalui konfigurasi aplikasi tanpa membuat sistem autentikasi terpisah.

## Acceptance Criteria

| ID          | Kriteria penerimaan                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------- |
| AC-AUTH-001 | Administrator dapat login menggunakan akun yang terdaftar melalui Payload Auth.                          |
| AC-AUTH-002 | Login dengan kredensial tidak valid ditolak.                                                             |
| AC-AUTH-003 | Administrator dengan sesi valid dapat mengakses Admin Panel.                                             |
| AC-AUTH-004 | Pengguna tanpa sesi valid tidak dapat mengakses Admin Panel.                                             |
| AC-AUTH-005 | Administrator dapat logout dan sesi autentikasinya diakhiri.                                             |
| AC-AUTH-006 | Pengguna yang tidak memiliki hak akses tidak dapat menjalankan operasi administratif yang dilindungi.    |
| AC-AUTH-007 | Dua akun administrator dapat mengakses Admin Panel dengan hak akses yang sama.                           |
| AC-AUTH-008 | Pembuatan akun administrator mengikuti proses provisioning dan tidak tersedia melalui registrasi publik. |

## Batas tanggung jawab modul

- CMS mengintegrasikan Payload Auth untuk melindungi Admin Panel.
- Payload Auth memiliki identitas dan sesi administrator.
- Payload Access Control mengelola izin akses terhadap Admin Panel, koleksi, dan operasi administratif.
- Modul domain tetap bertanggung jawab atas aturan akses terhadap data dan operasi yang dimilikinya.
- AUTH tidak menyediakan autentikasi administrator kedua di luar Payload.
- Autentikasi pengguna umum belum menjadi kebutuhan implementasi saat ini.

## Catatan

- Keputusan autentikasi administrator mengacu pada ADR-0011.
- ADR-0009 tentang Supabase Auth telah digantikan oleh ADR-0011.
- Supabase Auth belum digunakan untuk kebutuhan autentikasi saat ini.
- Requirement autentikasi pengguna umum akan ditambahkan apabila kebutuhan tersebut sudah ditetapkan.
- ID requirement pada dokumen ini merupakan ID kebutuhan tingkat modul dan perlu dipetakan terhadap SRS sebelum baseline SDD difinalisasi.
