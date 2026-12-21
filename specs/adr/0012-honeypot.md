# ADR-0012: Honeypot Anti-Spam Strategy

## Status

Diterima — 2026-12-21

## Konteks

- YAKBA menyediakan formulir lead untuk mengumpulkan informasi calon pelanggan sebelum mengarahkan pengguna ke WhatsApp.
- Formulir lead berpotensi menerima pengiriman otomatis oleh bot.
- Perlindungan spam perlu diterapkan tanpa menambah hambatan bagi pengunjung.
- Sistem menggunakan Next.js sebagai aplikasi web dan modul LED sebagai pemilik proses pengiriman lead.
- YAKBA membutuhkan mekanisme anti-spam yang sederhana, mudah dikelola, dan tidak bergantung pada layanan pihak ketiga.

## Keputusan

- Menggunakan teknik honeypot sebagai mekanisme deteksi spam pada formulir lead.
- Menambahkan field honeypot khusus yang tidak terlihat dan tidak dapat diisi melalui interaksi normal pengguna.
- Memastikan field honeypot tetap dikirim bersama request formulir agar dapat diperiksa oleh server.
- Melakukan pemeriksaan honeypot di sisi server sebelum lead diproses dan disimpan.
- Menolak pemrosesan lead apabila field honeypot terisi.
- Tidak menyimpan nilai field honeypot sebagai bagian dari data lead.
- Tidak menggunakan CAPTCHA, Cloudflare Turnstile, atau layanan deteksi bot pihak ketiga.

## Konsekuensi

- (+) Tidak menambah langkah atau interaksi bagi pengunjung.
- (+) Implementasi sederhana dan mudah dikelola.
- (+) Tidak memerlukan layanan eksternal atau biaya tambahan.
- (+) Pemeriksaan dilakukan di server sehingga tidak bergantung pada validasi client.
- (−) Bot yang memahami struktur formulir dapat melewati honeypot.
- (−) Honeypot tidak menjamin seluruh pengiriman spam dapat dideteksi.
- (−) Implementasi field perlu memperhatikan aksesibilitas dan autofill agar pengguna normal tidak mengisinya secara tidak sengaja.
