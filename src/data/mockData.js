export const CITIES = ['BANDUNG', 'JAKARTA', 'SURABAYA', 'YOGYAKARTA', 'MEDAN', 'SEMARANG', 'BALI'];

export const DATES = [
  { id: '2026-12-16', shortDate: '16 Des', day: 'RAB', fullLabel: 'Rabu, 16 Des 2026', hoursAhead: 148 },
  { id: '2026-12-17', shortDate: '17 Des', day: 'KAM', fullLabel: 'Kamis, 17 Des 2026', hoursAhead: 172 },
  { id: '2026-12-18', shortDate: '18 Des', day: 'JUM', fullLabel: 'Jumat, 18 Des 2026', hoursAhead: 196 },
  { id: '2026-12-19', shortDate: '19 Des', day: 'SAB', fullLabel: 'Sabtu, 19 Des 2026', hoursAhead: 220 },
  { id: '2026-12-20', shortDate: '20 Des', day: 'MIN', fullLabel: 'Minggu, 20 Des 2026', hoursAhead: 244 },
];

export const MOVIES = [
  {
    id: 'avengers-doomsday',
    title: 'AVENGERS: DOOMSDAY',
    poster: './assets/poster-avengers.png',
    status: 'now_playing',
    isPresale: true,
    rank: 1,
    chains: ['XXI', 'CGV', 'Cinépolis'],
    genre: 'Sci-Fi, Superhero',
    duration: '2 jam 30 menit',
    director: 'Anthony Russo, Joe Russo',
    ageRating: 'R 13+',
    rating: null,
    watchlistCount: 156888,
    hunterBanner: '1000+ TIX HUNTER MENUNGGU-NUNGGU FILM INI!',
    promoTagline: 'Tertarik dengan film ini? Kelihatannya seru 👍 Pilih kursi terbaikmu dan nonton yuk!',
    synopsis:
      'Ketika ancaman multiversal terbesar muncul lewat sosok Victor von Doom, para pahlawan terkuat bumi dari berbagai semesta terpaksa bersatu kembali dalam pertempuran terakhir demi menyelamatkan realitas.',
    cast: ['Robert Downey Jr.', 'Chris Evans', 'Florence Pugh', 'Pedro Pascal', 'Anthony Mackie', 'Ian McKellen'],
  },
  {
    id: 'laut-bercerita',
    title: 'LAUT BERCERITA',
    poster: './assets/poster-laut-bercerita.jpg',
    status: 'now_playing',
    isPresale: false,
    rank: 2,
    chains: ['XXI', 'CGV'],
    genre: 'Drama, Sejarah',
    duration: '2 jam 21 menit',
    director: 'Yosep Anggi Noen',
    ageRating: 'R 13+',
    rating: '9.4',
    watchlistCount: 94210,
    hunterBanner: 'PILIHAN FAVORIT PENONTON MINGGU INI!',
    promoTagline: 'Adaptasi novel fenomenal Leila S. Chudori — kisah persahabatan, keluarga, dan kehilangan.',
    synopsis:
      'Biru Laut dan kawan-kawan aktivis mahasiswa di tahun 1998 memperjuangkan kebebasan di tengah bayang-bayang pengintaian, sementara sang adik, Asmara Jati, terus mencari jejak mereka yang tak kunjung pulang.',
    cast: ['Reza Rahadian', 'Yunita Siregar', 'Dian Sastrowardoyo', 'Christine Hakim', 'Arswendy Bening Swara', 'Eva Celia'],
  },
  {
    id: '3726-mdpl',
    title: '3726 MDPL',
    poster: './assets/poster-3726-mdpl.jpg',
    status: 'now_playing',
    isPresale: false,
    rank: 3,
    chains: ['XXI', 'CGV', 'Cinépolis'],
    genre: 'Drama, Romansa',
    duration: '1 jam 52 menit',
    director: 'Fajar Bustomi',
    ageRating: 'R 13+',
    rating: '8.9',
    watchlistCount: 68420,
    hunterBanner: 'FILM ROMANSA PENDAKIAN TERPOPULER!',
    promoTagline: 'Dari kaki Rinjani hingga puncak 3726 MDPL — perjalanan rasa yang tak terlupakan.',
    synopsis:
      'Rangga, ketua panitia ospek kehutanan, jatuh hati pada Andini yang menyimpan impian mendaki Gunung Rinjani. Perjalanan menuju puncak menguji ketulusan dan pilihan hidup mereka.',
    cast: ['Abun Sungkar', 'Callista Arum', 'Rey Bong', 'Jasmine Nadya'],
  },
  {
    id: 'bts-world-tour',
    title: 'BTS: YET TO COME IN CINEMAS',
    poster: './assets/poster-bts.jpg',
    status: 'now_playing',
    isPresale: true,
    rank: 27,
    chains: ['CGV', 'Cinépolis'],
    genre: 'Konser, Musik',
    duration: '2 jam 15 menit',
    director: 'Oh Yoon-dong',
    ageRating: 'SU',
    rating: '9.8',
    watchlistCount: 121540,
    hunterBanner: 'TAYANGAN EKSKLUSIF CONCERT FILM DI BIOSKOP!',
    promoTagline: 'Saksikan kemegahan konser dunia BTS secara langsung di layar lebar bioskop pilihan.',
    synopsis:
      'Pengalaman konser sinematik penuh energi dengan tata suara Dolby Atmos dan sudut kamera eksklusif dari panggung utama konser BTS.',
    cast: ['RM', 'Jin', 'SUGA', 'j-hope', 'Jimin', 'V', 'Jung Kook'],
  },
  {
    id: 'other-mommy',
    title: 'OTHER MOMMY',
    poster: './assets/poster-other-mommy.jpg',
    status: 'now_playing',
    isPresale: false,
    rank: 5,
    chains: ['XXI', 'CGV'],
    genre: 'Horor, Thriller',
    duration: '1 jam 48 menit',
    director: 'Rob Savage',
    ageRating: 'D 17+',
    rating: '8.6',
    watchlistCount: 41200,
    hunterBanner: 'HOROR TERBARU BLUMHOUSE DENGAN KETEGANGAN TINGGI!',
    promoTagline: 'Jangan pernah membuka pintu lemari saat tengah malam tiba.',
    synopsis:
      'Seorang anak kecil mulai mendengar suara misterius dari dalam lemari yang mengaku sebagai ibunya yang lain — memicu teror psikologis yang menghantui seluruh keluarga.',
    cast: ['Jessica Chastain', 'Jay Duplass', 'Dichen Lachman'],
  },
  {
    id: 'dune-messiah',
    title: 'DUNE: PART THREE',
    poster: './assets/poster-dune.jpg',
    status: 'coming_soon',
    isPresale: false,
    releaseDate: '18 Des 2026',
    chains: ['XXI', 'CGV', 'Cinépolis'],
    genre: 'Sci-Fi, Petualangan',
    duration: '2 jam 42 menit',
    director: 'Denis Villeneuve',
    ageRating: 'R 13+',
    rating: null,
    watchlistCount: 112450,
    hunterBanner: 'BABAK PENUTUP TRILOGI DUNE DI IMAX!',
    promoTagline: 'Takhta Arrakis menuntut harga yang lebih mahal dari yang dibayangkan.',
    synopsis:
      'Dua belas tahun setelah naik takhta sebagai Kaisar, Paul Atreides menghadapi konspirasi politik dari dalam dan luar Arrakis serta konsekuensi ramalannya.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Florence Pugh', 'Jason Momoa'],
  },
  {
    id: 'gxk-supernova',
    title: 'GODZILLA X KONG: SUPERNOVA',
    poster: './assets/poster-gxk-supernova.jpg',
    status: 'coming_soon',
    isPresale: false,
    releaseDate: '26 Mar 2027',
    chains: ['XXI', 'CGV', 'Cinépolis'],
    genre: 'Aksi, Sci-Fi',
    duration: '2 jam 12 menit',
    director: 'Grant Sputore',
    ageRating: 'R 13+',
    rating: null,
    watchlistCount: 96340,
    hunterBanner: 'PERTARUNGAN TITAN TERBESAR DI IMAX MARET 2027!',
    promoTagline: 'Ancaman kosmik baru memaksa Godzilla dan Kong kembali berhadapan demi nasib bumi.',
    synopsis:
      'Babak terbaru MonsterVerse mempertemukan Godzilla dan Kong menghadapi ancaman dahsyat dari luar angkasa yang mengguncang keseimbangan Hollow Earth dan permukaan bumi.',
    cast: ['Kaitlyn Dever', 'Dan Stevens', 'Jack O’Connell', 'Delroy Lindo'],
  },
  {
    id: 'star-wars-starfighter',
    title: 'STAR WARS: STARFIGHTER',
    poster: './assets/poster-starfighter.jpg',
    status: 'coming_soon',
    isPresale: false,
    releaseDate: '28 Mei 2027',
    chains: ['XXI', 'CGV', 'Cinépolis'],
    genre: 'Sci-Fi, Petualangan',
    duration: '2 jam 18 menit',
    director: 'Shawn Levy',
    ageRating: 'R 13+',
    rating: null,
    watchlistCount: 108220,
    hunterBanner: 'PETUALANGAN BARU GALAKSI STAR WARS 2027!',
    promoTagline: 'Era baru galaksi dimulai dengan misi berbahaya di tepian luar angkasa.',
    synopsis:
      'Berlatar lima tahun setelah The Rise of Skywalker, kisah mandiri ini mengikuti seorang pilot pemberani yang terjebak dalam misi pelarian lintas galaksi.',
    cast: ['Ryan Gosling', 'Mia Goth', 'Matt Smith'],
  },
  {
    id: 'beyond-spider-verse',
    title: 'SPIDER-MAN: BEYOND THE SPIDER-VERSE',
    poster: './assets/poster-spiderverse.jpg',
    status: 'coming_soon',
    isPresale: false,
    releaseDate: '18 Jun 2027',
    chains: ['XXI', 'CGV', 'Cinépolis'],
    genre: 'Animasi, Aksi',
    duration: '2 jam 25 menit',
    director: 'Bob Persichetti, Justin K. Thompson',
    ageRating: 'SU',
    rating: null,
    watchlistCount: 164810,
    hunterBanner: 'PENUTUP TRILOGI SPIDER-VERSE DI IMAX JUNI 2027!',
    promoTagline: 'Miles Morales menghadapi takdir multiverse dalam pertarungan penentuan.',
    synopsis:
      'Terjebak di semesta Earth-42 dan berhadapan dengan versi lain dirinya, Miles Morales harus menemukan jalan pulang dan menyelamatkan ayahnya bersama Gwen Stacy serta tim Spider-People.',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac', 'Jason Schwartzman'],
  },
];

export const CINEMAS = [
  {
    id: '23-paskal-cgv',
    name: '23 PASKAL SHOPPING CENTER CGV',
    chain: 'CGV',
    city: 'BANDUNG',
    address: '23 Paskal Shopping Center Lt. 3, Jl. Pasir Kaliki No. 25-27, Bandung',
    formats: [
      {
        name: 'REGULAR 2D',
        priceLabel: 'Rp41.000 - Rp46.000',
        price: 41000,
        serviceFee: 4000,
        studio: 'AUDI 2',
        times: [
          { time: '09:00' },
          { time: '10:15' },
          { time: '10:55', sub: 'INFINITY VISION', price: 46000 },
          { time: '12:00' },
          { time: '13:15', disabledOn: ['2026-12-17'] },
          { time: '15:00' },
          { time: '16:15' },
          { time: '17:05', sub: 'INFINITY VISION', price: 46000 },
          { time: '18:00' },
          { time: '19:15' },
          { time: '20:05', sub: 'INFINITY VISION', price: 46000 },
          { time: '21:00' },
        ],
      },
    ],
  },
  {
    id: 'istana-plaza-cinepolis',
    name: 'ISTANA PLAZA CINEPOLIS',
    chain: 'CINÉPOLIS',
    city: 'BANDUNG',
    address: 'Istana Plaza Lt. 3, Jl. Pasir Kaliki No. 121-123, Bandung',
    formats: [
      {
        name: 'REGULAR 2D',
        priceLabel: 'Rp28.000',
        price: 28000,
        serviceFee: 4000,
        studio: 'STUDIO 1',
        times: [{ time: '10:30' }, { time: '13:40' }, { time: '16:50' }, { time: '20:00' }],
      },
      {
        name: 'REGULAR 3D',
        priceLabel: 'Rp33.000',
        price: 33000,
        serviceFee: 4000,
        studio: 'STUDIO 3',
        times: [{ time: '11:30' }, { time: '14:40' }, { time: '17:50' }, { time: '21:00' }],
      },
    ],
  },
  {
    id: 'jatos-xxi',
    name: 'JATOS XXI',
    chain: 'XXI',
    city: 'BANDUNG',
    address: 'Jatinangor Town Square Lt. 2, Jl. Raya Jatinangor No. 150',
    formats: [
      {
        name: '2D',
        priceLabel: 'Rp25.000',
        price: 25000,
        serviceFee: 4000,
        studio: 'STUDIO 4',
        times: [
          { time: '11:45' },
          { time: '12:15' },
          { time: '12:45' },
          { time: '14:35' },
          { time: '15:05' },
          { time: '15:35' },
          { time: '17:25' },
          { time: '17:55' },
          { time: '18:25' },
          { time: '20:15' },
          { time: '20:45' },
          { time: '21:15' },
        ],
      },
    ],
  },
  {
    id: 'bec-mall-cgv',
    name: 'BEC MALL CGV',
    chain: 'CGV',
    city: 'BANDUNG',
    address: 'Bandung Electronic Center Lt. 3A, Jl. Purnawarman No. 13-15',
    formats: [
      {
        name: 'REGULAR 2D',
        priceLabel: 'Rp35.000',
        price: 35000,
        serviceFee: 4000,
        studio: 'AUDI 1',
        times: [{ time: '12:00' }, { time: '14:45' }, { time: '17:30' }, { time: '20:15' }],
      },
    ],
  },
  {
    id: 'braga-xxi',
    name: 'BRAGA XXI',
    chain: 'XXI',
    city: 'BANDUNG',
    address: 'Braga City Walk Lt. 2, Jl. Braga No. 99-101, Bandung',
    formats: [
      {
        name: '2D',
        priceLabel: 'Rp35.000',
        price: 35000,
        serviceFee: 4000,
        studio: 'STUDIO 2',
        times: [{ time: '12:30' }, { time: '15:15' }, { time: '18:00' }, { time: '20:45' }],
      },
    ],
  },
  {
    id: 'ciwalk-premiere',
    name: 'CIWALK PREMIERE',
    chain: 'XXI',
    city: 'BANDUNG',
    address: 'Cihampelas Walk Lt. 2, Jl. Cihampelas No. 160, Bandung',
    formats: [
      {
        name: 'THE PREMIERE',
        priceLabel: 'Rp75.000',
        price: 75000,
        serviceFee: 6000,
        studio: 'PREMIERE 1',
        times: [{ time: '13:00' }, { time: '16:00' }, { time: '19:00' }, { time: '21:30' }],
      },
    ],
  },
  {
    id: 'ciwalk-xxi',
    name: 'CIWALK XXI',
    chain: 'XXI',
    city: 'BANDUNG',
    address: 'Cihampelas Walk Lt. 2, Jl. Cihampelas No. 160, Bandung',
    formats: [
      {
        name: '2D',
        priceLabel: 'Rp45.000',
        price: 45000,
        serviceFee: 4000,
        studio: 'STUDIO 2',
        times: [{ time: '11:30' }, { time: '14:15' }, { time: '17:00' }, { time: '19:45' }],
      },
    ],
  },
  {
    id: 'dbotanica-xxi',
    name: "D`BOTANICA XXI",
    chain: 'XXI',
    city: 'BANDUNG',
    address: "D'Botanica Bandung Mall Lt. 2, Jl. Dr. Djunjunan No. 143-149",
    formats: [
      {
        name: '2D',
        priceLabel: 'Rp35.000',
        price: 35000,
        serviceFee: 4000,
        studio: 'STUDIO 3',
        times: [{ time: '12:15' }, { time: '15:00' }, { time: '17:45' }, { time: '20:30' }],
      },
    ],
  },
  {
    id: 'empire-xxi',
    name: 'EMPIRE XXI BANDUNG',
    chain: 'XXI',
    city: 'BANDUNG',
    address: 'Bandung Indah Plaza Lt. 3, Jl. Merdeka No. 56, Bandung',
    formats: [
      {
        name: '2D',
        priceLabel: 'Rp40.000',
        price: 40000,
        serviceFee: 4000,
        studio: 'STUDIO 1',
        times: [{ time: '12:00' }, { time: '14:50' }, { time: '17:40' }, { time: '20:30' }],
      },
    ],
  },
  {
    id: 'festival-citylink-xxi',
    name: 'FESTIVAL CITYLINK XXI',
    chain: 'XXI',
    city: 'BANDUNG',
    address: 'Festival Citylink Lt. 3, Jl. Peta No. 241, Bandung',
    formats: [
      {
        name: '2D',
        priceLabel: 'Rp35.000',
        price: 35000,
        serviceFee: 4000,
        studio: 'STUDIO 5',
        times: [{ time: '11:50' }, { time: '14:40' }, { time: '17:30' }, { time: '20:20' }],
      },
    ],
  },
];

export const PROMO_BANNERS = [
  {
    id: 'allobank',
    type: 'image',
    image: './assets/promo-allobank.png',
    title: 'Cashback 100% Biaya Admin pakai Allo Bank',
    action: 'promo_info',
  },
  {
    id: 'cancel-to-credit',
    type: 'custom_cancel',
    title: 'Fitur Baru: Cancel-to-Credit TIX ID',
    action: 'open_credit',
  },
  {
    id: 'dana-promo',
    type: 'custom_dana',
    title: 'Diskon Rp20.000 Khusus Pengguna DANA',
    action: 'promo_info',
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'TIX_CREDIT',
    name: 'TIX ID Credit',
    badge: 'BARU · SALDO KREDIT',
    supportedForCancel: true,
    description: 'Gunakan saldo TIX ID Credit dari pengembalian tiket untuk transaksi lebih hemat.',
  },
  {
    id: 'QRIS',
    name: 'QRIS',
    supportedForCancel: true,
    description: '',
  },
  {
    id: 'DANA',
    name: 'DANA',
    badge: 'Kartu Kredit/Debit Tersedia',
    supportedForCancel: true,
    description:
      'Dapatkan diskon Rp20.000 khusus untuk semua pengguna DANA dengan minimal pembelian Rp80.000. Kuota harian terbatas selama periode promo.',
  },
  {
    id: 'Indodana',
    name: 'Indodana',
    supportedForCancel: false,
    description:
      'Dapatkan discount 50% dengan Rp50.000 untuk semua pengguna dengan minimal pembelian Rp100.000. S&K berlaku.',
  },
  {
    id: 'ShopeePay',
    name: 'ShopeePay/SPayLater',
    supportedForCancel: true,
    description:
      'Diskon 50% s.d. Rp30.000 untuk semua pengguna dengan minimum transaksi Rp10.000. Cicilan 0% tersedia untuk SPayLater.',
  },
  {
    id: 'blu',
    name: 'blu by BCA Digital',
    supportedForCancel: true,
    description:
      'Pastikan akun blu Anda menggunakan nomor ponsel yang sama dengan akun TIX ID Anda. Diskon 50% s.d. Rp30.000.',
  },
];

// Preset demo tickets so evaluator can test ALL Cancel-to-Credit scenarios immediately!
export const INITIAL_TICKETS = [
  {
    id: 'tix-avengers-93869',
    orderNumber: '2130936063102185472',
    bookingCode: '93869',
    movieId: 'avengers-doomsday',
    movieTitle: 'AVENGERS: DOOMSDAY',
    poster: './assets/poster-avengers.png',
    cinemaId: 'jatos-xxi',
    cinemaName: 'JATOS XXI',
    chain: 'XXI',
    format: 'REGULAR',
    studio: 'STUDIO 4',
    dateId: '2026-12-17',
    dayName: 'Kamis',
    shortDate: '17 Des 2026',
    dateLabel: 'Kamis, 17 Des 2026',
    time: '21:15',
    cutoffLabel: '17 Des, 18:15 WIB',
    hoursBeforeShowtime: 172,
    seats: ['A7'],
    seatPrice: 25000,
    serviceFee: 4000,
    totalPaid: 29000,
    paymentMethod: 'QRIS',
    paymentSupportedForCancel: true,
    isPromo: false,
    isUsed: false,
    wasCancelledBefore: false,
    status: 'active', // 'pending' | 'active' | 'cancelled'
    qrActive: true,
    purchasedAt: '10 Des 2026, 15:04',
  },
  {
    id: 'tix-laut-74102',
    orderNumber: '2130936063102180114',
    bookingCode: '74102',
    movieId: 'laut-bercerita',
    movieTitle: 'LAUT BERCERITA',
    poster: './assets/poster-laut-bercerita.jpg',
    cinemaId: 'ciwalk-xxi',
    cinemaName: 'CIWALK XXI',
    chain: 'XXI',
    format: 'REGULAR',
    studio: 'STUDIO 2',
    dateId: '2026-12-16',
    dayName: 'Kamis',
    shortDate: '10 Des 2026',
    dateLabel: 'Kamis, 10 Des 2026',
    time: '18:00',
    cutoffLabel: '10 Des, 15:00 WIB (Lewat batas)',
    hoursBeforeShowtime: 1.5, // < 3 hours -> NOT ELIGIBLE demo!
    seats: ['F6'],
    seatPrice: 45000,
    serviceFee: 4000,
    totalPaid: 49000,
    paymentMethod: 'DANA',
    paymentSupportedForCancel: true,
    isPromo: false,
    isUsed: false,
    wasCancelledBefore: false,
    status: 'active',
    qrActive: true,
    purchasedAt: '10 Des 2026, 11:20',
  },
  {
    id: 'tix-3726-58219',
    orderNumber: '2130936063102178820',
    bookingCode: '58219',
    movieId: '3726-mdpl',
    movieTitle: '3726 MDPL',
    poster: './assets/poster-3726-mdpl.jpg',
    cinemaId: '23-paskal-cgv',
    cinemaName: '23 PASKAL SHOPPING CENTER CGV',
    chain: 'CGV',
    format: 'REGULAR 2D',
    studio: 'AUDI 2',
    dateId: '2026-12-18',
    dayName: 'Jumat',
    shortDate: '18 Des 2026',
    dateLabel: 'Jumat, 18 Des 2026',
    time: '19:15',
    cutoffLabel: 'Tidak tersedia (Tiket Promo)',
    hoursBeforeShowtime: 196,
    seats: ['D8'],
    seatPrice: 41000,
    serviceFee: 4000,
    totalPaid: 45000,
    paymentMethod: 'QRIS',
    paymentSupportedForCancel: true,
    isPromo: true, // Promo ticket -> NOT ELIGIBLE demo!
    promoLabel: 'Voucher Allo Bank Cashback',
    isUsed: false,
    wasCancelledBefore: false,
    status: 'active',
    qrActive: true,
    purchasedAt: '09 Des 2026, 19:45',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-welcome',
    title: 'Selamat Datang di TIX ID!',
    body: 'Nikmati kemudahan pesan tiket XXI, CGV, Cinépolis, dan fitur baru Cancel-to-Credit.',
    time: '10 Des 2026, 14:42',
    unread: false,
    type: 'info',
  },
];

export const INITIAL_CREDIT_HISTORY = [
  {
    id: 'cred-init-1',
    type: 'credit',
    title: 'Saldo awal TIX ID Credit',
    subtitle: 'Pengembalian tiket sebelumnya · Berlaku 12 bulan',
    date: '08 Des 2026, 19:20',
    amount: 20000,
  },
];

export function formatRp(amount) {
  const abs = Math.abs(Math.round(amount || 0));
  return 'Rp' + abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function evaluateEligibility(ticket) {
  const checks = [
    {
      id: 'unused',
      label: 'Tiket belum digunakan',
      passed: !ticket.isUsed,
      failReason: 'Tiket sudah dipindai di bioskop dan tidak dapat dibatalkan.',
    },
    {
      id: 'once',
      label: 'Belum pernah dibatalkan',
      passed: !ticket.wasCancelledBefore && ticket.status === 'active',
      failReason: 'Setiap tiket hanya dapat dibatalkan satu kali.',
    },
    {
      id: 'non_promo',
      label: 'Bukan tiket promo',
      passed: !ticket.isPromo,
      failReason: `Tiket dengan promo/voucher (${ticket.promoLabel || 'Promo'}) tidak memenuhi syarat Cancel-to-Credit.`,
    },
    {
      id: 'cutoff_3h',
      label: 'Minimal 3 jam sebelum jam tayang',
      passed: ticket.hoursBeforeShowtime >= 3,
      failReason: `Batas pembatalan 3 jam sebelum tayang telah terlewati (tersisa ${ticket.hoursBeforeShowtime} jam).`,
    },
    {
      id: 'payment_method',
      label: `Metode pembayaran ${ticket.paymentMethod} didukung`,
      passed: ticket.paymentSupportedForCancel !== false,
      failReason: `Metode pembayaran ${ticket.paymentMethod} (PayLater) belum mendukung pembatalan otomatis.`,
    },
  ];

  const eligible = checks.every((c) => c.passed);
  const failedChecks = checks.filter((c) => !c.passed);

  return { eligible, checks, failedChecks };
}

export function calculateRefund(ticket) {
  const seatSubtotal = ticket.seatPrice * ticket.seats.length;
  const serviceFeeTotal = ticket.serviceFee * ticket.seats.length;
  const totalPaid = ticket.totalPaid;
  // Approved formula: actual service fee non-refundable + 10% of ticket/seat price
  const cancellationFee = Math.round(seatSubtotal * 0.1);
  const creditAmount = Math.max(0, totalPaid - serviceFeeTotal - cancellationFee);

  return {
    totalPaid,
    seatSubtotal,
    serviceFeeTotal,
    cancellationFee,
    creditAmount,
    cancelDate: '10 Des 2026',
    expiryDate: '10 Des 2027',
  };
}
