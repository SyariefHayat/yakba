# CAT — Design

> Rancangan teknis modul Product (CAT). Modul ini bertanggung jawab atas aturan bisnis, validasi, dan kepemilikan domain Product serta Product Category. Pengelolaan administratif dan persistensi konten menggunakan Payload CMS sesuai ADR-0010. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Tanggung jawab dan batas modul

CAT bertanggung jawab untuk:

- Mengelola data produk dan worksheet Yakba Store.
- Mengelola kategori produk.
- Menentukan aturan bisnis dan validasi data produk.
- Menentukan status aktif dan nonaktif produk.
- Menyediakan katalog produk untuk website publik.
- Menyediakan konteks produk bagi modul Lead.
- Mempertahankan identitas produk yang pernah digunakan dalam Lead historis.

CAT tidak bertanggung jawab untuk:

- Menyediakan antarmuka administratif CMS.
- Mengelola autentikasi administrator.
- Mengelola proses penyimpanan Lead.
- Mengelola konfigurasi WhatsApp dan template pesan.
- Menangani transaksi, checkout, atau pembayaran daring.
- Mengirimkan produk digital atau worksheet secara otomatis.

## Kolaborator

| Modul/Komponen      | Tanggung jawab                                                                                      |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| CMS                 | Menyediakan antarmuka administratif untuk pengelolaan Product dan Product Category melalui Payload. |
| AUTH                | Menentukan batas otorisasi aplikasi dan integrasinya dengan autentikasi administrator.              |
| LED                 | Menggunakan identitas dan konteks produk dalam proses pembuatan Lead.                               |
| ANL                 | Menerima peristiwa aktivitas produk yang relevan jika diperlukan.                                   |
| SET                 | Menyediakan konfigurasi WhatsApp dan template pesan untuk CTA pemesanan.                            |
| Payload CMS         | Mengelola koleksi dan persistensi data Product dan Product Category.                                |
| Next.js             | Menyajikan halaman katalog produk.                                                                  |
| Supabase PostgreSQL | Menyimpan data produk melalui mekanisme Payload.                                                    |
| Supabase Storage    | Menyimpan berkas gambar produk melalui integrasi media CMS.                                         |

## Data dan kepemilikan

### Entitas Product

Product merupakan entitas utama yang dikelola CAT.

Atribut yang dibutuhkan:

| Atribut        | Keterangan                                    |
| -------------- | --------------------------------------------- |
| `id`           | Identitas unik produk.                        |
| `name`         | Nama produk atau worksheet.                   |
| `slug`         | Identitas unik untuk URL detail produk.       |
| `product_type` | Jenis produk: fisik atau digital.              |
| `categories`   | Daftar kategori yang dipilih untuk katalog.    |
| `summary`      | Ringkasan singkat pada kartu katalog.          |
| `product_detail` | Keterangan jenis/barang, misalnya buku atau worksheet. |
| `description`  | Deskripsi produk.                             |
| `price_amount` | Nilai harga numerik dalam Rupiah.             |
| `gallery`      | Referensi media produk dengan urutan.         |
| `thumbnail`    | Gambar utama yang dipilih dari galeri.         |
| `sold_count`   | Jumlah unit terjual yang dicatat admin.       |
| `stock_available` | Jumlah stok tersedia untuk pemesanan.      |
| `reviews`      | Daftar ulasan pengunjung yang dimoderasi admin sebelum tampil publik. |
| `category`     | Referensi kategori produk, bersifat opsional. |
| `sort_order`   | Urutan penampilan produk.                     |
| `status`       | Status aktif atau nonaktif.                   |

Atribut teknis seperti timestamp dan metadata mengikuti konfigurasi koleksi Payload.

### Entitas Product Category

Product Category digunakan untuk mengelompokkan produk berdasarkan kategori sederhana.

Atribut yang dibutuhkan:

| Atribut      | Keterangan                  |
| ------------ | --------------------------- |
| `id`         | Identitas unik kategori.    |
| `name`       | Nama kategori.              |
| `sort_order` | Urutan penampilan kategori. |

Kategori bersifat opsional pada produk. Produk tetap dapat ditampilkan meskipun tidak memiliki kategori.

### Kepemilikan dan persistensi

- CAT memiliki aturan bisnis dan definisi domain Product serta Product Category.
- Payload mengelola koleksi dan persistensi kedua entitas tersebut.
- CMS menyediakan antarmuka untuk operasi administratif.
- Drizzle tidak mengelola ulang tabel yang menjadi tanggung jawab koleksi Product dan Product Category Payload.
- Modul lain tidak boleh mengubah tabel produk secara langsung.

## Aturan bisnis dan integritas

### Identitas dan informasi produk

- Setiap produk HARUS memiliki nama.
- Setiap produk HARUS memiliki slug unik.
- `product_type` hanya bernilai `physical` atau `digital`.
- Produk HARUS memiliki informasi harga.
- Produk dapat memiliki deskripsi dan galeri gambar yang dapat diurutkan.
- Produk dapat memiliki beberapa kategori dan wajib memiliki ringkasan untuk katalog.
- Jika galeri berisi gambar, thumbnail harus salah satu gambar di galeri; gambar pertama dipakai bila thumbnail belum dipilih.
- `sold_count` diubah administrator setelah penjualan dilakukan di luar sistem; sistem tidak melakukan checkout atau menghitung penjualan otomatis.
- `stock_available` bernilai bilangan bulat tidak negatif untuk produk fisik dan dapat kosong untuk produk digital.
- Pengunjung mengirim ulasan melalui dialog di halaman detail; sistem menyimpan nama tampilan, bintang, judul, komentar, persetujuan publikasi, tanggal kirim, serta status `draft` yang berarti menunggu moderasi pada Product.
- Administrator meninjau ulasan berstatus draft/menunggu moderasi dan dapat mengaktifkan atau menonaktifkannya melalui CMS.
- Ulasan dengan status draft atau inactive hanya boleh dibaca administrator; halaman publik hanya menerima ulasan aktif.
- Rating rata-rata, total ulasan, dan distribusi bintang dihitung dari ulasan aktif.
- Endpoint ulasan publik memvalidasi seluruh field di server dan hanya mengubah daftar ulasan pada Product aktif; endpoint tidak menerima field produk lain.
- Produk dapat dihubungkan dengan satu kategori atau tidak memiliki kategori.
- Produk yang ditampilkan pada katalog publik harus berstatus aktif.

### Harga produk

- Harga disimpan sebagai nilai numerik dalam Rupiah.
- Nilai harga tidak boleh negatif.
- Website menampilkan harga dalam format Rupiah.

### Status produk

- Produk aktif dapat ditampilkan pada katalog publik.
- Produk nonaktif tidak ditampilkan pada katalog publik.
- Produk nonaktif tidak dihapus secara permanen hanya karena tidak lagi ditawarkan.
- Data Lead yang pernah terkait dengan produk tetap dipertahankan.

### Kategori produk

- Administrator dapat mengelola kategori melalui CMS.
- Satu kategori dapat digunakan oleh banyak produk.
- Produk tidak wajib memiliki kategori.
- Perubahan nama kategori tidak boleh mengubah identitas produk.
- Penghapusan atau perubahan kategori harus mempertimbangkan produk yang masih menggunakannya.

### Gambar produk

- Galeri gambar produk dikelola melalui fasilitas media CMS dan administrator dapat mengatur urutannya.
- Administrator memilih thumbnail dari gambar galeri produk.
- Berkas gambar disimpan pada Supabase Storage sesuai ADR-0008.
- Data produk menyimpan referensi media, bukan isi berkas gambar.
- Validasi jenis dan ukuran berkas mengikuti ketentuan pengelolaan media CMS.
- Saat Product dihapus permanen, CAT meminta CMS mengevaluasi Media gambarnya. Media hanya dihapus jika tidak direferensikan Program atau Product lain.

### Detail dan inventaris publik

- Halaman detail menampilkan detail produk, deskripsi, harga Rupiah, jumlah terjual, stok tersedia, ringkasan rating, dan daftar ulasan aktif.
- Nilai stok serta jumlah terjual merupakan angka yang dikelola administrator karena pemesanan berlangsung di luar sistem.
- Produk digital boleh tidak memiliki batas stok; produk fisik harus memiliki stok tersedia.

## Integrasi dengan modul lain

### CMS

- CMS menggunakan Payload Admin Panel untuk mengelola Product dan Product Category.
- Operasi administratif harus mengikuti validasi dan aturan bisnis CAT.
- CMS tidak boleh melewati aturan domain CAT ketika menyimpan perubahan.
- Pengunggahan gambar dilakukan melalui integrasi media CMS.

### LED

- Setiap CTA pesan meneruskan identitas produk yang dipilih kepada LED.
- LED memvalidasi identitas dan status produk melalui CAT.
- Informasi nama produk yang relevan disimpan sebagai snapshot pada Lead.
- Penonaktifan atau perubahan informasi produk tidak boleh menghilangkan konteks Lead historis.

### SET

- CTA pesan menggunakan konfigurasi WhatsApp dan template pesan yang dikelola SET.
- CAT tidak menyimpan nomor WhatsApp tujuan secara langsung.

### ANL

- Aktivitas produk yang relevan dapat diteruskan ke ANL untuk pengukuran.
- CAT tidak bertanggung jawab atas penyimpanan dan agregasi metrik analitik.

## Alur utama

### 1. Menampilkan katalog produk

1. Pengunjung membuka halaman `/produk`.
2. Sistem mengambil produk dengan status aktif.
3. Sistem mengurutkan produk berdasarkan `sort_order`.
4. Sistem menampilkan nama, gambar, deskripsi singkat, harga, dan CTA pesan.
5. Jika kategori tersedia, produk dapat dikelompokkan atau ditampilkan berdasarkan kategori.

### 2. Memulai pemesanan produk

1. Pengunjung memilih CTA pesan pada produk.
2. Sistem membuka form Lead dengan konteks produk terpilih.
3. LED menerima identitas produk.
4. Server memvalidasi keberadaan dan status produk melalui CAT.
5. LED menyimpan Lead beserta snapshot nama produk.
6. Pengunjung diarahkan ke WhatsApp sesuai alur LED.

### 3. Mengelola produk

1. Administrator membuka koleksi Product melalui Payload Admin Panel.
2. Administrator menambah atau mengubah informasi produk.
3. Sistem memvalidasi data sesuai aturan CAT.
4. Data disimpan melalui mekanisme persistensi Payload.
5. Perubahan diterapkan pada katalog publik melalui mekanisme revalidasi halaman.

### 4. Menonaktifkan produk

1. Administrator mengubah status produk melalui CMS.
2. Operasi mengikuti aturan domain CAT.
3. Status produk diperbarui melalui Payload.
4. Produk tidak lagi ditampilkan pada katalog publik.
5. Data Lead historis yang terkait tetap dipertahankan.

### 5. Mengelola kategori

1. Administrator membuka koleksi Product Category melalui CMS.
2. Administrator menambah atau mengubah kategori.
3. Sistem memvalidasi data kategori.
4. Kategori disimpan melalui mekanisme persistensi Payload.
5. Kategori tersedia sebagai pilihan ketika administrator mengelola produk.

## Halaman dan presentasi publik

CAT menyediakan sumber data untuk halaman:

- `/product`: katalog produk dan worksheet Yakba Store.
- `/product/[slug]`: detail produk aktif.

Halaman katalog menampilkan produk aktif beserta nama, gambar, ringkasan, harga, dan CTA detail. Tab kategori memfilter produk berdasarkan kategori tersimpan, sedangkan tab “Semua” menampilkan seluruh produk aktif. Katalog menampilkan empat produk per halaman dan mempertahankan kategori aktif pada tautan pagination. Halaman detail menampilkan galeri, ringkasan harga dan inventaris, jenis produk, deskripsi, serta ulasan aktif. Dialog ulasan menyimpan kiriman dengan status draft dan memberi tahu pengunjung bahwa ulasan menunggu moderasi.

Penyajian kategori, komponen UI, metadata SEO, cache, dan strategi rendering merupakan tanggung jawab lapisan presentasi aplikasi.

## Batasan dan risiko

- Data Product dan Product Category dikelola melalui Payload, sehingga perubahan skema mengikuti mekanisme migrasi Payload.
- Validasi domain CAT tidak boleh hanya bergantung pada validasi formulir Admin Panel.
- Penonaktifan produk tidak boleh menghilangkan konteks Lead historis.
- Perubahan atau penghapusan kategori harus mempertimbangkan produk yang masih menggunakannya.
- Integrasi penyimpanan gambar harus mengikuti batas kepemilikan Supabase Storage dan Payload.
- Kebijakan rate limit untuk endpoint ulasan belum ditetapkan; aturan WAF yang ada hanya mencakup endpoint Lead.
- Strategi revalidasi katalog publik harus ditentukan dalam rancangan teknis implementasi.

## Di luar cakupan

- Pengelolaan Program.
- Pengelolaan Testimonial.
- Pengelolaan Lead dan proses pemesanan.
- Keranjang belanja, checkout, dan pembayaran daring.
- Pengiriman otomatis produk digital atau worksheet.
- Pengelolaan autentikasi administrator.
- Pengelolaan konfigurasi WhatsApp.
