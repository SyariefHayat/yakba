# SET — Design

> Rancangan teknis pengelolaan konfigurasi situs yang digunakan bersama oleh halaman publik dan proses interaksi pengunjung. Aturan wajib lintas modul mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

Modul SET bertanggung jawab atas:

- Mengelola nomor WhatsApp tujuan.
- Mengelola template pesan WhatsApp untuk form lead.
- Mengelola template pesan WhatsApp untuk pertanyaan umum.
- Mengelola teks atau angka trust signal pada halaman publik.
- Mengelola alamat dan email resmi.
- Mengelola tautan media sosial.
- Mengelola URL sematan Google Maps.
- Menyediakan konfigurasi aktif kepada modul dan komponen yang membutuhkan.

SET TIDAK bertanggung jawab atas:

- Mengirim pesan WhatsApp melalui WhatsApp Business API.
- Menyimpan dan mengelola data lead.
- Mengelola data program, produk, atau testimoni.
- Mengelola metrik pengunjung.
- Mengelola Kebijakan Privasi dan teks persetujuan.
- Mengelola autentikasi administrator.
- Mengelola konten halaman Tentang Kami yang ditetapkan sebagai konten statis dalam repositori.

## Kolaborator

| Modul / Komponen | Tanggung jawab integrasi                                                             |
| ---------------- | ------------------------------------------------------------------------------------ |
| CMS              | Menyediakan antarmuka administrator untuk mengelola konfigurasi situs.               |
| AUTH             | Menjadi batas domain autentikasi dan otorisasi administrator.                        |
| LED              | Mengambil nomor WhatsApp dan template pesan untuk proses lead.                       |
| PUB              | Mengambil trust signal dan informasi kontak untuk halaman publik.                    |
| ANL              | Menerima pencatatan metrik klik dari komponen interaksi publik.                      |
| Payload CMS      | Menyediakan pengelolaan dan penyimpanan konfigurasi melalui CMS.                     |
| Next.js          | Menggunakan konfigurasi untuk merender halaman publik dan membentuk tautan WhatsApp. |
| WhatsApp         | Menjadi tujuan tautan percakapan yang dibuka pengunjung.                             |
| Gmail SMTP       | Mengirim isi formulir Kontak dari sisi server ke alamat email resmi YAKBA.            |

Tombol Tanya/INQ bukan modul domain tersendiri. Komponen tersebut menggunakan konfigurasi SET dan dapat mengirim peristiwa klik kepada ANL.

## Data dan kepemilikan

SET memiliki satu sumber konfigurasi pusat yang secara logis disebut `site_settings`.

Konfigurasi dikelompokkan berdasarkan kebutuhan berikut.

### Konfigurasi WhatsApp

| Kunci                 | Tipe   | Keterangan                                                        |
| --------------------- | ------ | ----------------------------------------------------------------- |
| `whatsapp_number`     | String | Nomor WhatsApp tujuan dalam format internasional tanpa tanda `+`. |
| `wa_template_lead`    | Text   | Template pesan setelah pengunjung mengisi form lead.              |
| `wa_template_inquiry` | Text   | Template pesan untuk tombol pertanyaan umum.                      |

Ketentuan template:

- `wa_template_lead` mendukung placeholder `{nama}` dan `{target}`.
- `wa_template_inquiry` berisi salam dan kalimat pembuka untuk pertanyaan umum.
- Placeholder harus dikenali dan divalidasi sebelum konfigurasi disimpan.
- Pesan akhir harus di-URL-encode ketika digunakan untuk membentuk tautan WhatsApp.

### Konfigurasi Trust Signal

| Kunci              | Tipe   | Keterangan                                                                 |
| ------------------ | ------ | -------------------------------------------------------------------------- |
| `trust_count_text` | String | Teks atau angka yang ditampilkan sebagai bukti sosial pada halaman publik. |

Nilai awal yang direncanakan adalah `130.000+`, berdasarkan jumlah pengikut TikTok YAKBA yang dicantumkan dalam SRS.

Nilai ini dapat diperbarui administrator tanpa perubahan kode.

### Konfigurasi Kontak

| Kunci             | Tipe   | Keterangan                          |
| ----------------- | ------ | ----------------------------------- |
| `contact_address` | Text   | Alamat resmi YAKBA.                 |
| `contact_email`   | String | Email resmi untuk keperluan kontak. |

Informasi awal mengikuti data proyek:

- Alamat: Jl. Raya Karangbinangun KM. 1, Lamongan, Jawa Timur.
- Email: yakbainstitut@gmail.com.

### Pengiriman pesan formulir Kontak

- Route Handler Next.js memvalidasi topik, nama, email pengunjung, dan pesan.
- Modul mengirim email teks biasa dari akun Gmail resmi ke alamat email resmi YAKBA melalui SMTP Gmail, mengikuti [ADR-0017](../../adr/0017-gmail-smtp-contact-form.md).
- Kredensial Google App Password dibaca dari `GMAIL_APP_PASSWORD` di environment server. Nilainya tidak dikirim ke browser atau dicatat bersama isi pesan.
- Kegagalan SMTP dikembalikan sebagai kesalahan yang dapat ditampilkan formulir agar pengunjung dapat mencoba kembali.
- Formulir tetap menampilkan WhatsApp sebagai kanal kontak terpisah.

### Konfigurasi Media Sosial

| Kunci          | Tipe   | Keterangan                               |
| -------------- | ------ | ---------------------------------------- |
| `social_links` | Object | Kumpulan tautan akun media sosial resmi. |

Platform yang didukung:

- TikTok
- Instagram
- Facebook
- X
- Linktree

Setiap tautan dapat dikelola secara terpisah. Tautan yang tidak diisi tidak ditampilkan pada halaman publik.

### Konfigurasi Google Maps

| Kunci            | Tipe   | Keterangan                                    |
| ---------------- | ------ | --------------------------------------------- |
| `maps_embed_url` | String | URL sematan Google Maps untuk halaman Kontak. |

URL harus divalidasi agar hanya sumber sematan yang diizinkan yang dapat digunakan.

## Integritas dan akses

- Seluruh konfigurasi situs harus dikelola melalui satu sumber konfigurasi pusat.
- Perubahan konfigurasi hanya dapat dilakukan administrator yang memiliki hak akses.
- Validasi dilakukan di sisi server sebelum konfigurasi disimpan.
- Nomor WhatsApp harus menggunakan format internasional tanpa tanda `+`.
- Template pesan harus memiliki placeholder yang valid sesuai kebutuhan masing-masing.
- Tautan media sosial harus menggunakan URL yang valid.
- URL Google Maps harus memenuhi aturan sumber sematan yang diizinkan.
- Konfigurasi yang belum diisi tidak boleh menghasilkan tautan atau elemen publik yang rusak.
- Pengunjung hanya dapat membaca konfigurasi yang memang diperlukan untuk halaman publik.
- Data konfigurasi internal yang tidak diperlukan pengunjung tidak boleh ikut terekspos.

## Alur proses penting

### Pengelolaan Konfigurasi

1. Administrator masuk ke CMS.
2. CMS memeriksa sesi dan hak akses administrator.
3. Administrator membuka halaman pengaturan situs.
4. CMS mengambil konfigurasi yang tersimpan.
5. Administrator mengubah nilai konfigurasi.
6. Server memvalidasi tipe data, format, panjang, dan aturan setiap nilai.
7. Konfigurasi yang valid disimpan.
8. Sistem memicu pembaruan cache atau revalidasi halaman publik yang terdampak.

### Penggunaan WhatsApp pada Form Lead

1. Pengunjung membuka form lead melalui CTA program atau produk.
2. LED memproses data form dan menyiapkan konteks lead.
3. LED mengambil nomor WhatsApp dan template pesan dari SET.
4. Placeholder `{nama}` dan `{target}` diganti menggunakan konteks lead.
5. Pesan di-URL-encode dan digunakan untuk membentuk tautan WhatsApp.
6. Pengunjung diarahkan ke percakapan WhatsApp.

Proses pengalihan WhatsApp tidak boleh menunggu hasil penyimpanan lead, mengikuti keputusan desain pada modul LED.

### Penggunaan Tombol Tanya

1. Pengunjung menekan tombol Tanya.
2. Komponen mengambil nomor WhatsApp dan template pertanyaan umum dari SET.
3. Sistem membentuk tautan WhatsApp dengan pesan yang telah di-URL-encode.
4. Pengunjung diarahkan langsung ke WhatsApp tanpa form lead.
5. Komponen mengirim peristiwa klik kepada ANL tanpa menghambat navigasi.

### Penggunaan Konfigurasi Halaman Publik

1. PUB mengambil konfigurasi publik yang diperlukan.
2. Halaman menampilkan trust signal dan informasi kontak.
3. Halaman Kontak menampilkan alamat, email, tautan sosial, dan Google Maps.
4. Elemen yang tidak memiliki konfigurasi valid tidak ditampilkan.
5. Perubahan konfigurasi yang dipublikasikan akan terlihat setelah mekanisme cache atau revalidasi berjalan.

## Batas kepemilikan data

| Data                      | Pemilik | Pengelolaan     |
| ------------------------- | ------- | --------------- |
| Nomor WhatsApp            | SET     | CMS             |
| Template pesan lead       | SET     | CMS             |
| Template pesan pertanyaan | SET     | CMS             |
| Trust signal              | SET     | CMS             |
| Alamat dan email kontak   | SET     | CMS             |
| Tautan media sosial       | SET     | CMS             |
| URL Google Maps           | SET     | CMS             |
| Data lead                 | LED     | Modul LED       |
| Metrik klik               | ANL     | Modul ANL       |
| Konten Kebijakan Privasi  | PRV     | Modul PRV       |
| Konten Tentang Kami       | PUB     | Repositori kode |

Konfigurasi SET dikelola melalui Payload CMS. Batas kepemilikan skema dan migrasinya mengikuti keputusan arsitektur CMS pada ADR-0010.

## Batasan desain dan risiko

- Perubahan nomor WhatsApp harus berlaku konsisten pada seluruh CTA dan tombol Tanya.
- Perubahan template pesan tidak boleh merusak placeholder yang digunakan oleh LED.
- Kesalahan konfigurasi dapat menyebabkan pengunjung diarahkan ke nomor atau pesan yang salah.
- Perubahan konfigurasi harus memicu revalidasi atau pembaruan cache agar halaman publik tidak terus menggunakan nilai lama.
- Konfigurasi publik harus dipisahkan dari informasi internal yang tidak boleh diekspos.
- URL sematan eksternal harus divalidasi untuk mencegah penggunaan sumber yang tidak diizinkan.
- Kegagalan mengambil konfigurasi tidak boleh menyebabkan halaman publik mengalami error keseluruhan.

## Batasan implementasi

- Tidak menggunakan WhatsApp Business API.
- Tidak menyediakan sistem pengiriman pesan otomatis.
- Tidak menyediakan pengelolaan konten halaman Tentang Kami melalui konfigurasi SET.
- Tidak membuat konfigurasi terpisah untuk setiap halaman apabila nilainya merupakan konfigurasi global.
- Tidak menyimpan salinan konfigurasi WhatsApp di dalam modul LED atau komponen tombol Tanya.
