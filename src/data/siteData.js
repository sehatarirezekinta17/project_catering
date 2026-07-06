// Data terpusat untuk seluruh website Angelica Catering
// Memudahkan pemeliharaan dan pengembangan ke depan

import saksangImage from '../assets/images/saksang.jpg'
import daunUbiImage from '../assets/images/daun_ubi.jpg'
import arsikImage from '../assets/images/arsik.jpg'
import lappetImage from '../assets/images/lappet.jpg'
import napinadarImage from '../assets/images/napinadar.jpg'
import rendangImage from '../assets/images/rendang.jpg'
import pohul2Image from '../assets/images/pohul2.jpg'

export const brand = {
  name: 'Angelica',
  fullName: 'Angelica Catering',
  tagline: 'CATERING KHAS ADAT BATAK',
  description:
    'Melayani dengan cinta dan cita rasa autentik untuk setiap momen istimewa keluarga Anda.',
  phoneDisplay: '0821-6494-6773',
  phoneRaw: '6282164946773',
  address: 'Jl. Lestari, kalang baru, Kec. Sidikalang, Kabupaten Dairi, Sumatera Utara 22211',
  whatsappLabel: 'Chat WhatsApp',
  copyright: '© 2026 Angelica Catering. Semua hak dilindungi.',
}

export const whatsappMessage = encodeURIComponent(
  'Halo Angelica Catering, saya ingin konsultasi paket catering untuk acara saya.',
)

export const whatsappUrl = `https://wa.me/${brand.phoneRaw}?text=${whatsappMessage}`

export const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  // { label: 'Paket', href: '#paket' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Menu', href: '#menu' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#kontak' },
]

export const services = [
  {
    icon: 'sparkle',
    title: 'Acara Adat Batak',
    description:
      'Layanan khusus untuk marhusip, martonggo raja, maria raja, pesta unjuk, hingga acara keluarga besar dengan sajian yang tetap menghormati nilai adat.',
    tags: ['Marhusip', 'Martonggo Raja', 'Pernikahan Adat'],
  },
  {
    icon: 'plate',
    title: 'Menu Nasional',
    description:
      'Pilihan masakan nusantara untuk tamu lintas selera, dari hidangan rumahan hangat sampai paket buffet elegan untuk acara formal.',
    tags: ['Rendang', 'Ayam Bakar', 'Soto', 'Buffet'],
  },
  {
    icon: 'gift',
    title: 'Paket Keluarga & Kantor',
    description:
      'Cocok untuk ulang tahun, syukuran, gathering, rapat, dan event komunitas dengan porsi fleksibel dan pengemasan rapi.',
    tags: ['Syukuran', 'Gathering', 'Arisan'],
  },
]

export const packages = [
  {
    name: 'Paket Adat',
    price: 'Mulai Rp 85.000',
    unit: '/porsi',
    popular: false,
    accent: 'gold',
    description:
      'Sajian autentik Batak untuk momen adat yang sakral, dengan cita rasa dan tata cara yang terjaga.',
    features: [
      '6 menu utama khas Batak',
      'Termasuk nasi, sambal, dan dessert',
      'Dekorasi meja adat sederhana',
      'Pelayanan 4 jam di lokasi',
    ],
  },
  {
    name: 'Paket Premium',
    price: 'Mulai Rp 145.000',
    unit: '/porsi',
    popular: true,
    accent: 'rose',
    description:
      'Paket terlaris untuk pernikahan, ulang tahun, dan gathering dengan presentasi modern.',
    features: [
      '8 menu pilihan (Batak & Nasional)',
      'Live cooking station',
      'Dekorasi premium sesuai tema',
      'Pelayanan 6 jam + dokumentasi',
      'Konsultasi menu gratis',
    ],
  },
  {
    name: 'Paket Korporat',
    price: 'Mulai Rp 95.000',
    unit: '/porsi',
    popular: false,
    accent: 'navy',
    description:
      'Solusi catering profesional untuk rapat, gathering, dan event kantor dengan standar higienitas tinggi.',
    features: [
      'Menu disesuaikan budget kantor',
      'Pengemasan rapi & higienis',
      'Pengantaran tepat waktu',
      'Pilihan box lunch atau buffet',
    ],
  },
]

export const signatureMenus = [
  {
    name: 'Arsik Ikan Mas',
    category: 'Batak',
    description:
      'Hidangan khas Batak dengan andaliman dan bumbu rempah yang kaya, ideal untuk momen adat dan makan keluarga.',
  },
  {
    name: 'Saksang',
    category: 'Batak',
    description:
      'Hidangan khas Batak menggunakan daging pilihan dengan bumbu rempah khas dan andaliman yang kaya rasa.',
  },
  {
    name: 'Ayam Napinadar',
    category: 'Batak',
    description:
      'Ayam bakar lembut dengan saus khas bercita rasa kuat, cocok untuk sajian utama yang berkesan.',
  },
  {
    name: 'Rendang Premium',
    category: 'Nasional',
    description:
      'Pilihan menu nasional bertekstur empuk dan kaya santan, disiapkan untuk acara resmi maupun santai.',
  },
  {
    name: 'Daun Singkong Tumbuk',
    category: 'Nasional',
    description:
      'Sayuran khas yang dimasak dengan santan dan bumbu Batak pilihan.',
  },
  {
    name: 'Lappet / Itak Poul-Poul',
    category: 'Nasional',
    description:
      ' Kue tradisional yang terbuat dari adonan tepung beras dan kelapa, dicetak hanya dengan cara dikepal menggunakan tangan',
  }
]

export const galleryImages = [
  {src: daunUbiImage, alt: 'Daun Ubi Tumbuk'},
  {src: pohul2Image,alt: 'Itak Pohul-pohul'},
  {src: saksangImage, alt: 'Saksang'},
  {src: rendangImage, alt: 'Rendang'},
  {src: arsikImage, alt: 'Arsik Ikan Mas'},
  {src: napinadarImage, alt: 'Ayam Napinadar'},
  {src: lappetImage, alt: 'Lappet'},
]

export const processSteps = [
  {
    step: '01',
    title: 'Konsultasi acara',
    description:
      'Cerita singkat tentang jenis acara, jumlah tamu, kebutuhan adat, dan gaya penyajian yang diinginkan.',
  },
  {
    step: '02',
    title: 'Susun menu terbaik',
    description:
      'Tim Angelica membantu memilih paket yang seimbang antara cita rasa, porsi, estetika, dan anggaran.',
  },
  {
    step: '03',
    title: 'Persiapan profesional',
    description:
      'Produksi dilakukan dengan standar kebersihan tinggi, jadwal jelas, dan koordinasi detail sebelum hari acara.',
  },
  {
    step: '04',
    title: 'Sajikan tepat waktu',
    description:
      'Makanan hadir hangat, tertata rapi, dan siap menyambut tamu dengan pelayanan yang ramah dan sigap.',
  },
]

export const testimonials = [
  {
    name: 'Dave Sinaga',
    role: 'Syukuran Keluarga',
    avatar: 'DS',
    quote:
      'Pelayanannya sangat memuaskan, Begitu juga dengan rasa, Luar biasa. Semoga semakin sukses',
    rating: 5,
  },
  {
    name: 'Keluarga Simanjuntak',
    role: 'Pernikahan adat',
    avatar: 'KS',
    quote:
      'Rasa masakannya otentik dan tampilannya elegan. Tamu keluarga besar puas karena menu adat dan nasional sama-sama kuat.',
    rating: 5,
  },
  {
    name: 'Ibu Rina Hutabarat',
    role: 'Syukuran keluarga',
    avatar: 'RH',
    quote:
      'Komunikasinya enak, prosesnya rapi, dan makanannya datang tepat waktu. Sangat membantu saat kami menyiapkan acara dengan waktu singkat.',
    rating: 5,
  },
  {
    name: 'PT Sada Kreasi',
    role: 'Corporate gathering',
    avatar: 'SK',
    quote:
      'Pilihan menunya variatif dan presentasinya premium. Cocok untuk tamu kantor yang ingin rasa tradisional tetapi tetap modern.',
    rating: 5,
  },
  {
    name: 'Bapak Marpaung',
    role: 'Pesta unjuk',
    avatar: 'MP',
    quote:
      'Tim Angelica memahami betul adat dan ritual yang kami lakukan. Sajiannya pas, pelayanannya sigap, dan keluarga besar kami terkesan.',
    rating: 5,
  },
]

export const faqs = [
  {
    question: 'Apakah Angelica Catering fokus hanya pada menu Batak?',
    answer:
      'Tidak. Angelica Catering mengutamakan hidangan khas adat Batak, sekaligus menyediakan pilihan menu nasional untuk tamu dengan selera yang lebih luas.',
  },
  {
    question: 'Apakah paket bisa disesuaikan dengan jenis acara?',
    answer:
      'Bisa. Paket dapat disesuaikan berdasarkan jumlah tamu, bentuk penyajian, kebutuhan adat, hingga preferensi rasa keluarga atau perusahaan.',
  },
  {
    question: 'Apakah tersedia layanan untuk acara skala besar?',
    answer:
      'Tersedia. Tim kami berpengalaman menangani acara dari skala intim keluarga hingga event besar dengan ratusan tamu.',
  },
  {
    question: 'Berapa minimal pemesanan untuk layanan catering?',
    answer:
      'Minimal pemesanan adalah 50 porsi untuk paket buffet, dan 30 box untuk paket box lunch. Silakan konsultasikan kebutuhan Anda.',
  },
  {
    question: 'Bagaimana sistem pembayaran dan DP?',
    answer:
      'DP minimal 30% saat konfirmasi, pelunasan H-3 sebelum acara. Pembayaran melalui transfer bank atau dompet digital.',
  },
]

export const stats = [
  { value: '500+', label: 'Acara tertangani' },
  { value: '20+', label: 'Menu unggulan' },
  { value: '10+', label: 'Tahun pengalaman' },
  { value: '98%', label: 'Tamu puas' },
]

