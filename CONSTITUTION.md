# Constitution — YAKBA Learning Center

Constitution ini menetapkan prinsip lintas sistem untuk YAKBA Learning Center. Ketentuan domain yang lebih rinci tetap berada pada dokumen requirements dan design modul, sedangkan pilihan teknologi dan keputusan implementasi mengikuti ADR yang berlaku.

## 1. Prinsip Arsitektur dan Kepemilikan Modul

### CON-01 — Batas Modul

- Sistem dikembangkan sebagai monorepo dengan arsitektur Modular Monolith sesuai ADR-0001 dan ADR-0002.
- Setiap modul menjadi pemilik aturan bisnis dalam cakupannya. Modul lain menggunakan layanan atau antarmuka modul pemilik, bukan mengubah data domain secara langsung.
- Pemisahan lapisan diterapkan secara pragmatis sesuai ADR-0003. Lapisan domain dan aplikasi tidak boleh bergantung langsung pada detail framework atau provider.
- Perubahan yang memindahkan tanggung jawab lintas modul harus ditinjau dan didokumentasikan.

### CON-02 — CMS Tidak Melewati Aturan Domain

- Payload CMS menyediakan antarmuka administrasi, koleksi yang dimilikinya, dan autentikasi administrator.
- Payload hook, Local API, maupun operasi admin tidak boleh melewati validasi serta aturan bisnis modul pemilik.
- CMS meneruskan operasi domain ke layanan modul terkait.

### CON-03 — Sumber Kebutuhan

- Dokumen `requirements.md` per modul menjadi acuan kebutuhan dan acceptance criteria untuk cakupan modul tersebut.
- Dokumen `design.md` menjelaskan rancangan turunan dari kebutuhan dan keputusan ADR.
- RTM mencatat hubungan requirement, desain, dan acceptance criteria. Perubahan requirement harus ditinjau terhadap RTM dan kriteria penerimaan terkait.

## 2. Prinsip Data dan Privasi

### CON-04 — Minimisasi Data Pribadi

- Sistem hanya mengumpulkan data pribadi yang diperlukan untuk menerima dan menindaklanjuti lead.
- Data lead tidak boleh dikirim ke browser melalui jalur selain yang dibutuhkan untuk alur pengguna dan tidak boleh dicatat berlebihan pada log.
- Metrik pengunjung disimpan secara agregat dan tidak boleh memuat identitas pribadi pengunjung anonim.
- Secret, kredensial, token, dan data pribadi yang tidak diperlukan tidak boleh dimasukkan ke log.

### CON-05 — Persetujuan dan Bukti

- Persetujuan pengolahan data untuk lead harus diberikan secara eksplisit dan tidak boleh tercentang secara bawaan.
- Lead yang disimpan harus mempertahankan waktu dan versi teks persetujuan yang disetujui.
- Versi teks persetujuan yang telah digunakan sebagai bukti tidak boleh ditimpa sehingga isi historisnya hilang.
- Teks persetujuan dan kebijakan privasi dikelola sesuai tanggung jawab modul PRV.

### CON-06 — Retensi dan Penghapusan Lead

- Data lead disimpan paling lama 12 bulan sesuai kebutuhan modul LED dan PRV.
- Lead dapat dihapus permanen untuk menindaklanjuti permintaan penghapusan data yang sah.
- Penghapusan lead tidak boleh menghapus metrik historis agregat yang tidak mengandung identitas pribadi.
- Backup yang mengandung data pribadi harus mengikuti kebijakan retensi dan perlindungan data pribadi.

### CON-07 — Kebenaran Konteks Lead

- Lead wajib mempertahankan snapshot nama program atau produk saat dikirim agar perubahan konten berikutnya tidak mengubah konteks historis.
- Unit pengelola lead ditentukan server berdasarkan program yang dipilih; lead produk menggunakan unit YAKBA sesuai requirement LED.
- Pengunjung tidak boleh menentukan atau mengganti nilai unit pengelola.

## 3. Prinsip Integritas Data dan Database

### CON-08 — Kepemilikan Skema dan Migration

- PostgreSQL terkelola Supabase menjadi database utama; pemilihan PostgreSQL, Supabase, dan Drizzle mengikuti ADR-0005 sampai ADR-0007.
- Payload mengelola skema dan migration untuk koleksi serta tabel internal Payload.
- Drizzle dan Drizzle Kit mengelola skema dan migration tabel aplikasi di luar kepemilikan Payload.
- Tabel yang sama tidak boleh dikelola oleh Payload dan Drizzle sekaligus.
- Migration disimpan dalam version control. Migration yang sudah diterapkan pada lingkungan bersama tidak boleh diedit; buat migration baru.
- Migration harus diuji pada lingkungan non-produksi sebelum diterapkan pada lingkungan operasional.

### CON-09 — Integritas Lead dan Metrik

- `client_uuid` pada lead harus unik dan digunakan untuk mencegah duplikasi saat retry atau pengiriman ulang.
- Lead tidak boleh tersimpan tanpa nama, tanpa minimal satu kontak yang valid, atau tanpa bukti persetujuan yang diwajibkan.
- Pembuatan lead dan peningkatan counter `lead_created` harus berhasil atau gagal sebagai satu transaksi sesuai acceptance criteria ANL.
- Constraint database harus menjaga integritas penting yang dapat dinyatakan di skema; validasi aplikasi tetap dilakukan di sisi server.
- Tidak boleh dibuat foreign key lintas koleksi/tabel yang berbeda pemilik skema tanpa rancangan dan keputusan yang eksplisit.

## 4. Prinsip Keamanan, Akses, dan Anti-Spam

### CON-10 — Otorisasi di Sisi Server

- Semua operasi administratif wajib memeriksa autentikasi dan otorisasi di sisi server.
- Menyembunyikan menu, tombol, atau elemen UI bukan mekanisme otorisasi.
- Data lead hanya dapat dibaca atau diubah oleh administrator yang memiliki sesi dan hak akses yang valid.
- Koneksi PostgreSQL hanya dilakukan dari sisi server; kredensial database tidak boleh dikirim ke browser.
- RLS dan role database harus dikonfigurasi serta diuji sesuai pola koneksi Payload dan Drizzle. Jangan menganggap suatu kontrol aktif tanpa verifikasi konfigurasi.

### CON-11 — Autentikasi Administrator

- Payload Auth mengelola identitas, login, dan sesi administrator sesuai ADR-0011.
- Registrasi administrator publik tidak boleh tersedia.
- Sistem tidak boleh menambahkan sistem login administrator kedua tanpa keputusan arsitektur baru.
- Pengaturan sesi, cookie, proteksi CSRF, dan pembatasan percobaan login harus mengikuti konfigurasi Payload dan kontrol aplikasi yang telah diverifikasi.

### CON-12 — Perlindungan Form Lead

- Form lead menggunakan honeypot yang diperiksa di sisi server sesuai ADR-0012.
- Endpoint lead menggunakan Vercel WAF Rate Limiting sesuai ADR-0014: batas awal 10 request per IP per 10 menit, fixed window, dengan HTTP 429 ketika batas tercapai.
- Aturan WAF hanya berlaku untuk POST endpoint lead; rate limiting endpoint lain memerlukan keputusan tersendiri.
- Form tidak boleh mewajibkan CAPTCHA.
- Idempotensi tetap dijamin database dan tidak boleh bergantung pada memori lokal proses serverless.

### CON-13 — Pengelolaan Secret

- Secret disimpan di pengelola secret platform atau environment lokal yang tidak dilacak Git.
- Secret harus dipisahkan antarlingkungan dan hanya diberikan kepada proses serta orang yang membutuhkannya.
- Nilai rahasia tidak boleh masuk repository, bundle client, respons publik, atau log.
- Secret yang terpapar harus dirotasi dan insiden kebocoran ditinjau.
- Variabel `NEXT_PUBLIC_*` hanya boleh berisi nilai yang aman untuk diketahui publik.

## 5. Prinsip Konten, Media, dan Integrasi

### CON-14 — Kepemilikan Media

- Supabase Storage menjadi object storage sesuai ADR-0008.
- Metadata file dikelola sesuai kepemilikan koleksi Payload; file tidak disimpan sebagai binary dalam tabel PostgreSQL aplikasi.
- Jenis dan ukuran file harus divalidasi di sisi server berdasarkan batas yang ditetapkan implementasi.
- Bucket publik dan privat harus dipilih sesuai tujuan akses. File yang tidak ditujukan untuk umum tidak boleh dipublikasikan melalui bucket publik.

### CON-15 — Batas Transaksi Publik

- Pemesanan program dan produk dimulai melalui form lead dan komunikasi manual melalui WhatsApp.
- Sistem tidak menyediakan keranjang belanja, checkout, atau pembayaran daring dalam cakupan saat ini.
- Pengalihan WhatsApp menggunakan tautan dengan pesan terisi; WhatsApp Business API tidak digunakan dalam cakupan saat ini.
- Tombol Tanya umum tidak membuat lead.

## 6. Prinsip Kualitas dan Operasi

### CON-16 — Pengujian Terlacak ke Requirement

- Pengujian fitur harus merujuk satu atau lebih ID `REQ-*` dan acceptance criteria yang relevan.
- Pengujian tanpa hubungan langsung ke requirement harus memiliki alasan yang jelas.
- Perubahan requirement, aturan domain, migration, atau keputusan arsitektur harus memicu peninjauan atas pengujian terkait.

### CON-17 — Kegagalan dan Pemulihan

- Kegagalan penyimpanan lead tidak boleh mencegah pengunjung melanjutkan komunikasi melalui WhatsApp.
- Perubahan skema, proses retensi, backup, dan restore harus diuji pada lingkungan aman sebelum digunakan untuk data operasional.
- Backup database dan backup file Supabase Storage adalah cakupan pemulihan yang berbeda dan harus direncanakan serta diverifikasi secara terpisah.
- Target RPO, RTO, ketersediaan, dan retensi backup belum dianggap final sampai disetujui dan didukung prosedur serta hasil uji.

### CON-18 — Status Keputusan dan Lingkungan

- Vercel Hobby digunakan untuk pengembangan dan pengujian sesuai ADR-0013, bukan untuk produksi komersial.
- Hosting dan paket produksi, CI/CD, scheduler, monitoring, backup, serta kebijakan rate limiting endpoint event tetap terbuka sampai diputuskan.
- Usulan atau hal yang belum diputuskan harus diberi label yang jelas dan tidak boleh ditulis seolah sudah diterapkan.

## 7. Tata Kelola Constitution

1. Constitution berlaku untuk seluruh bagian sistem dan seluruh pihak yang mengubah requirement, desain, kode, konfigurasi, atau data.
2. Penyimpangan dari prinsip yang sudah disetujui harus dicatat melalui ADR dengan alasan, konsekuensi, dan cakupan yang jelas.
3. Perubahan Constitution harus ditinjau, disimpan dalam version control, dan diselaraskan dengan dokumen requirements, design, RTM, serta ADR terkait.
4. Konflik antara Constitution, requirement, design, ADR, dan implementasi harus dicatat lalu diselesaikan secara eksplisit. ADR tidak mengubah kebutuhan bisnis tanpa perubahan requirement yang sesuai.
5. Rancangan yang berdampak pada kebijakan bisnis, privasi, retensi data, biaya, atau operasi harus disetujui pemilik sebelum digunakan secara operasional.
