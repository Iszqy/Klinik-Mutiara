export const CLINIC = {
  name: 'Klinik Mutiara',
  tagline: 'Maternity and Family Care Clinic',
  established: '2005',
  phone: {
    whatsapp: '60102688158',
    whatsappDisplay: '010-268 8158',
    office: '+60361787743',
    officeDisplay: '03-6178 7743',
  },
  email: 'info@klinikmutiara.com.my',
  address: {
    line1: 'G-21, Jalan Prima SG 1',
    line2: 'Prima Sri Gombak',
    city: 'Kuala Lumpur',
    postcode: '68100',
    country: 'Malaysia',
    full: 'G-21, Jalan Prima SG 1, Prima Sri Gombak, Kuala Lumpur, Malaysia, 68100',
  },
  maps: {
    googleMaps: 'https://maps.app.goo.gl/XGoLFV7DXUrLaDmy7',
    waze: 'https://waze.com/ul?ll=3.2356,101.7028&navigate=yes',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0!2d101.7028!3d3.2356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc37a956619ddf%3A0x1248fa95d18d2de2!2sKlinik%20Mutiara!5e0!3m2!1sen!2smy!4v1',
  },
  social: {
    facebook: 'https://www.facebook.com/mutiaraklinik/',
    googleReview: 'https://www.google.com/maps/search/Klinik+Mutiara+Prima+Sri+Gombak',
  },
  hours: [
    { day: { en: 'Monday – Friday', bm: 'Isnin – Jumaat' }, time: '8:30am – 6:00pm' },
    { day: { en: 'Saturday', bm: 'Sabtu' }, time: '8:30am – 1:00pm' },
    { day: { en: 'Sunday / Public Holiday', bm: 'Ahad / Cuti Umum' }, time: { en: 'Closed', bm: 'Tutup' } },
  ],
  rating: '4.8',
}

export const SERVICES = [
  {
    id: 'gp',
    icon: '🩺',
    name: { en: 'GP Clinic', bm: 'Klinik GP' },
    desc: {
      en: 'General health consultations, acute illness management, chronic disease monitoring and prescriptions.',
      bm: 'Konsultasi kesihatan umum, pengurusan penyakit akut, pemantauan penyakit kronik dan preskripsi.',
    },
  },
  {
    id: 'occupational',
    icon: '🏭',
    name: { en: 'Occupational Health', bm: 'Kesihatan Pekerjaan' },
    desc: {
      en: 'Pre-employment medicals, FOMEMA screenings, workplace health assessments and fitness certificates.',
      bm: 'Pemeriksaan pra-pekerjaan, saringan FOMEMA, penilaian kesihatan tempat kerja dan sijil kecergasan.',
    },
  },
  {
    id: 'wound',
    icon: '🩹',
    name: { en: 'Wound Care', bm: 'Rawatan Luka' },
    desc: {
      en: 'Professional wound dressing, post-surgical care, diabetic wound management and follow-up treatment.',
      bm: 'Pembalutan luka profesional, penjagaan selepas pembedahan, pengurusan luka diabetik dan rawatan susulan.',
    },
  },
  {
    id: 'surgery',
    icon: '⚕️',
    name: { en: 'Minor Surgery', bm: 'Pembedahan Kecil' },
    desc: {
      en: 'Cyst and lipoma removals, suturing, ingrown nail treatment and minor skin procedures under local anaesthetic.',
      bm: 'Penyingkiran sista dan lipoma, jahitan, rawatan kuku tumbuh ke dalam dan prosedur kulit kecil di bawah bius tempatan.',
    },
  },
  {
    id: 'pediatric',
    icon: '👶',
    name: { en: 'Pediatric Care', bm: 'Penjagaan Kanak-kanak' },
    desc: {
      en: 'Child health check-ups, growth monitoring, illness management and developmental consultations.',
      bm: 'Pemeriksaan kesihatan kanak-kanak, pemantauan pertumbuhan, pengurusan penyakit dan konsultasi perkembangan.',
    },
  },
  {
    id: 'vaccination',
    icon: '💉',
    name: { en: 'Vaccination', bm: 'Vaksinasi' },
    desc: {
      en: 'Full range of adult and paediatric vaccines including travel, influenza, HPV, hepatitis and national programmes.',
      bm: 'Pelbagai vaksin untuk dewasa dan kanak-kanak termasuk vaksin perjalanan, influenza, HPV dan hepatitis.',
    },
  },
  {
    id: 'blood',
    icon: '🧪',
    name: { en: 'Full Blood Test', bm: 'Ujian Darah Penuh' },
    desc: {
      en: 'Comprehensive panels — cholesterol, glucose, thyroid, liver and kidney function with rapid reporting.',
      bm: 'Panel komprehensif — kolesterol, glukosa, tiroid, fungsi hati dan buah pinggang dengan pelaporan cepat.',
    },
  },
  {
    id: 'xray',
    icon: '🔬',
    name: { en: 'X-Ray', bm: 'Sinar-X' },
    desc: {
      en: 'On-site digital X-ray imaging for chest, limbs and joints with same-day results and expert interpretation.',
      bm: 'Pengimejan sinar-X digital di tapak untuk dada, anggota badan dan sendi dengan keputusan pada hari yang sama.',
    },
  },
  {
    id: 'aesthetic',
    icon: '✨',
    name: { en: 'Aesthetic', bm: 'Estetik' },
    desc: {
      en: 'Skin rejuvenation, anti-ageing treatments, botox, fillers and personalised aesthetic consultations.',
      bm: 'Peremajaan kulit, rawatan anti-penuaan, botox, filler dan konsultasi estetik yang diperibadikan.',
    },
  },
]

export const REVIEWS = [
  {
    id: 1,
    name: 'Ahmad Faris',
    initial: 'A',
    color: 'bg-teal-500',
    stars: 5,
    date: { en: '2 months ago', bm: '2 bulan lalu' },
    text: {
      en: '"The doctors here are incredibly patient and thorough. I\'ve been bringing my whole family to Klinik Mutiara since 2016 and we\'ve never been disappointed. Excellent wound care service too."',
      bm: '"Doktor di sini sangat sabar dan teliti. Saya telah membawa seluruh keluarga saya ke Klinik Mutiara sejak 2016 dan kami tidak pernah kecewa. Perkhidmatan rawatan luka juga sangat baik."',
    },
  },
  {
    id: 2,
    name: 'Nurul Hidayah',
    initial: 'N',
    color: 'bg-rose-400',
    stars: 5,
    date: { en: '1 month ago', bm: '1 bulan lalu' },
    text: {
      en: '"I had a minor surgery done here and the entire experience was professional and reassuring. The clinic is spotless, staff are warm and the doctor explained everything clearly."',
      bm: '"Saya menjalani pembedahan kecil di sini dan keseluruhan pengalaman adalah profesional. Klinik bersih, kakitangan mesra dan doktor menerangkan segalanya dengan jelas."',
    },
  },
  {
    id: 3,
    name: 'Siti Rohani',
    initial: 'S',
    color: 'bg-gold-500',
    stars: 5,
    date: { en: '3 weeks ago', bm: '3 minggu lalu' },
    text: {
      en: '"Brought my 3 kids for their vaccinations and the paediatric care was outstanding. The doctor was so gentle with them. Minimal waiting time. Highly recommended for families!"',
      bm: '"Saya membawa 3 orang anak untuk vaksinasi dan penjagaan pediatrik adalah luar biasa. Doktor sangat lembut dan masa menunggu minimum. Sangat disyorkan untuk keluarga!"',
    },
  },
  {
    id: 4,
    name: 'Razif Hakim',
    initial: 'R',
    color: 'bg-teal-600',
    stars: 5,
    date: { en: '1 week ago', bm: '1 minggu lalu' },
    text: {
      en: '"Got my full blood panel done here — fast, affordable and the results were explained clearly. Really appreciate how they treat every patient with respect regardless of your background."',
      bm: '"Saya melakukan panel darah penuh di sini — cepat, berpatutan dan keputusan dijelaskan dengan jelas. Sangat menghargai cara mereka melayan setiap pesakit dengan hormat."',
    },
  },
  {
    id: 5,
    name: 'Melissa Tan',
    initial: 'M',
    color: 'bg-slate',
    stars: 5,
    date: { en: '2 weeks ago', bm: '2 minggu lalu' },
    text: {
      en: '"The aesthetic consultation was fantastic — very professional, honest advice with no pressure to buy anything. The doctor really listened to what I wanted. Will definitely be back!"',
      bm: '"Konsultasi estetik sangat bagus — profesional, nasihat jujur tanpa tekanan untuk membeli apa-apa. Doktor benar-benar mendengar kehendak saya. Akan datang lagi!"',
    },
  },
  {
    id: 6,
    name: 'Amirul Ariff',
    initial: 'AA',
    color: 'bg-teal-400',
    stars: 5,
    date: { en: '5 days ago', bm: '5 hari lalu' },
    text: {
      en: '"Been coming here for my occupational health screening for 3 years now. Always efficient, no long queues and the staff remembers your name. This is what a community clinic should feel like."',
      bm: '"Saya datang ke sini untuk saringan kesihatan pekerjaan selama 3 tahun. Sentiasa cekap, tiada beratur panjang dan kakitangan ingat nama anda. Beginilah sepatutnya klinik komuniti."',
    },
  },
]

export type Lang = 'en' | 'bm'
