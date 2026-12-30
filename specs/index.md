# Peta Dokumen Requirements

Dokumen ini menavigasikan kebutuhan dan desain per modul YAKBA Learning Center. File modul menjadi acuan kebutuhan dan desain untuk cakupannya.

## Dokumen lintas sistem

- [Architecture](../ARCHITECTURE.MD) — gambaran arsitektur sistem di root repository.
- [Constitution](../CONSTITUTION.md) — prinsip lintas sistem yang harus diikuti requirement, desain, dan implementasi.
- [Architecture Decision Records](adr/) — keputusan arsitektur dan statusnya.
- [Database](database.md) — kepemilikan data, migration, koneksi, dan retensi.
- [Security](security.md) — kontrol keamanan lintas modul dan pekerjaan keamanan terbuka.
- [Infrastructure](infrastructure.md) — lingkungan, deployment, backup, dan operasi.
- [RTM](traceability/rtm.md) — keterlacakan requirement ke acceptance criteria dan desain modul.

ADR terbaru menetapkan honeypot anti-spam ([ADR-0012](adr/0012-honeypot.md)), Vercel untuk pengembangan/pengujian ([ADR-0013](adr/0013-vercel.md)), Vercel WAF untuk rate limiting endpoint lead ([ADR-0014](adr/0014-vercel-waf-rate-limitting.md)), dan Gmail SMTP untuk formulir Kontak ([ADR-0017](adr/0017-gmail-smtp-contact-form.md)). Hosting produksi masih perlu dievaluasi.

## Modul

| Modul                 | Requirements + acceptance criteria                                  | Desain                                                  |
| --------------------- | ------------------------------------------------------------------- | ------------------------------------------------------- |
| Analytics (ANL)       | [requirements.md](modules/analytics/requirements.md)   | [design.md](modules/analytics/design.md)   |
| Authentication (AUTH) | [requirements.md](modules/auth/requirements.md)        | [design.md](modules/auth/design.md)        |
| Category (CAT)        | [requirements.md](modules/category/requirements.md)    | [design.md](modules/category/design.md)    |
| CMS                   | [requirements.md](modules/cms/requirements.md)         | [design.md](modules/cms/design.md)         |
| Lead (LED/LDA)        | [requirements.md](modules/lead/requirements.md)        | [design.md](modules/lead/design.md)        |
| Privacy (PRV)         | [requirements.md](modules/privacy/requirements.md)     | [design.md](modules/privacy/design.md)     |
| Program (PRG)         | [requirements.md](modules/program/requirements.md)     | [design.md](modules/program/design.md)     |
| Settings (SET)        | [requirements.md](modules/settings/requirements.md)    | [design.md](modules/settings/design.md)    |
| Testimonial (TST)     | [requirements.md](modules/testimonial/requirements.md) | [design.md](modules/testimonial/design.md) |

AUTH mengatur autentikasi dan otorisasi administrator melalui Payload Auth. CMS mengelola konten serta admin panel; Program dan Category mengatur katalog program dan produk; Testimonial mengelola testimoni publik. Lead (LED) mencakup pengumpulan dan pengelolaan lead, sedangkan LDA adalah kelompok requirement pengelolaan lead admin di dokumen yang sama. Privacy (PRV) mengatur kebijakan privasi, persetujuan, dan permintaan terkait data. Analytics (ANL) mencatat metrik agregat tanpa identitas pribadi. Settings (SET) mengelola konfigurasi situs yang digunakan oleh modul publik dan lead. Modul lain dapat ditambahkan pada peta ini saat dokumennya tersedia.

## Catatan pemeliharaan

- Acceptance criteria berada di file `requirements.md` masing-masing modul.
- RTM mencatat keterlacakan yang tersedia saat ini; requirement yang belum memiliki pasangan acceptance criteria ditandai di sana.
- Keputusan arsitektur baru dicatat sebagai ADR; keputusan yang digantikan tetap disimpan dengan status yang sesuai.
