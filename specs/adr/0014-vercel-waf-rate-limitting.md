# ADR-0014: Rate Limiting Strategy

## Status

Diterima — 2026-12-21

## Konteks

- YAKBA menggunakan Vercel sebagai platform hosting dan deployment sesuai ADR-0013.
- Formulir lead merupakan endpoint publik yang berpotensi menerima request berulang atau penyalahgunaan.
- Honeypot telah ditetapkan sebagai mekanisme deteksi spam melalui ADR-0012, tetapi tidak membatasi jumlah request.
- Rate limiting diperlukan untuk membatasi frekuensi request sebelum mencapai aplikasi dan mengurangi beban pemrosesan endpoint lead.
- Aplikasi berjalan pada lingkungan serverless sehingga counter berbasis memori aplikasi tidak dapat diandalkan sebagai mekanisme pembatasan bersama.
- Alternatif yang dievaluasi:
  - Vercel WAF: terintegrasi dengan platform hosting dan tidak memerlukan layanan tambahan.
  - Cloudflare WAF: menyediakan proteksi edge, tetapi menambahkan lapisan infrastruktur.
  - Arcjet: menyediakan rate limiting melalui SDK aplikasi, tetapi menambahkan dependensi layanan.
  - Upstash Redis: menyediakan counter terdistribusi dan pilihan algoritma lebih beragam, tetapi membutuhkan layanan Redis tambahan.
  - Database counter: dapat menggunakan PostgreSQL yang tersedia, tetapi menambah operasi database pada setiap request.

## Keputusan

- Menggunakan **Vercel WAF Rate Limiting** sebagai mekanisme rate limiting YAKBA.
- Menerapkan rate limiting khusus pada endpoint pengiriman formulir lead.
- Menggunakan konfigurasi awal:
  - Counting key: IP address.
  - Request limit: 10 request.
  - Time window: 10 menit.
  - Algorithm: Fixed Window.
  - Response ketika batas terlampaui: HTTP 429 Too Many Requests.
- Aturan harus mencocokkan endpoint pengiriman lead dan metode HTTP POST agar tidak membatasi halaman publik atau endpoint lain.
- Menggunakan satu aturan rate limiting pada project Vercel selama menggunakan paket Hobby.
- Pemantauan request yang dibatasi dilakukan melalui Vercel Firewall Traffic.
- Tidak menambahkan Caddy, NGINX, Redis, atau tabel counter rate limiting di PostgreSQL untuk kebutuhan awal.
- Jika kebutuhan rate limiting berkembang melampaui kemampuan paket atau konfigurasi Vercel, strategi ini dievaluasi kembali melalui keputusan arsitektur terpisah.

## Konsekuensi

- (+) Rate limiting diterapkan sebelum request mencapai aplikasi Next.js.
- (+) Tidak memerlukan infrastruktur tambahan atau penyimpanan counter sendiri.
- (+) Konfigurasi dapat dikelola melalui Vercel Firewall tanpa perubahan kode aplikasi.
- (+) Mengurangi request berulang yang mencapai endpoint pengiriman lead.
- (+) Konfigurasi sesuai dengan batas kemampuan rate limiting Vercel Hobby.
- (−) Counter dihitung per region sehingga batas agregat dapat terlampaui ketika request tersebar di beberapa region.
- (−) IP address dapat digunakan bersama oleh beberapa pengunjung, sehingga pengguna dalam jaringan yang sama berpotensi terkena pembatasan bersama.
- (−) Penggunaan fixed window memungkinkan request kembali dilakukan setelah jendela waktu berakhir.
- (−) Paket Hobby hanya menyediakan satu aturan rate limiting per project.
- (−) Penggunaan fitur rate limiting mengikuti ketentuan kuota dan biaya Vercel.
- (−) Rate limiting tidak menggantikan honeypot dan tidak dapat memastikan bahwa request berasal dari manusia.
