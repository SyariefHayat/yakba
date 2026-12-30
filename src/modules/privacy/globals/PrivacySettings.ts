import type { Access, GlobalConfig } from "payload";
import { CONTACT_EMAIL } from "@/lib/constants";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

export const DEFAULT_PRIVACY_CONTENT = `Kebijakan ini menjelaskan bagaimana YAKBA Learning Center menggunakan informasi yang Anda berikan melalui situs dan formulir kami.

## Informasi yang kami kumpulkan
Untuk menindaklanjuti pertanyaan atau pendaftaran, kami mengumpulkan informasi berikut:
* nama;
* nomor WhatsApp dan/atau alamat email;
* program yang Anda minati;
* halaman situs tempat formulir dikirim; dan
* catatan persetujuan, termasuk versi teks persetujuan dan waktu persetujuan.

Untuk pendaftaran program anak, formulir juga meminta nama anak dan asal sekolah atau daerah.

## Tujuan penggunaan informasi
Kami menggunakan data Anda untuk:
* menanggapi pertanyaan dan menghubungi Anda mengenai program yang dipilih;
* memberikan informasi tentang jadwal, biaya, dan proses pendaftaran;
* menindaklanjuti proses pendaftaran; dan
* menjalankan administrasi serta perlindungan data yang berkaitan dengan layanan ini.

Jika Anda memberi persetujuan melalui formulir, informasi dapat digunakan untuk komunikasi dan pemasaran oleh YAKBA serta unit terkait, termasuk Qur'an Fun Academy.

Formulir pendaftaran anak harus diisi oleh orang tua atau wali. Informasi anak digunakan untuk menindaklanjuti permintaan dan kebutuhan program yang dipilih.

## Akses dan pembagian informasi
Akses informasi dibatasi kepada pihak YAKBA dan unit terkait yang perlu menindaklanjuti permintaan Anda. Situs dapat mengarahkan Anda ke layanan pihak ketiga, seperti WhatsApp, yang memiliki ketentuan dan kebijakan privasi sendiri.

## Persetujuan
Saat mengirim formulir, Anda diminta memberikan persetujuan secara aktif. Persetujuan tidak tercentang secara otomatis. Kami menyimpan waktu persetujuan dan versi teks yang Anda setujui sebagai catatan.

Anda dapat meminta penarikan persetujuan melalui kontak pada bagian Hubungi kami. Penarikan persetujuan tidak memengaruhi pemrosesan yang telah dilakukan secara sah sebelum permintaan diterima.

## Penggunaan WhatsApp
Setelah formulir dikirim, situs dapat membuka WhatsApp dengan pesan yang telah diisi untuk memudahkan komunikasi. Jika Anda melanjutkan percakapan di WhatsApp, penggunaan data pada layanan WhatsApp mengikuti kebijakan dan ketentuan penyedia layanan tersebut.

## Penyimpanan dan penghapusan
Data lead disimpan paling lama 12 bulan sesuai kebutuhan tindak lanjut. Anda dapat meminta akses, koreksi, atau penghapusan informasi dengan menghubungi [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}). Kami dapat meminta informasi yang cukup untuk memverifikasi permintaan sebelum menindaklanjutinya.

## Perlindungan informasi
YAKBA membatasi akses terhadap informasi sesuai kebutuhan pengelolaan layanan. Mohon jangan mengirim informasi sensitif yang tidak diperlukan melalui formulir situs.

## Perubahan kebijakan
Kebijakan ini dapat diperbarui untuk mencerminkan perubahan layanan atau cara pengelolaan informasi. Versi terbaru akan ditampilkan pada halaman ini.

## Hubungi kami
Untuk pertanyaan atau permintaan terkait informasi pribadi, hubungi [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}).`;

export const PrivacySettings: GlobalConfig = {
  slug: "privacy-settings",
  label: "Kebijakan Privasi",
  admin: {
    group: "Privasi",
  },
  access: {
    read: () => true,
    update: authenticatedAdmin,
  },
  fields: [
    {
      name: "policy_content",
      type: "textarea",
      label: "Isi Kebijakan Privasi",
      defaultValue: DEFAULT_PRIVACY_CONTENT,
      admin: {
        description:
          "Gunakan ## untuk judul bagian, * item untuk bullet, dan - Title: deskripsi untuk pasangan title-deskripsi. Tautan dapat ditulis [teks](URL).",
      },
    },
    {
      name: "deletion_contact_email",
      type: "email",
      label: "Email Permintaan Penghapusan Data",
    },
  ],
};
