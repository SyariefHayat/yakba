# ADR-0016: Next.js Routing System

## Status

Diusulkan — 2026-12-22

## Konteks

- YAKBA menggunakan Next.js sebagai Web Application Framework berdasarkan ADR-0015.
- Next.js menyediakan dua sistem routing, yaitu App Router dan Pages Router.
- App Router merupakan sistem routing modern yang mendukung React Server Components, nested layouts, streaming, dan mekanisme rendering berbasis React modern.
- Pages Router merupakan sistem routing yang lebih lama dan masih didukung Next.js. Pages Router menyediakan SSR melalui `getServerSideProps` serta SSG melalui `getStaticProps`.
- YAKBA memiliki public website yang bersifat mobile-first dan read-heavy, sehingga membutuhkan pengelolaan rendering dan pengambilan data yang efisien.
- YAKBA juga memiliki dashboard administrator dengan kebutuhan layout dan navigasi yang terpisah dari public website.
- Payload CMS menggunakan Next.js App Router untuk Admin Panel sehingga penggunaan App Router memungkinkan integrasi CMS dalam aplikasi yang sama tanpa perlu mempertahankan dua sistem routing.
- App Router memiliki kompleksitas pembelajaran lebih tinggi karena memperkenalkan Server Components, Client Components, dan mekanisme caching yang berbeda dari Pages Router.

## Keputusan

- Menggunakan **App Router** sebagai sistem routing aplikasi YAKBA.
- Menggunakan App Router untuk public website dan integrasi Payload CMS.
- Tidak menggunakan Pages Router untuk pengembangan fitur baru YAKBA.

## Konsekuensi

- (+) Mendukung React Server Components sehingga pengambilan data dan rendering komponen dapat dilakukan di server tanpa mengirim seluruh logika komponen ke browser.
- (+) Mendukung nested layouts sehingga layout public website dan dashboard dapat dikelola secara terpisah dan digunakan kembali.
- (+) Menyediakan mekanisme loading, error handling, dan not-found pada tingkat route segment.
- (+) Mendukung streaming dan rendering bertahap untuk meningkatkan pengalaman pemuatan halaman.
- (+) Memiliki keselarasan langsung dengan sistem routing yang digunakan Payload Admin Panel.
- (+) Mengikuti pendekatan routing yang direkomendasikan Next.js untuk aplikasi baru.
- (−) Memiliki kurva pembelajaran lebih tinggi dibandingkan Pages Router karena pengembang harus memahami Server Components dan Client Components.
- (−) Membutuhkan pengelolaan batas server dan client yang cermat, terutama ketika menggunakan state, event handler, dan browser APIs.
- (−) Mekanisme caching dan revalidasi lebih kompleks serta memerlukan pemahaman khusus agar data tidak disajikan dengan kondisi yang tidak diharapkan.
- (−) Pola pengambilan data berbeda dari Pages Router yang menggunakan `getServerSideProps` dan `getStaticProps`.
- (−) Beberapa library atau pola React yang mengasumsikan seluruh komponen berjalan di client memerlukan penyesuaian sebelum digunakan dalam App Router.
