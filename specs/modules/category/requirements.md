# CAT — Requirements

> Spesifikasi kebutuhan fungsional dan kriteria penerimaan modul Product (CAT). Kebutuhan mengikuti batas tanggung jawab modul yang ditetapkan dalam Design. Aturan lintas sistem mengikuti [CONSTITUTION.md](../../../CONSTITUTION.md).

## Ruang lingkup

Modul CAT bertanggung jawab atas pengelolaan data produk dan kategori produk Yakba Store.

Modul ini mencakup:

- Penyediaan katalog produk dan worksheet.
- Pengelolaan informasi dan harga produk.
- Pengelolaan status aktif dan nonaktif produk.
- Pengelolaan kategori produk.
- Penyediaan konteks produk untuk proses Lead.
- Penyediaan referensi gambar produk melalui media CMS.

Pengelolaan administratif dilakukan melalui CMS berbasis Payload. CMS bertindak sebagai antarmuka pengelolaan, sedangkan CAT tetap menjadi pemilik aturan bisnis produk dan kategori produk.

## Aktor

| Aktor         | Hak akses dan tanggung jawab                                           |
| ------------- | ---------------------------------------------------------------------- |
| Pengunjung    | Melihat katalog produk dan memulai proses pemesanan.                   |
| Administrator | Mengelola produk dan kategori melalui CMS.                             |
| Modul LED     | Menggunakan identitas dan konteks produk dalam proses pembuatan Lead.  |
| Modul CMS     | Menyediakan antarmuka administratif untuk operasi produk dan kategori. |

## Kebutuhan fungsional

| ID              | Pernyataan kebutuhan                                                                                                                                             | Prioritas |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `REQ-F-CAT-001` | Sistem **HARUS** menyediakan halaman Produk yang menampilkan produk dan worksheet (`@Yakba Store`) dengan nama, gambar, deskripsi singkat, harga, dan CTA pesan. | Wajib     |
| `REQ-F-CAT-002` | Setiap CTA pesan **HARUS** membuka form Lead dengan konteks produk terpilih.                                                                                     | Wajib     |
| `REQ-F-CAT-003` | Sistem **HARUS** menyembunyikan produk yang dinonaktifkan dari situs publik tanpa menghapus datanya.                                                             | Wajib     |
| `REQ-F-CAT-004` | Sistem **TIDAK BOLEH** menyediakan keranjang belanja, checkout, atau pembayaran daring; pemesanan diselesaikan manual melalui WhatsApp.                          | Wajib     |
| `REQ-F-CAT-005` | Sistem **SEBAIKNYA** mengelompokkan produk berdasarkan kategori sederhana yang dikelola administrator.                                                           | Sebaiknya |
| `REQ-F-CAT-006` | Penghapusan permanen Product **HARUS** menghapus Media yang tidak lagi dipakai konten lain dan mempertahankan Media yang masih direferensikan.                    | Wajib     |

## Kebutuhan validasi dan integritas

- Setiap produk HARUS memiliki nama.
- Setiap produk HARUS memiliki harga numerik dalam Rupiah.
- Harga produk tidak boleh bernilai negatif.
- Produk dapat memiliki deskripsi singkat dan gambar.
- Produk dapat memiliki kategori atau tidak memiliki kategori.
- Produk HARUS memiliki status aktif atau nonaktif.
- Produk nonaktif tidak boleh ditampilkan pada katalog publik.
- Penonaktifan produk tidak boleh menghapus data produk.
- Kategori produk harus memiliki nama.
- Perubahan atau penghapusan kategori harus mempertimbangkan produk yang masih menggunakannya.
- Referensi produk yang digunakan oleh Lead HARUS tetap dapat dikenali meskipun produk dinonaktifkan.

## Kebutuhan integrasi

### Integrasi CMS

- Administrator mengelola produk dan kategori melalui Payload Admin Panel.
- CMS HARUS menggunakan aturan validasi dan integritas domain CAT.
- Perubahan data produk dan kategori HARUS disimpan melalui mekanisme persistensi yang dimiliki Payload.
- Pengelolaan gambar produk dilakukan melalui fasilitas media CMS.
- Data Product dan Product Category tidak boleh dikelola ulang oleh Drizzle.

### Integrasi LED

- CTA pesan HARUS meneruskan identitas produk yang dipilih kepada LED.
- LED HARUS memvalidasi identitas dan status produk melalui CAT.
- Nama produk HARUS dapat disimpan sebagai snapshot pada Lead.
- Penonaktifan atau perubahan informasi produk tidak boleh menghapus konteks Lead historis.

### Integrasi SET

- CTA pesan menggunakan konfigurasi WhatsApp dan template pesan yang dikelola SET.
- CAT tidak menyimpan nomor WhatsApp tujuan secara langsung.

### Integrasi media

- Gambar produk disimpan melalui Supabase Storage.
- Data produk hanya menyimpan referensi media.
- Validasi jenis dan ukuran gambar mengikuti ketentuan pengelolaan media CMS.

## Kebutuhan nonfungsional

- Halaman katalog HARUS responsif pada perangkat seluler.
- Data produk publik hanya boleh menampilkan atribut yang diperlukan pengunjung.
- Produk nonaktif tidak boleh muncul pada katalog publik.
- Pengambilan data produk HARUS mendukung strategi caching dan revalidasi halaman publik.
- Operasi administratif HARUS memerlukan autentikasi dan otorisasi yang sesuai.
- Kegagalan pengambilan data produk HARUS ditangani tanpa menampilkan informasi internal sistem kepada pengunjung.
- Gambar produk HARUS dioptimalkan untuk mendukung kinerja halaman katalog.

## Kriteria penerimaan

| ID           | Kriteria penerimaan                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AC-CAT-001` | Halaman `/produk` menampilkan produk aktif dengan nama, gambar, deskripsi singkat, harga, dan CTA pesan.                                         |
| `AC-CAT-002` | CTA pesan pada suatu produk membuka form Lead dengan identitas produk yang benar.                                                                |
| `AC-CAT-003` | Produk nonaktif tidak muncul pada katalog publik, tetapi datanya tetap tersimpan dan konteks Lead historisnya tetap tersedia.                    |
| `AC-CAT-004` | Website tidak menyediakan keranjang belanja, checkout, maupun pembayaran daring. Pemesanan dilakukan melalui form Lead dan WhatsApp.             |
| `AC-CAT-005` | Administrator dapat mengelola kategori produk melalui CMS dan produk dapat dikelompokkan berdasarkan kategori apabila fitur kategori diterapkan. |
| `AC-CAT-006` | Setelah Product dihapus, Media khusus Product terhapus dari koleksi Media; Media yang masih digunakan konten lain tetap tersedia. |

## Batasan modul

- CAT hanya mengelola domain Product dan Product Category.
- Program dikelola oleh modul PRG.
- Antarmuka pengelolaan produk disediakan oleh CMS.
- Autentikasi administrator ditangani Payload Auth melalui integrasi CMS dan batas domain AUTH.
- Data Lead dimiliki oleh LED.
- Konfigurasi WhatsApp dimiliki oleh SET.
- Media gambar disimpan melalui Supabase Storage.
- CAT tidak menyediakan transaksi, keranjang belanja, checkout, maupun pembayaran daring.
- CAT tidak menyediakan pengiriman otomatis produk digital atau worksheet.
