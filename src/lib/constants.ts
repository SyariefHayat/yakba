export const MENU_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Qur'an Fun Academy", href: "/quran-fun-academy" },
  { label: "Program", href: "/program" },
  { label: "Product", href: "/product" },
] as const;

export const FEATURES_ITEMS = [
  {
    id: "belajar-ceria-tumbuh-bermakna",
    title: "Belajar Ceria, Tumbuh Bermakna",
    description:
      "Tempat anak belajar, berkreasi, dan tumbuh dengan nilai Islami.",
    image: "/home/belajar-ceria-tumbuh-bermakna.jpg",
    imageAlt: "Ilustrasi anak belajar ceria dan tumbuh bermakna",
    isReverse: false,
    textButton: "Kenali Kami",
    href: "/about",
  },
  {
    id: "asyik-belajar-al-quran",
    title: "Seasyik Itu Belajar Al Qur'an!",
    description:
      "Belajar Al-Qur'an, tahsin, dan nilai Islami dengan cara menyenangkan.",
    image: "/home/asyik-belajar-al-quran.jpg",
    imageAlt: "Ilustrasi anak belajar Al Qur'an dengan cara menyenangkan",
    isReverse: true,
    textButton: "Kenali Quran Fun Academy",
    href: "/quran-fun-academy",
  },
  {
    id: "dipercaya-130k-audiens",
    title: "Dipercaya 130k+ Audiens",
    description:
      "Menjadi bagian dari komunitas orang tua dan anak yang tumbuh bersama konten edukasi YAKBA.",
    image: "/home/dipercaya-130k-audiens.jpg",
    imageAlt:
      "Ilustrasi komunitas orang tua dan anak yang tumbuh bersama konten edukasi YAKBA",
    isReverse: false,
    textButton: "Ikuti Perjalanan Kami",
    href: "https://www.tiktok.com/@yakbalearningcenter",
  },
];

export const CONSULTATION_MESSAGE =
  "Halo YAKBA, saya ingin berkonsultasi tentang program edukasi untuk anak. Mohon informasi lebih lanjut.";

export const PROGRAM_ITEMS = [
  {
    id: "belajar-mengaji",
    title: "Belajar Mengaji",
    image: "/program/belajar-mengaji.jpg",
    imageAlt: "Ilustrasi kelompok anak belajar mengaji",
    description:
      "Mengenal dan mempelajari Al-Qur'an melalui kegiatan belajar yang menyenangkan.",
  },
  {
    id: "bahasa-inggris-dan-arab",
    title: "Bahasa Inggris & Arab",
    image: "/program/bahasa-inggris-dan-arab.jpg",
    imageAlt: "Ilustrasi belajar bahasa Inggris dan Arab",
    description:
      "Mengenalkan bahasa asing melalui aktivitas yang interaktif dan menyenangkan.",
  },
  {
    id: "kreativitas-seni-dan-karya",
    title: "Kreativitas Seni & Karya",
    image: "/program/kreativitas-seni-dan-karya.jpg",
    imageAlt: "Ilustrasi aktivitas kreatif anak",
    description:
      "Mengajak anak berekspresi, berkreasi, dan menghasilkan karya kreatif.",
  },
];

export const PRODUCT_ITEMS = [
  {
    id: "doa-harian-anak",
    title: "Video Doa Harian Anak",
    image: "/product/video-doa-harian-anak.png",
    imageAlt: "Ilustrasi video doa harian anak",
    description:
      "Video animasi yang membantu anak menghafal doa sehari-hari dengan mudah.",
  },
  {
    id: "buku-aktivitas-islami",
    title: "Buku Aktivitas Islami",
    image: "/product/buku-aktivitas-islami.png",
    imageAlt: "Ilustrasi buku aktivitas islami",
    description:
      "Buku mewarnai yang mengenalkan huruf hijaiyah, doa, dan kisah nabi melalui aktivitas kreatif.",
  },
  {
    id: "aktivitas-kreatif-anak",
    title: "Merchandise Yakba",
    image: "/product/merchandise-yakba.png",
    imageAlt: "Ilustrasi merchandise yakba",
    description:
      "Produk eksklusif Yakba seperti kaos dan tas dengan desain islami untuk anak.",
  },
];

export const STORY_PARAGRAPHS = [
  "YAKBA Learning Center merupakan lembaga pendidikan dan kreator konten edukasi Islami untuk anak usia TK hingga SD, dengan menghadirkan pengalaman belajar yang menyenangkan melalui nilai-nilai agama, pengetahuan, kreativitas, dan eksplorasi.",
];

export const VISION_MISSION_ITEMS = [
  {
    id: "vision",
    title: "Visi Kami",
    desc: "Menjadi ruang pendidikan yang mendukung tumbuh kembang anak melalui pengalaman belajar yang edukatif, kreatif, menyenangkan, dan berlandaskan nilai-nilai Islami.",
    image: "/about/vision.jpg",
    imageAlt: "Ilustrasi visi Yakba Learning Center",
    isReverse: false,
  },
  {
    id: "mission",
    title: "Misi Kami",
    desc: [
      "Menanamkan nilai-nilai Islami dan membangun karakter anak.",
      "Mengembangkan pengetahuan, bahasa, dan kreativitas anak.",
      "Menumbuhkan rasa ingin tahu melalui eksplorasi dan pengalaman belajar yang menyenangkan.",
    ],
    image: "/about/mission.jpg",
    imageAlt: "Ilustrasi misi Yakba Learning Center",
    isReverse: true,
  },
  {
    id: "Quran-fun-academy",
    title: "Qur'an Fun Academy",
    desc: "YAKBA menghadirkan Qur’an Fun Academy sebagai unit pendidikan yang berfokus pada pembelajaran Al-Qur'an dan edukasi Islam untuk anak.",
    image: "/about/quran-fun-academy.png",
    imageAlt: "Ilustrasi Qur'an Fun Academy",
    isReverse: false,
    buttonText: "Kenali Quran Fun Academy",
    href: "/quran-fun-academy",
  },
];

export const QURAN_FUN_ACADEMY_STORY = [
  "Quran Fun Academy merupakan bagian dari YAKBA Learning Center yang menghadirkan pembelajaran Al-Qur'an dan edukasi Islam dengan pendekatan yang menyenangkan. Kami ingin membantu anak mengenal Al-Qur'an, memperbaiki bacaan, dan memahami nilai-nilai Islam melalui pengalaman belajar yang dekat dengan dunia mereka.",
];

export const QURAN_FUN_ACADEMY_ITEMS = [
  {
    id: "Ramah Anak",
    title: "Ramah Anak",
    desc: "Menghadirkan pengalaman belajar yang dekat dengan dunia anak melalui pendekatan yang menyenangkan, interaktif, dan sesuai dengan tahap perkembangannya.",
    image: "/quran-fun-academy/ramah-anak.jpg",
    imageAlt: "Ilustrasi pengalaman belajar yang ramah anak",
    isReverse: false,
  },
  {
    id: "Fokus Tahsin",
    title: "Fokus Tahsin",
    desc: "Membimbing anak mengenal dan memperbaiki bacaan Al-Qur'an secara bertahap agar tumbuh kebiasaan membaca dengan baik dan benar.",
    image: "/quran-fun-academy/fokus-tahsin.jpg",
    imageAlt: "Ilustrasi bimbingan tahsin Al-Qur'an",
    isReverse: true,
  },
  {
    id: "Storytelling Islami",
    title: "Storytelling Islami",
    desc: "Mengenalkan kisah dan nilai-nilai Islam melalui dongeng yang menarik untuk menumbuhkan imajinasi, pemahaman, dan kecintaan anak terhadap ajaran Islam.",
    image: "/quran-fun-academy/storytelling-islami.jpg",
    imageAlt: "Ilustrasi storytelling islami",
    isReverse: false,
  },
];

export const QURAN_PROGRAM_ITEMS = [
  {
    id: "kelas-quran-anak",
    title: "Kelas Quran Anak",
    image: "/program/belajar-mengaji.jpg",
    imageAlt: "Ilustrasi kelompok anak belajar mengaji",
    description:
      "Belajar membaca Al-Qur'an dengan pendekatan yang ramah dan menyenangkan untuk anak.",
  },
  {
    id: "belajar-tahsin",
    title: "Belajar Tahsin",
    image: "/quran-program/belajar-tahsin.jpg",
    imageAlt: "Ilustrasi belajar tahsin Al-Qur'an",
    description:
      "Mengenal cara membaca Al-Qur'an dengan lebih baik melalui latihan dan perbaikan bacaan.",
  },
  {
    id: "dongeng-islami",
    title: "Dongeng Islami",
    image: "/quran-program/dongeng-islami.jpg",
    imageAlt: "Ilustrasi dongeng islami",
    description:
      "Mengenal kisah dan nilai-nilai Islam melalui cerita yang menarik dan mudah dipahami.",
  },
];

export const FOOTER_ITEMS = [
  {
    title: "Navigasi",
    links: [
      { label: "Beranda", href: "/" },
      { label: "Tentang Kami", href: "/about" },
      { label: "Program", href: "/program" },
      { label: "Hubungi Kami", href: "/contact" },
    ],
  },
  {
    title: "Program",
    links: [
      { label: "Doa Harian Anak", href: "/program" },
      { label: "Belajar Mengaji", href: "/program" },
      { label: "Aktivitas Kreatif", href: "/program" },
      { label: "Lihat Semua", href: "/program" },
    ],
  },
  {
    title: "Produk",
    links: [
      { label: "Video Doa Harian", href: "/product" },
      { label: "Buku Aktivitas Islami", href: "/product" },
      { label: "Merchandise Yakba", href: "/product" },
      { label: "Lihat Semua", href: "/product" },
    ],
  },
  {
    title: "Social Media",
    isSocialMedia: true,
    links: [
      {
        label: "WhatsApp",
        href: "https://api.whatsapp.com/send/?phone=6285850811655&text&type=phone_number&app_absent=0",
        icon: "/icon/wa-icon.png",
      },
      {
        label: "TikTok",
        href: "https://www.tiktok.com/@yakbalearningcenter",
        icon: "/icon/tiktok-icon.png",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/yakbalearningcenter/",
        icon: "/icon/ig-icon.png",
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/channel/UCBmhgrFbJOuRV2lzThO275A",
        icon: "/icon/yt-icon.png",
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/yakbalearningcenter",
        icon: "/icon/fb-icon.png",
      },
      {
        label: "Lemon8",
        href: "https://www.lemon8-app.com/@yakbalearningcenter",
        icon: "/icon/lemon8-icon.png",
      },
    ],
  },
];

export const BOTTOM_LINKS = [
  { label: "Syarat & Ketentuan", href: "/terms" },
  { label: "Kebijakan Privasi", href: "/privacy" },
];

export const CONTACT_EMAIL = "yakbainstitut@gmail.com";

export const CONTACT_CHANNELS = [
  {
    icon: "whatsapp",
    title: "WhatsApp",
    description:
      "Jalur utama untuk bertanya, mendaftar program, atau memesan produk.",
    detail: "Respon dalam 1×24 jam",
    href: "https://wa.me/6285850811655?text=Halo%20Yakba%2C%20saya%20ingin%20bertanya.",
    buttonLabel: "Chat WhatsApp",
    accent: "#25D366",
  },
  {
    icon: "email",
    title: "Email",
    description:
      "Untuk kerjasama, proposal, atau pertanyaan yang lebih formal.",
    detail: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    buttonLabel: "Kirim Email",
    accent: "#0474BE",
  },
  {
    icon: "instagram",
    title: "Instagram",
    description:
      "Ikuti kami untuk update kegiatan, tips pendidikan, dan info produk terbaru.",
    detail: CONTACT_EMAIL,
    href: "https://www.instagram.com/yakbalearningcenter/",
    buttonLabel: "Follow Instagram",
    accent: "#E4405F",
  },
];

export const CONTACT_FAQS = [
  {
    question: "Bagaimana cara mendaftar program bimbingan?",
    answer:
      "Anda bisa menghubungi kami melalui WhatsApp dan menyebutkan program yang diminati. Tim kami akan membantu proses pendaftaran.",
  },
  {
    question: "Apakah Yakba menerima siswa dari luar kota?",
    answer:
      "Saat ini program bimbingan dilaksanakan secara langsung (offline). Namun, kami terus mengembangkan opsi pembelajaran jarak jauh untuk masa depan.",
  },
  {
    question: "Bagaimana cara memesan produk?",
    answer:
      "Pilih produk yang diinginkan di halaman Produk, lalu klik tombol WhatsApp untuk melakukan pemesanan. Proses pemesanan dilakukan melalui chat WhatsApp.",
  },
  {
    question: "Apakah ada trial class gratis?",
    answer:
      "Silakan hubungi kami via WhatsApp untuk informasi mengenai trial class dan promo yang sedang berlangsung.",
  },
  {
    question: "Bagaimana cara menjadi mitra Yakba?",
    answer:
      "Kunjungi halaman Kemitraan untuk informasi lengkap, atau langsung hubungi kami via WhatsApp untuk memulai proses pendaftaran mitra.",
  },
];

export const MITRA_BENEFITS = [
  {
    icon: "box",
    title: "Kurikulum Siap Pakai",
    description:
      "Dapatkan kurikulum dan modul ajar yang sudah dirancang oleh tim Yakba, siap langsung digunakan.",
    accent: "#E85206",
  },
  {
    icon: "teacher",
    title: "Pelatihan Guru",
    description:
      "Ikuti pelatihan intensif untuk memahami metode Yakba: bercerita, bermain, dan bernyanyi.",
    accent: "#0474BE",
  },
  {
    icon: "brand",
    title: "Brand & Pemasaran",
    description:
      "Gunakan brand Yakba yang sudah dikenal dan dapatkan dukungan materi pemasaran digital.",
    accent: "#1A3F26",
  },
  {
    icon: "clock",
    title: "Jadwal Fleksibel",
    description:
      "Atur jadwal bimbingan sesuai kemampuan dan kebutuhan di daerahmu sendiri.",
    accent: "#E85206",
  },
  {
    icon: "star",
    title: "Penghasilan Tambahan",
    description:
      "Dapatkan penghasilan dari kegiatan mengajar yang bermakna dan berdampak positif.",
    accent: "#0474BE",
  },
  {
    icon: "community",
    title: "Komunitas Guru",
    description:
      "Bergabung dengan komunitas guru Yakba se-Indonesia untuk berbagi pengalaman dan ilmu.",
    accent: "#1A3F26",
  },
];

export type BENEFIT_ICON = (typeof MITRA_BENEFITS)[number]["icon"];

export const MITRA_STEPS = [
  {
    number: "01",
    title: "Hubungi Kami",
    description:
      "Kirim pesan via WhatsApp untuk menyatakan minat menjadi mitra Yakba.",
    color: "#E85206",
  },
  {
    number: "02",
    title: "Interview & Seleksi",
    description:
      "Tim Yakba akan melakukan wawancara singkat untuk mengenal Anda lebih baik.",
    color: "#0474BE",
  },
  {
    number: "03",
    title: "Pelatihan Metode",
    description:
      "Ikuti pelatihan metode pengajaran Yakba: bercerita, bermain, dan bernyanyi.",
    color: "#1A3F26",
  },
  {
    number: "04",
    title: "Mulai Mengajar",
    description:
      "Buka kelompok bimbingan belajar Yakba di daerahmu dan mulai memberanikan anak-anak belajar!",
    color: "#E85206",
  },
];

export const MITRA_REQUIREMENTS = [
  "Memiliki passion di bidang pendidikan anak",
  "Minimal lulusan SMA/sederajat",
  "Bersedia mengikuti pelatihan metode Yakba",
  "Memiliki ruang atau akses tempat untuk kegiatan belajar",
  "Berkomitmen untuk jadwal mengajar yang konsisten",
  "Mampu berkomunikasi dengan baik kepada anak dan orang tua",
];
