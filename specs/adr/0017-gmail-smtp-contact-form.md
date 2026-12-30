# ADR-0017: Pengiriman Formulir Kontak melalui Gmail SMTP

## Status

Diterima — 2026-12-30

## Konteks

- Pengunjung perlu mengirim pesan dari formulir Kontak tanpa membuka aplikasi email atau WhatsApp.
- Email resmi YAKBA yang sudah digunakan situs adalah `yakbainstitut@gmail.com`.
- Aplikasi berjalan sebagai Next.js modular monolith dan dapat mengirim email dari Route Handler di sisi server.
- Kredensial pengiriman harus tetap berada di environment server sesuai CON-13.

## Keputusan

- Formulir Kontak mengirim pesan melalui Gmail SMTP dari akun `yakbainstitut@gmail.com` ke alamat yang sama.
- Pengiriman dilakukan di Route Handler sisi server menggunakan Nodemailer.
- Kredensial menggunakan Google App Password yang disimpan pada environment `GMAIL_APP_PASSWORD`; nilainya tidak disimpan dalam repository atau dikirim ke client.
- Isi email menggunakan teks biasa dan memuat topik, nama, alamat email pengunjung, serta pesan.
- Formulir tetap menampilkan kartu WhatsApp sebagai kanal kontak terpisah.

## Konsekuensi

- (+) Pengunjung dapat mengirim pesan langsung dari formulir tanpa aplikasi email lokal.
- (+) Secret SMTP tetap berada di sisi server.
- (+) Pengiriman pesan tidak bergantung pada browser pengunjung memiliki aplikasi email.
- (−) Pengiriman memerlukan Google App Password yang dikonfigurasi terpisah di setiap environment.
- (−) Jika Gmail menolak autentikasi atau koneksi SMTP gagal, formulir harus menampilkan kegagalan dan meminta pengunjung mencoba lagi.
- (−) Endpoint publik pengiriman email perlu ditinjau untuk perlindungan spam dan pembatasan laju sesuai kebijakan operasional.
