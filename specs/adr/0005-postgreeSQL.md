# ADR-0005: PostgreSQL Database Management System

## Status

Diterima — 2026-12-21

## Konteks

- Proyek YAKBA menggunakan Relational Database Model untuk mengelola entitas bisnis yang saling berhubungan.
- Sistem membutuhkan DBMS yang mendukung integritas data, transaksi, query relasional, serta agregasi untuk kebutuhan dashboard dan pelaporan.
- PostgreSQL dan MySQL merupakan kandidat DBMS yang dapat memenuhi kebutuhan tersebut.
- Keduanya mendukung relasi, foreign key, transaksi ACID, dan query kompleks, tetapi memiliki perbedaan dalam fleksibilitas tipe data, fitur, dan ekosistem.
- YAKBA direncanakan menggunakan managed database sehingga kemudahan instalasi dan administrasi database secara mandiri bukan faktor penentu utama.
- Pemilihan DBMS perlu mempertimbangkan kebutuhan teknis saat ini dan fleksibilitas pengembangan jangka panjang, tanpa mengunci pilihan penyedia layanan database.

## Keputusan

- Proyek YAKBA menggunakan **PostgreSQL** sebagai Database Management System (DBMS) utama.
- PostgreSQL dipilih karena mendukung kebutuhan relasional, integritas data, transaksi, query kompleks, dan agregasi yang dibutuhkan sistem.
- Dukungan JSONB dan ekosistem ekstensi PostgreSQL memberikan fleksibilitas tambahan untuk kebutuhan pengembangan mendatang.
- MySQL tetap dinilai sebagai alternatif yang layak, tetapi PostgreSQL dipilih karena menawarkan fleksibilitas teknis tambahan yang relevan dengan arah pengembangan sistem.
- Penggunaan fitur khusus PostgreSQL dilakukan sesuai kebutuhan dan tidak diwajibkan sejak awal pengembangan.
- Pemilihan managed database provider ditentukan melalui keputusan arsitektur terpisah.

## Konsekuensi

- (+) Mendukung kebutuhan relasional, integritas data, dan transaksi sistem.
- (+) Mendukung query kompleks dan agregasi untuk kebutuhan dashboard serta pelaporan.
- (+) Menyediakan fleksibilitas penyimpanan data semi-terstruktur melalui JSONB.
- (+) Memiliki ekosistem ekstensi yang mendukung pengembangan fitur tambahan.
- (+) Memberikan ruang pengembangan jangka panjang tanpa mengharuskan penggunaan fitur khusus sejak awal.
- (−) Penggunaan fitur khusus PostgreSQL dapat meningkatkan ketergantungan aplikasi terhadap DBMS tersebut.
- (−) Migrasi ke DBMS lain, seperti MySQL, dapat membutuhkan penyesuaian query, tipe data, dan struktur database.
- (−) Tim perlu memahami karakteristik PostgreSQL serta praktik pengelolaan database, meskipun administrasi infrastruktur ditangani oleh managed database provider.
- (−) Strategi backup, pemulihan, keamanan, dan pengelolaan akses tetap perlu ditentukan sesuai kemampuan managed database provider yang dipilih.
