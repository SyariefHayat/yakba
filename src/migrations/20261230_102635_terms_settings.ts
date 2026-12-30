import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "terms_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" varchar DEFAULT 'Syarat & Ketentuan ini menjelaskan aturan penggunaan situs dan layanan YAKBA Learning Center. Dengan menggunakan situs, mengirim formulir, atau menghubungi YAKBA untuk program dan produk, Anda memahami ketentuan berikut.
  
  PROGRAM DAN PENDAFTARAN
  Informasi program, jadwal, biaya, dan kapasitas yang tampil di situs merupakan informasi untuk membantu Anda mempertimbangkan program. Ketersediaan dan rincian terbaru dikonfirmasi oleh tim YAKBA.
  
  Mengirim formulir atau memulai percakapan belum berarti peserta telah terdaftar. Pendaftaran berlaku setelah YAKBA mengonfirmasi ketersediaan dan proses selanjutnya kepada Anda.
  
  Formulir pendaftaran program diisi oleh orang tua atau wali. Informasi anak digunakan untuk menindaklanjuti pendaftaran sesuai Kebijakan Privasi.
  
  PRODUK DAN PEMESANAN
  Produk dapat berupa barang fisik atau produk digital. Jenis, harga, stok, dan deskripsi ditampilkan pada halaman produk dan dapat dikonfirmasi kembali kepada YAKBA sebelum pemesanan.
  
  Situs ini tidak menyediakan checkout atau pembayaran daring. Pemesanan dibahas secara langsung dengan YAKBA melalui kanal yang tersedia, dan dianggap diterima setelah detail serta ketersediaannya dikonfirmasi.
  
  Cara pembayaran, pengiriman barang, akses produk digital, pembatalan, atau pengembalian yang berlaku akan disampaikan sebelum pesanan dikonfirmasi. Hak konsumen sesuai peraturan yang berlaku tetap dihormati.
  
  PENGGUNAAN SITUS DAN KIRIMAN PENGUNJUNG
  Gunakan situs dan formulir secara wajar. Jangan mengirim informasi palsu, mengganggu layanan, atau mengirim materi yang melanggar hak maupun hukum yang berlaku.
  
  Ulasan produk harus berdasarkan pengalaman yang sebenarnya. Nama tampilan dan ulasan hanya dapat dipublikasikan setelah pengirim menyetujui publikasinya dan YAKBA menyelesaikan moderasi.
  
  YAKBA dapat menyembunyikan kiriman yang tidak sesuai dengan aturan ini atau tidak memiliki persetujuan publikasi yang diperlukan.
  
  KONTEN DAN HAK KEKAYAAN INTELEKTUAL
  Konten, materi belajar, ilustrasi, identitas visual, dan materi lain di situs dimiliki YAKBA atau pemegang hak terkait. Anda boleh mengaksesnya untuk keperluan pribadi, tetapi tidak boleh menyalin, menjual, mengubah, atau menyebarkannya untuk keperluan lain tanpa izin pemegang hak, kecuali diizinkan oleh hukum.
  
  PRIVASI DAN LAYANAN PIHAK KETIGA
  Data yang Anda berikan melalui formulir ditangani sesuai Kebijakan Privasi. Tautan ke WhatsApp, media sosial, atau layanan lain membawa Anda ke layanan pihak ketiga yang memiliki ketentuan dan kebijakan privasinya sendiri.
  
  PERUBAHAN DAN PERTANYAAN
  YAKBA dapat memperbarui informasi situs dan ketentuan ini. Perubahan akan ditampilkan pada halaman ini. Jika ada pertanyaan tentang program, produk, atau ketentuan ini, hubungi kami melalui halaman Kontak atau email yakbainstitut@gmail.com.' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "terms_settings" CASCADE;`)
}
