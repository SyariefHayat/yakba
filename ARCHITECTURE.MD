# Architecture Overview — YAKBA Learning Center

Dokumen ini merangkum struktur repository, komponen utama, alur data, penyimpanan, integrasi, keamanan, dan keputusan arsitektur YAKBA Learning Center. Dokumen bersifat _living document_ dan diperbarui saat implementasi atau keputusan teknis berubah.

Sumber kebutuhan dan desain aktif berada pada `specs/modules/`; prinsip lintas sistem berada pada `CONSTITUTION.md`; keputusan arsitektur berada pada `specs/adr/`. Jika terjadi konflik, requirement aktif menjadi sumber kebutuhan modul, Constitution mengatur prinsip lintas sistem, dan ADR menjadi sumber keputusan arsitektur. Konflik harus diselesaikan secara eksplisit.

## 1. Project Structure

```text
[Project Root]/
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── (public)/                # Halaman publik YAKBA
│   │   │   ├── tentang-kami/        # Statis; konten tetap di kode
│   │   │   ├── program/             # /program dan /program/[slug]
│   │   │   ├── quran-fun-academy/   # Halaman sub-brand QFA
│   │   │   ├── produk/
│   │   │   ├── kontak/
│   │   │   └── kebijakan-privasi/
│   │   ├── (payload)/                # Admin Panel dan rute internal Payload
│   │   ├── api/v1/                   # leads, events, admin/*, internal/jobs/*
│   │   └── health/                   # Health check
│   ├── components/                  # Komponen bersama lintas fitur
│   │   └── ui/                      # Komponen shadcn/ui
│   ├── modules/                     # Kode domain per kapabilitas bisnis
│   ├── lib/                         # Utilitas dan konfigurasi bersama
│   └── payload.config.ts
├── public/                          # Aset statis dan identitas QFA
├── drizzle/                         # Schema dan migration tabel aplikasi
├── specs/
│   ├── adr/                         # Architecture Decision Records
│   ├── modules/                     # requirements.md dan design.md per modul
│   ├── traceability/rtm.md
│   ├── database.md
│   ├── security.md
│   ├── infrastructure.md
│   └── index.md
├── tests/                           # Pengujian lintas modul
├── README.md
├── ARCHITECTURE.MD                  # Gambaran arsitektur dan batas sistem
├── CONSTITUTION.md                 # Prinsip wajib lintas sistem
└── package.json
```

Struktur tersebut adalah struktur target/logis dan dapat berubah mengikuti implementasi. Repository saat ini berisi dokumentasi; direktori aplikasi dan konfigurasi runtime belum tersedia.

YAKBA menggunakan **Monorepo** dan **Modular Monolith**. Modul dipisahkan berdasarkan kapabilitas bisnis tetapi berjalan dalam satu aplikasi Next.js dan satu deployment. Layer diterapkan pragmatis sesuai kebutuhan modul, mengikuti ADR-0001 sampai ADR-0003.

## 2. High-Level System Diagram

```mermaid
flowchart TB
    VISITOR["Pengunjung"] --> CDN["HTTPS / CDN"] --> APP
    ADMIN["Administrator"] --> APP
    subgraph APP["Next.js Modular Monolith"]
        PUB["Halaman publik"] --> MOD["Modul domain"]
        PAY["Payload CMS / Admin Panel"] --> MOD
        API["API Route Handlers"] --> MOD
    end
    MOD -->|"Drizzle: tabel aplikasi"| DB[("Supabase PostgreSQL")]
    PAY -->|"Payload: koleksi dan tabel internal"| DB
    PAY --> STORAGE[("Supabase Storage")]
    VISITOR -.->|"tautan pesan terisi"| WA["WhatsApp"]
    SCHED["Scheduler terautentikasi"] --> API
```

- Browser tidak mengakses PostgreSQL secara langsung.
- Payload mengelola Admin Panel, autentikasi administrator, dan koleksi yang menjadi tanggung jawabnya.
- Drizzle mengelola tabel aplikasi di luar kepemilikan Payload; kedua migration system tidak boleh mengelola tabel yang sama.
- WhatsApp dibuka melalui tautan dengan pesan terisi. WhatsApp Business API tidak digunakan.

## 3. Core Components

### 3.1. Public Website

Next.js App Router menyediakan halaman Beranda, Tentang Kami, Program, Produk, Testimoni, Kontak, Kebijakan Privasi, dan QFA. Website dirancang mobile-first. Komponen lintas fitur berada di `src/components/`, sedangkan komponen UI shadcn/ui berada di `src/components/ui/`. CTA program/produk membuka form lead; tombol Tanya membuka WhatsApp tanpa membuat lead. Konten publik yang sesuai dapat di-cache dan direvalidasi setelah perubahan CMS.

### 3.2. Admin Panel

Payload CMS terintegrasi dalam aplikasi Next.js dan menyediakan pengelolaan konten, media, konfigurasi, lead, dan metrik. Administrator menggunakan Payload Auth dan Payload Access Control. Tidak ada registrasi administrator publik atau sistem login admin kedua (ADR-0010 dan ADR-0011).

### 3.3. Application Modules

| Modul | Tanggung jawab                                          | Persistensi utama |
| ----- | ------------------------------------------------------- | ----------------- |
| AUTH  | Batas kebijakan autentikasi dan otorisasi administrator | Payload Auth      |
| CMS   | Admin Panel dan integrasi layanan domain                | Payload           |
| PRG   | Program, status, harga, urutan, dan unit pengelola      | Payload           |
| CAT   | Produk dan kategori produk                              | Payload           |
| TST   | Testimoni dan aturan publikasi                          | Payload           |
| LED   | Form dan pengelolaan lead, ekspor, penghapusan, retensi | Drizzle           |
| ANL   | Counter agregat dan ringkasan metrik                    | Drizzle           |
| PRV   | Kebijakan privasi dan persetujuan berversi              | Payload           |
| SET   | Konfigurasi situs dan WhatsApp                          | Payload           |

`PUB` adalah lapisan presentasi, `INQ` adalah interaksi tombol Tanya, dan `LDA` adalah kapabilitas pengelolaan lead dalam LED; ketiganya bukan modul domain mandiri. QFA adalah unit pengelola program, bukan aplikasi terpisah. Rincian tanggung jawab ada di dokumen requirements dan design masing-masing modul.

## 4. Data Stores

### 4.1. Primary Database

**Name:** Supabase Managed PostgreSQL. **Purpose:** menyimpan koleksi Payload dan tabel aplikasi.

| Data                                                   | Pemilik       | Pengelola skema |
| ------------------------------------------------------ | ------------- | --------------- |
| Program, produk, kategori, testimoni                   | PRG, CAT, TST | Payload         |
| Kebijakan privasi, teks persetujuan, konfigurasi situs | PRV, SET      | Payload         |
| Identitas administrator dan metadata media             | AUTH, CMS     | Payload         |
| Lead dan snapshot target                               | LED           | Drizzle         |
| Counter metrik agregat                                 | ANL           | Drizzle         |
| Log job retensi, bila diterapkan                       | LED           | Drizzle         |

Payload mengelola migration koleksi dan tabel internalnya; Drizzle Kit mengelola migration tabel aplikasi lainnya. Migration yang sudah diterapkan pada lingkungan bersama tidak diedit. Koneksi hanya dari server; detail schema, role, RLS, dan backup dijelaskan dalam [specs/database.md](specs/database.md).

### 4.2. Object Storage

Supabase Storage menyimpan media. PostgreSQL menyimpan metadata atau referensi, bukan binary file. Integrasi Payload, batas unggah, serta kebijakan bucket publik/privat perlu dikonfirmasi saat implementasi.

### 4.3. Application Cache

Next.js Cache/CDN dapat menyajikan program, produk, testimoni, dan konfigurasi publik. Perubahan CMS memicu revalidasi halaman/data terkait melalui mekanisme terautentikasi. Durasi dan strategi invalidasi final belum ditetapkan; lihat [specs/infrastructure.md](specs/infrastructure.md).

## 5. External Integrations / APIs

| Service / tool      | Tujuan                              | Integrasi                                                     |
| ------------------- | ----------------------------------- | ------------------------------------------------------------- |
| Supabase PostgreSQL | Database utama                      | Koneksi PostgreSQL sisi server                                |
| Supabase Storage    | Media                               | Integrasi aplikasi/Payload                                    |
| Payload CMS/Auth    | Admin dan autentikasi administrator | Terintegrasi dengan Next.js                                   |
| Drizzle ORM/Kit     | Tabel aplikasi dan migration        | Akses server-side                                             |
| Zod                 | Validasi input                      | Klien untuk pengalaman pengguna; server sebagai kontrol utama |
| Vercel WAF          | Rate limit endpoint lead            | 10 request/IP/10 menit, fixed window, HTTP 429 (ADR-0014)     |
| WhatsApp            | Percakapan                          | Tautan pesan terisi; tanpa pengiriman API                     |
| Gmail SMTP          | Formulir Kontak                     | Pengiriman email dari server dengan Google App Password (ADR-0017) |
| Google Maps         | Lokasi YAKBA                        | URL sematan yang dimuat secara lazy                           |

API menggunakan namespace `/api/v1`; validasi dan otorisasi dilakukan di server. Lead memakai `client_uuid` unik untuk idempotensi. API contract OpenAPI 3.1 direncanakan tetapi belum tersedia.

| Endpoint                               | Modul  | Akses                    | Tujuan                                           |
| -------------------------------------- | ------ | ------------------------ | ------------------------------------------------ |
| `POST /api/v1/leads`                   | LED    | Publik, dibatasi WAF     | Simpan lead secara idempoten                     |
| `POST /api/v1/contact`                 | SET    | Publik                   | Kirim pesan formulir Kontak melalui Gmail SMTP   |
| `POST /api/v1/events`                  | ANL    | Publik                   | Catat event agregat; rate limit belum diputuskan |
| `GET /api/v1/admin/leads`              | LED    | Admin                    | Daftar dan filter lead                           |
| `GET /api/v1/admin/leads/export`       | LED    | Admin                    | Ekspor CSV sesuai filter                         |
| `DELETE /api/v1/admin/leads/{id}`      | LED    | Admin                    | Hapus lead permanen                              |
| `GET /api/v1/admin/metrics/monthly`    | ANL    | Admin                    | Ringkasan metrik bulanan                         |
| `POST /api/v1/internal/jobs/retention` | LED    | Scheduler terautentikasi | Jalankan retensi lead                            |
| `GET /health`                          | Sistem | Publik                   | Health check                                     |

Endpoint di atas adalah rancangan. Daftar dan skema final akan ditetapkan bersama kontrak API.

## 6. Deployment & Infrastructure

- Aplikasi dirancang sebagai satu deployment Next.js dengan Payload CMS.
- Vercel Hobby digunakan untuk pengembangan dan pengujian sesuai ADR-0013; paket Hobby tidak digunakan untuk produksi komersial.
- Hosting/paket produksi, CI/CD, scheduler, monitoring, dan anggaran produksi belum final.
- Development, preview, dan production harus memakai data serta secret yang terpisah.
- Secret disimpan di environment atau secret manager dan tidak dimasukkan ke repository.
- Pipeline yang direncanakan menjalankan pemeriksaan kode, pengujian, build, migration yang sesuai pemilik skema, deployment, dan health check.
- Backup PostgreSQL dan media Storage memiliki cakupan terpisah. Strategi dan target RPO/RTO belum final.

Rincian variabel lingkungan, cache, job, backup, deployment, dan operasi ada di [specs/infrastructure.md](specs/infrastructure.md).

## 7. Security Considerations

- Payload Auth mengelola identitas dan sesi administrator. Registrasi admin publik tidak tersedia.
- Setiap operasi administratif memeriksa sesi dan otorisasi di server; kontrol UI saja tidak cukup.
- Kredensial database dan storage tidak boleh dikirim ke browser atau dicatat di log.
- Data lead hanya dapat diakses administrator berwenang. Input publik divalidasi di server.
- Form lead menggunakan honeypot (ADR-0012) dan Vercel WAF rate limit (ADR-0014); CAPTCHA tidak diwajibkan.
- Persetujuan lead harus eksplisit dan versi teks serta waktu persetujuan disimpan.
- Lead dihapus setelah 12 bulan atau untuk memenuhi permintaan penghapusan yang sah. Metrik agregat tidak menyimpan identitas pribadi.
- Nilai final sesi, CSRF, role/RLS database, serta kebijakan bucket harus diuji sebelum production.

Detail kontrol lintas sistem ada di [specs/security.md](specs/security.md).

## 8. Development & Testing Environment

Repository saat ini berisi dokumentasi; kode aplikasi, dependency manifest, konfigurasi Vercel, dan pipeline belum tersedia untuk diperiksa. Lingkungan implementasi harus memisahkan database dan secret development dari production.

Pengujian minimum mencakup aturan dan validasi modul, migration/constraint database, idempotensi lead, honeypot dan rate limit WAF, akses admin, upload media, cache/revalidasi, retensi, alur publik di ponsel, performa, dan restore. Hubungkan pengujian requirement ke ID `REQ-*` serta acceptance criteria di RTM. Framework pengujian final belum dipilih.

## 9. Future Considerations / Roadmap

Prioritas berikutnya: finalisasi schema dan API contract, fondasi aplikasi, CMS dan halaman publik, lead/WhatsApp, metrik serta administrasi lead, retensi, pengujian, lalu evaluasi rilis produksi.

Keputusan terbuka meliputi hosting dan paket produksi, paket Supabase, batas schema/role Payload dan Drizzle, integrasi storage, backup/restore, monitoring, cache/revalidasi, teks privasi final, serta kebutuhan autentikasi pengguna publik. Rate limit endpoint event juga belum diputuskan. Microservices bukan target awal.

## 10. Architecture Decisions

Keputusan aktif meliputi Monorepo (ADR-0001), Modular Monolith (ADR-0002), pemisahan layer berbasis fitur (ADR-0003), PostgreSQL/Supabase/Drizzle (ADR-0005–0007), Supabase Storage (ADR-0008), Payload CMS/Auth (ADR-0010/0011), honeypot (ADR-0012), Vercel pengembangan/pengujian (ADR-0013), dan Vercel WAF rate limit lead (ADR-0014). ADR-0009 telah digantikan ADR-0011.

Rincian status dan konteks ada pada [specs/adr/](specs/adr/).
