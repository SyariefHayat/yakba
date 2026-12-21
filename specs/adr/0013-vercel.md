# ADR-0013: Hosting and Deployment Platform

## Status

Diterima — 2026-12-21

## Konteks

- YAKBA menggunakan Next.js App Router dan Payload CMS yang terintegrasi dalam satu aplikasi Modular Monolith.
- Database PostgreSQL dan object storage dikelola secara terpisah melalui Supabase.
- Tahap awal pengembangan membutuhkan platform hosting yang mudah digunakan untuk menguji proses deployment, kompatibilitas aplikasi, performa, dan pola trafik.
- Penggunaan paket gratis perlu mempertimbangkan batas runtime, penggunaan resource, scheduled jobs, dan ketentuan penggunaan penyedia hosting.
- Kebutuhan dan paket hosting untuk produksi komersial belum ditetapkan.

## Keputusan

- Menggunakan **Vercel** sebagai platform hosting dan deployment YAKBA.
- Menggunakan paket **Vercel Hobby (Free)** untuk tahap pengembangan dan pengujian.
- Tahap pengujian mencakup:
  - Kompatibilitas Next.js dan Payload CMS.
  - Proses build dan deployment.
  - Performa aplikasi dan pola trafik.
  - Batas runtime dan resource Vercel Functions.
  - Scheduled jobs dan kebutuhan operasional lainnya.
  - Estimasi biaya infrastruktur.
- Database PostgreSQL tetap menggunakan Supabase sesuai ADR-0006.
- Object storage tetap menggunakan Supabase Storage sesuai ADR-0008.
- Sebelum digunakan untuk produksi komersial, paket hosting harus dievaluasi kembali dan disesuaikan dengan ketentuan penggunaan Vercel. Paket Hobby tidak digunakan untuk kebutuhan produksi komersial.
- Keputusan hosting produksi dapat ditetapkan melalui evaluasi lanjutan berdasarkan hasil pengujian dan kebutuhan operasional.

## Konsekuensi

- (+) Deployment Next.js dapat dilakukan secara langsung melalui integrasi repository.
- (+) Tahap pengujian dapat dimulai tanpa biaya paket hosting.
- (+) Infrastruktur aplikasi, database, dan object storage memiliki batas tanggung jawab yang jelas.
- (+) Hasil pengujian dapat menjadi dasar pemilihan paket hosting produksi.
- (−) Paket Hobby memiliki batas penggunaan dan tidak ditujukan untuk produksi komersial.
- (−) Batas runtime dan scheduled jobs perlu diperhatikan selama pengujian.
- (−) Migrasi ke paket atau platform lain mungkin memerlukan penyesuaian konfigurasi deployment.
