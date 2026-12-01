export type SocialPlatform = 'X' | 'Instagram' | 'TikTok' | 'Facebook';
export type CrisisLevel = 'rendah' | 'sedang' | 'tinggi' | 'belum_ditentukan';

export type FlowchartStage =
  | 'mention_sentimen'
  | 'indikasi_krisis'
  | 'lanjut_monitoring'
  | 'klasifikasi_level'
  | 'tim_krisis_aktif'
  | 'balas_via_admin'
  | 'rilis_pernyataan'
  | 'pantau_respons'
  | 'perbarui_respons'
  | 'evaluasi_sop';

export type ApprovalStatus = 'Draft' | 'Menunggu Persetujuan' | 'Disetujui';
export type PublishStatus = 'Belum Dipublikasikan' | 'Sudah Dipublikasikan';

export interface EscalationLog {
  id: string;
  time: string;
  actor: string;
  action: string;
  note: string;
}

export interface OfficialStatement {
  title: string;
  fakta: string;
  empati: string;
  tindakan: string;
  approvalStatus: ApprovalStatus;
  publishStatus: PublishStatus;
  publishedChannel?: string;
  publishedAt?: string;
  updatedAt?: string;
}

export interface CrisisCase {
  id: string;
  title: string;
  platform: SocialPlatform;
  author: string;
  excerpt: string;
  timestamp: string;
  reach: number;
  sentimentScore: number; // -100 to +100
  negativePct: number;
  afterNegativePct: number;
  mentionVolume: number;
  stage: FlowchartStage;
  level: CrisisLevel;
  indikasiKrisis: boolean | null;
  krisisMereda: boolean | null;
  classificationReasons: string[];
  crisisTeamActive: boolean;
  handlingStatus: string;
  pic: string;
  adminReply?: string;
  escalationHistory: EscalationLog[];
  statement: OfficialStatement;
  sopLesson: string;
}

export const INITIAL_CRISIS_CASES: CrisisCase[] = [
  {
    id: 'KR-2026-01',
    title: 'Gangguan Transaksi Pembayaran & Saldo Terpotong Ganda',
    platform: 'X',
    author: '@konsumen_kritis',
    excerpt:
      'Sudah 3 jam layanan pembayaran error tapi saldo terpotong dua kali, belum ada klarifikasi resmi dari pihak perusahaan.',
    timestamp: '14:12 WIB',
    reach: 48200,
    sentimentScore: -78,
    negativePct: 76,
    afterNegativePct: 48,
    mentionVolume: 342,
    stage: 'rilis_pernyataan',
    level: 'tinggi',
    indikasiKrisis: true,
    krisisMereda: null,
    classificationReasons: [
      'Lonjakan 342 mention negatif dalam 2 jam terakhir di X dan TikTok.',
      'Rasio sentimen negatif mencapai 76% dengan potensi dampak kepercayaan layanan.',
      'Keluhan melibatkan isu finansial pelanggan dan mulai diangkat akun komunitas besar.',
    ],
    crisisTeamActive: true,
    handlingStatus: 'Tim Krisis Aktif — Menunggu Rilis Resmi',
    pic: 'Kepala Divisi Humas & Tim Krisis IT',
    escalationHistory: [
      {
        id: 'LOG-101',
        time: '14:15 WIB',
        actor: 'Admin Monitoring Humas',
        action: 'Deteksi Lonjakan Mention',
        note: 'Terdeteksi indikasi krisis pada kata kunci gangguan pembayaran (reach 48.200).',
      },
      {
        id: 'LOG-102',
        time: '14:22 WIB',
        actor: 'Koordinator Humas',
        action: 'Klasifikasi Level Tinggi & Aktifkan Tim Krisis',
        note: 'Ditingkatkan ke level Tinggi karena menyangkut dana pelanggan. Eskalasi ke Kepala Divisi Humas & IT.',
      },
      {
        id: 'LOG-103',
        time: '14:35 WIB',
        actor: 'Kepala Divisi Humas',
        action: 'Penyusunan Pernyataan Resmi',
        note: 'Draft klarifikasi berbasis Fakta, Empati, dan Tindakan disusun untuk persetujuan pimpinan.',
      },
    ],
    statement: {
      title: 'Klarifikasi Resmi Terkait Kendala Sinkronisasi Sistem Pembayaran',
      fakta:
        'Terjadi gangguan sinkronisasi pada gateway pembayaran pada pukul 11.30–13.45 WIB yang memengaruhi sebagian transaksi pengguna.',
      empati:
        'Kami memohon maaf atas ketidaknyamanan dan kekhawatiran yang dialami pelanggan terdampak.',
      tindakan:
        'Sistem transaksi telah dipulihkan sepenuhnya dan pengembalian dana terpotong ganda diproses otomatis maksimal 1x24 jam.',
      approvalStatus: 'Menunggu Persetujuan',
      publishStatus: 'Belum Dipublikasikan',
      updatedAt: '14:35 WIB',
    },
    sopLesson:
      'Siapkan holding statement teknis maksimal 30 menit setelah konfirmasi gangguan sistem pembayaran.',
  },
  {
    id: 'KR-2026-02',
    title: 'Keluhan Kemasan Produk Rusak saat Pengiriman Reguler',
    platform: 'TikTok',
    author: '@ulasan_harian',
    excerpt:
      'Video unboxing kemasan produk yang penyok di pengiriman ekspedisi reguler mulai ramai dikomentari warganet.',
    timestamp: '13:45 WIB',
    reach: 15450,
    sentimentScore: -38,
    negativePct: 44,
    afterNegativePct: 24,
    mentionVolume: 86,
    stage: 'klasifikasi_level',
    level: 'sedang',
    indikasiKrisis: true,
    krisisMereda: null,
    classificationReasons: [
      'Video ulasan mencapai 15.450 tayangan dengan 86 komentar bernada kecewa.',
      'Isu bersifat lokal pada mitra ekspedisi tertentu, belum berdampak pada seluruh lini produk.',
      'Memerlukan respons cepat admin serta koordinasi tim logistik.',
    ],
    crisisTeamActive: false,
    handlingStatus: 'Klasifikasi Level Sedang — Siap Balas Admin',
    pic: 'Admin Media Sosial & Layanan Pelanggan',
    escalationHistory: [
      {
        id: 'LOG-201',
        time: '13:50 WIB',
        actor: 'Admin Monitoring Humas',
        action: 'Identifikasi Indikasi Krisis',
        note: 'Komentar pada konten TikTok @ulasan_harian meningkat dalam 1 jam terakhir.',
      },
    ],
    statement: {
      title: 'Tanggapan Resmi Terkait Standar Pengemasan Pengiriman',
      fakta:
        'Ditemukan beberapa paket mengalami kerusakan kemasan akibat penanganan selama proses transit ekspedisi.',
      empati:
        'Kami menghargai masukan pelanggan dan memohon maaf atas pengalaman penerimaan paket yang kurang baik.',
      tindakan:
        'Pelanggan terdampak dapat mengajukan penggantian unit gratis melalui kanal layanan resmi, dan kami memperketat lapisan pelindung kemasan.',
      approvalStatus: 'Draft',
      publishStatus: 'Belum Dipublikasikan',
    },
    sopLesson: '',
  },
  {
    id: 'KR-2026-03',
    title: 'Pertanyaan Publik Mengenai Jadwal Promo & Layanan Cabang',
    platform: 'Instagram',
    author: '@komunitas_lokal',
    excerpt:
      'Banyak pertanyaan seputar jadwal promo akhir bulan dan jam operasional layanan di kolom komentar Instagram.',
    timestamp: '12:50 WIB',
    reach: 4290,
    sentimentScore: 22,
    negativePct: 12,
    afterNegativePct: 10,
    mentionVolume: 34,
    stage: 'balas_via_admin',
    level: 'rendah',
    indikasiKrisis: true,
    krisisMereda: null,
    classificationReasons: [
      'Mayoritas komentar bersifat informatif dan rasa ingin tahu publik (sentimen negatif hanya 12%).',
      'Tidak ada ancaman reputasi maupun pemberitaan negatif lanjutan.',
    ],
    crisisTeamActive: false,
    handlingStatus: 'Balas via Admin (Respons Cepat Standar)',
    pic: 'Admin Instagram Resmi',
    adminReply:
      'Halo Kak, terima kasih antusiasmenya. Informasi lengkap jadwal promo dan jam layanan cabang sudah kami sematkan pada tautan bio dan sorotan Instagram.',
    escalationHistory: [
      {
        id: 'LOG-301',
        time: '12:55 WIB',
        actor: 'Admin Instagram',
        action: 'Klasifikasi Rendah & Respons Cepat',
        note: 'Ditangani langsung dengan jawaban standar admin tanpa aktivasi tim krisis.',
      },
    ],
    statement: {
      title: 'Informasi Layanan & Jadwal Promo Resmi',
      fakta: 'Informasi promo akhir bulan berlaku di seluruh kanal resmi sesuai ketentuan.',
      empati: 'Terima kasih atas antusiasme dan perhatian pelanggan terhadap program kami.',
      tindakan: 'Admin merespons langsung komentar dan menyematkan panduan lengkap di sorotan.',
      approvalStatus: 'Disetujui',
      publishStatus: 'Sudah Dipublikasikan',
      publishedChannel: 'Instagram (@official)',
      publishedAt: '13:05 WIB',
    },
    sopLesson: 'Sediakan pin komentar FAQ promo setiap kali kampanye akhir bulan diluncurkan.',
  },
  {
    id: 'KR-2026-04',
    title: 'Klarifikasi Isu Pemutusan Kemitraan Distributor Daerah',
    platform: 'Facebook',
    author: 'Forum UMKM Nusantara',
    excerpt:
      'Diskusi di grup Facebook mengenai rumor pengurangan mitra distributor daerah berhasil diredam setelah rilis klarifikasi resmi.',
    timestamp: '09:30 WIB',
    reach: 64100,
    sentimentScore: 18,
    negativePct: 68,
    afterNegativePct: 14,
    mentionVolume: 215,
    stage: 'evaluasi_sop',
    level: 'tinggi',
    indikasiKrisis: true,
    krisisMereda: true,
    classificationReasons: [
      'Rumor menyebar di grup komunitas Facebook dan dikutip dua portal berita daerah.',
      'Sentimen negatif awal mencapai 68% sebelum klarifikasi resmi dirilis.',
    ],
    crisisTeamActive: true,
    handlingStatus: 'Selesai & Dievaluasi (Krisis Mereda)',
    pic: 'Direktur Komunikasi & Tim Legal',
    escalationHistory: [
      {
        id: 'LOG-401',
        time: '09:35 WIB',
        actor: 'Admin Monitoring Humas',
        action: 'Deteksi Isu Kemitraan',
        note: 'Unggahan forum Facebook mendapat 215 komentar bernada khawatir.',
      },
      {
        id: 'LOG-402',
        time: '09:45 WIB',
        actor: 'Kepala Divisi Humas',
        action: 'Aktifkan Tim Krisis & Eskalasi Direksi',
        note: 'Tim Legal dan Komunikasi menyusun pernyataan resmi tiga pilar.',
      },
      {
        id: 'LOG-403',
        time: '10:30 WIB',
        actor: 'Direktur Komunikasi',
        action: 'Publikasi Pernyataan Resmi',
        note: 'Rilis dipublikasikan di portal resmi, Facebook, dan X.',
      },
      {
        id: 'LOG-404',
        time: '12:00 WIB',
        actor: 'Tim Monitoring',
        action: 'Krisis Dinyatakan Mereda',
        note: 'Sentimen negatif turun drastis dari 68% menjadi 14%. Masuk tahap evaluasi SOP.',
      },
    ],
    statement: {
      title: 'Penegasan Keberlanjutan Kemitraan Distributor Daerah Tahun 2026',
      fakta:
        'Pembaruan kontrak distribusi dilakukan untuk standardisasi mutu layanan tanpa pengurangan jumlah mitra aktif.',
      empati:
        'Kami menghargai kekhawatiran mitra daerah atas keberlanjutan kerja sama usaha.',
      tindakan:
        'Perusahaan membuka pusat informasi kemitraan dan menerbitkan FAQ resmi bagi seluruh distributor.',
      approvalStatus: 'Disetujui',
      publishStatus: 'Sudah Dipublikasikan',
      publishedChannel: 'Website Resmi, Facebook, X',
      publishedAt: '10:30 WIB',
    },
    sopLesson:
      'Kirimkan memo penjelasan internal kepada seluruh mitra daerah minimal 48 jam sebelum pembaruan kebijakan kontrak diumumkan ke publik.',
  },
  {
    id: 'KR-2026-05',
    title: 'Ulasan Positif Program Edukasi Literasi Digital Komunitas',
    platform: 'Instagram',
    author: '@ruang_edukasi',
    excerpt:
      'Apresiasi peserta terhadap kegiatan literasi digital perusahaan di tiga kota berjalan kondusif tanpa indikasi isu negatif.',
    timestamp: '08:20 WIB',
    reach: 9200,
    sentimentScore: 64,
    negativePct: 5,
    afterNegativePct: 5,
    mentionVolume: 48,
    stage: 'lanjut_monitoring',
    level: 'rendah',
    indikasiKrisis: false,
    krisisMereda: null,
    classificationReasons: [
      'Sentimen positif dominan (+64) dengan hanya 5% komentar netral/kritis ringan.',
      'Tidak ditemukan indikasi krisis; masuk jalur Lanjut Monitoring.',
    ],
    crisisTeamActive: false,
    handlingStatus: 'Lanjut Monitoring (Non-Krisis)',
    pic: 'Admin Monitoring Humas',
    escalationHistory: [
      {
        id: 'LOG-501',
        time: '08:25 WIB',
        actor: 'Admin Monitoring Humas',
        action: 'Triage: Tidak Ada Indikasi Krisis',
        note: 'Ditandai aman dan tetap dipantau berkala sesuai alur flowchart.',
      },
    ],
    statement: {
      title: 'Ringkasan Apresiasi Program Literasi',
      fakta: 'Program berjalan lancar di 3 kota.',
      empati: 'Terima kasih atas dukungan komunitas.',
      tindakan: 'Lanjutkan pemantauan reguler.',
      approvalStatus: 'Draft',
      publishStatus: 'Belum Dipublikasikan',
    },
    sopLesson: '',
  },
];

export type PeriodFilter = '24h' | '7d' | '30d';

export interface TrendDataPoint {
  label: string;
  mentions: {
    X: number;
    Instagram: number;
    TikTok: number;
    Facebook: number;
  };
  sentimentPct: {
    negatif: number;
    netral: number;
    positif: number;
  };
}

export const TREND_SERIES: Record<PeriodFilter, TrendDataPoint[]> = {
  '24h': [
    {
      label: '04:00',
      mentions: { X: 22, Instagram: 14, TikTok: 18, Facebook: 9 },
      sentimentPct: { negatif: 18, netral: 44, positif: 38 },
    },
    {
      label: '08:00',
      mentions: { X: 38, Instagram: 25, TikTok: 30, Facebook: 42 },
      sentimentPct: { negatif: 32, netral: 38, positif: 30 },
    },
    {
      label: '10:00',
      mentions: { X: 64, Instagram: 32, TikTok: 44, Facebook: 68 },
      sentimentPct: { negatif: 54, netral: 28, positif: 18 },
    },
    {
      label: '12:00',
      mentions: { X: 95, Instagram: 48, TikTok: 62, Facebook: 45 },
      sentimentPct: { negatif: 49, netral: 31, positif: 20 },
    },
    {
      label: '14:00',
      mentions: { X: 182, Instagram: 54, TikTok: 86, Facebook: 38 },
      sentimentPct: { negatif: 64, netral: 22, positif: 14 },
    },
    {
      label: '16:00',
      mentions: { X: 118, Instagram: 41, TikTok: 58, Facebook: 29 },
      sentimentPct: { negatif: 46, netral: 32, positif: 22 },
    },
  ],
  '7d': [
    {
      label: 'Sen',
      mentions: { X: 145, Instagram: 110, TikTok: 95, Facebook: 78 },
      sentimentPct: { negatif: 22, netral: 42, positif: 36 },
    },
    {
      label: 'Sel',
      mentions: { X: 168, Instagram: 124, TikTok: 112, Facebook: 84 },
      sentimentPct: { negatif: 26, netral: 40, positif: 34 },
    },
    {
      label: 'Rab',
      mentions: { X: 210, Instagram: 138, TikTok: 140, Facebook: 115 },
      sentimentPct: { negatif: 38, netral: 36, positif: 26 },
    },
    {
      label: 'Kam',
      mentions: { X: 290, Instagram: 152, TikTok: 196, Facebook: 148 },
      sentimentPct: { negatif: 51, netral: 29, positif: 20 },
    },
    {
      label: 'Jum',
      mentions: { X: 420, Instagram: 175, TikTok: 242, Facebook: 162 },
      sentimentPct: { negatif: 58, netral: 25, positif: 17 },
    },
    {
      label: 'Sab',
      mentions: { X: 312, Instagram: 140, TikTok: 185, Facebook: 120 },
      sentimentPct: { negatif: 42, netral: 33, positif: 25 },
    },
    {
      label: 'Min',
      mentions: { X: 245, Instagram: 128, TikTok: 152, Facebook: 98 },
      sentimentPct: { negatif: 34, netral: 37, positif: 29 },
    },
  ],
  '30d': [
    {
      label: 'Minggu 1',
      mentions: { X: 820, Instagram: 610, TikTok: 540, Facebook: 430 },
      sentimentPct: { negatif: 19, netral: 43, positif: 38 },
    },
    {
      label: 'Minggu 2',
      mentions: { X: 940, Instagram: 685, TikTok: 620, Facebook: 490 },
      sentimentPct: { negatif: 28, netral: 39, positif: 33 },
    },
    {
      label: 'Minggu 3',
      mentions: { X: 1380, Instagram: 790, TikTok: 890, Facebook: 640 },
      sentimentPct: { negatif: 52, netral: 28, positif: 20 },
    },
    {
      label: 'Minggu 4',
      mentions: { X: 1120, Instagram: 710, TikTok: 740, Facebook: 520 },
      sentimentPct: { negatif: 37, netral: 35, positif: 28 },
    },
  ],
};

export interface FlowchartNodeMapping {
  id: FlowchartStage;
  stepNumber: string;
  flowchartLabel: string;
  symbolType: 'Start / End' | 'Input / Output' | 'Keputusan (Decision)' | 'Proses (Process)';
  appFeature: string;
  correlationExplanation: string;
}

export const FLOWCHART_MAPPINGS: FlowchartNodeMapping[] = [
  {
    id: 'mention_sentimen',
    stepNumber: '01',
    flowchartLabel: 'Mention Sentimen (Mention, Komentar, Tren)',
    symbolType: 'Input / Output',
    appFeature: 'Menu Ringkasan, Tren Sentimen & Mention Terbaru',
    correlationExplanation:
      'Mengumpulkan mention, komentar, dan lonjakan tren dari X, Instagram, TikTok, dan Facebook ke satu dashboard pemantauan terpusat.',
  },
  {
    id: 'indikasi_krisis',
    stepNumber: '02',
    flowchartLabel: 'Indikasi krisis? (Ya / Tidak)',
    symbolType: 'Keputusan (Decision)',
    appFeature: 'Panel Triage Indikasi Krisis',
    correlationExplanation:
      'Analis humas meninjau persentase sentimen negatif dan jangkauan untuk menentukan apakah isu berpotensi menjadi krisis.',
  },
  {
    id: 'lanjut_monitoring',
    stepNumber: '03',
    flowchartLabel: 'Tidak → Lanjut monitoring',
    symbolType: 'Proses (Process)',
    appFeature: 'Status Monitoring Normal (Loop Pemantauan)',
    correlationExplanation:
      'Isu non-krisis dicatat sebagai aman dan tetap berada dalam pemantauan berkala.',
  },
  {
    id: 'klasifikasi_level',
    stepNumber: '04',
    flowchartLabel: 'Klasifikasi level krisis (Rendah / Sedang / Tinggi)',
    symbolType: 'Input / Output',
    appFeature: 'Modul Klasifikasi Krisis & Indikator Pendukung',
    correlationExplanation:
      'Menetapkan level krisis Rendah, Sedang, atau Tinggi beserta alasan pendukung berbasis data.',
  },
  {
    id: 'tim_krisis_aktif',
    stepNumber: '05A',
    flowchartLabel: 'Krisis tinggi? Ya → Tim Krisis Aktif & Eskalasi ke atasan',
    symbolType: 'Proses (Process)',
    appFeature: 'Tombol Aktifkan Tim Krisis & Riwayat Eskalasi',
    correlationExplanation:
      'Mengaktifkan tim lintas divisi, mencatat penanggung jawab, dan merekam log eskalasi ke pimpinan.',
  },
  {
    id: 'balas_via_admin',
    stepNumber: '05B',
    flowchartLabel: 'Krisis tinggi? Tidak → Balas via admin (Respons cepat standar)',
    symbolType: 'Proses (Process)',
    appFeature: 'Modul Respons Cepat Admin Media Sosial',
    correlationExplanation:
      'Untuk level Rendah atau Sedang, admin memberikan respons cepat standar tanpa perlu aktivasi tim krisis penuh.',
  },
  {
    id: 'rilis_pernyataan',
    stepNumber: '06',
    flowchartLabel: 'Rilis pernyataan resmi (Fakta, empati, tindakan)',
    symbolType: 'Input / Output',
    appFeature: 'Pengelolaan Pernyataan Resmi & Status Persetujuan',
    correlationExplanation:
      'Membuat, mengedit, menyimpan draft, melacak persetujuan pimpinan, dan mencatat publikasi pernyataan resmi.',
  },
  {
    id: 'pantau_respons',
    stepNumber: '07',
    flowchartLabel: 'Pantau Respons Publik (Sentimen dan Jangkauan)',
    symbolType: 'Proses (Process)',
    appFeature: 'Grafik Perkembangan Sentimen Sebelum & Sesudah',
    correlationExplanation:
      'Memantau perubahan persepsi publik setelah klarifikasi dirilis untuk menilai efektivitas penanganan.',
  },
  {
    id: 'perbarui_respons',
    stepNumber: '08',
    flowchartLabel: 'Krisis mereda? Tidak → Perbarui Respons & Kembali Memantau',
    symbolType: 'Proses (Process)',
    appFeature: 'Revisi Pernyataan & Siklus Pemantauan Ulang',
    correlationExplanation:
      'Jika sentimen negatif belum turun, tim memperbarui pesan klarifikasi dan kembali memantau respons publik.',
  },
  {
    id: 'evaluasi_sop',
    stepNumber: '09',
    flowchartLabel: 'Krisis mereda? Ya → Evaluasi dan Laporan (Pelajaran untuk SOP)',
    symbolType: 'Proses (Process)',
    appFeature: 'Halaman Evaluasi, Laporan Kronologi & Unduh Laporan',
    correlationExplanation:
      'Menyajikan ringkasan kronologi, perubahan sentimen, catatan evaluasi SOP, dan unduhan laporan.',
  },
];

export interface IterativePhase {
  step: string;
  phase: string;
  indonesianTitle: string;
  activityInApp: string;
  outputArtifact: string;
}

export const ITERATIVE_PHASES: IterativePhase[] = [
  {
    step: '01',
    phase: 'Initial Planning',
    indonesianTitle: 'Perencanaan Tampilan Dashboard',
    activityInApp:
      'Menentukan identitas visual Dark Navy (#172554), Ungu (#7C3AED), dan Turquoise (#14B8A6) serta struktur 5 menu utama dashboard.',
    outputArtifact: 'Konsep tata letak sidebar, kartu metrik, dan hierarki informasi.',
  },
  {
    step: '02',
    phase: 'Planning',
    indonesianTitle: 'Perencanaan Siklus Fitur',
    activityInApp:
      'Membagi pengembangan menjadi modul Monitoring Media Sosial, Klasifikasi & Eskalasi, Pengelolaan Pernyataan Resmi, dan Laporan.',
    outputArtifact: 'Peta jalan modul berdasarkan alur flowchart kelompok.',
  },
  {
    step: '03',
    phase: 'Requirements',
    indonesianTitle: 'Identifikasi Kebutuhan Flowchart',
    activityInApp:
      'Memastikan seluruh 5 tahapan utama (Monitoring → Klasifikasi Level → Eskalasi → Rilis Pernyataan → Evaluasi) terakomodasi tanpa mengubah urutan.',
    outputArtifact: 'Daftar kebutuhan fungsi tiap halaman.',
  },
  {
    step: '04',
    phase: 'Analysis & Design',
    indonesianTitle: 'Sketsa & Perancangan Antarmuka',
    activityInApp:
      'Menyusun wireframe low-fidelity sebelum diimplementasikan menjadi komponen grafik, tabel mention, dan timeline progres.',
    outputArtifact: 'Sketsa A/B dan rancangan komponen dashboard.',
  },
  {
    step: '05',
    phase: 'Implementation',
    indonesianTitle: 'Pengembangan Fitur',
    activityInApp:
      'Membangun filter platform (X, Instagram, TikTok, Facebook), grafik interaktif, aktivasi Tim Krisis, editor pernyataan resmi, dan ekspor laporan.',
    outputArtifact: 'Aplikasi dashboard Krisis PR Hub terintegrasi.',
  },
  {
    step: '06',
    phase: 'Testing',
    indonesianTitle: 'Pengujian Fungsi',
    activityInApp:
      'Menguji filter periode/platform, penambahan mention baru, perubahan level krisis, pembaruan timeline otomatis, serta unduhan laporan.',
    outputArtifact: 'Verifikasi seluruh alur tombol dan grafik berfungsi konsisten.',
  },
  {
    step: '07',
    phase: 'Evaluation',
    indonesianTitle: 'Evaluasi Hasil Pengujian',
    activityInApp:
      'Meninjau keterbacaan banner peringatan, kejelasan warna krisis tinggi/sedang, serta kelengkapan catatan kronologi dan SOP.',
    outputArtifact: 'Daftar penyempurnaan antarmuka dan alur kerja.',
  },
  {
    step: '08',
    phase: 'Development (Refinement)',
    indonesianTitle: 'Perbaikan Tampilan & Fitur',
    activityInApp:
      'Menyelaraskan komponen tanpa merusak fitur sebelumnya agar siap didemonstrasikan pada tugas praktik perkuliahan.',
    outputArtifact: 'Rilis dashboard Krisis PR Hub yang stabil dan siap demo.',
  },
];

export const STAGE_LABELS: Record<FlowchartStage, string> = {
  mention_sentimen: 'Mention & Sentimen',
  indikasi_krisis: 'Indikasi Krisis?',
  lanjut_monitoring: 'Lanjut Monitoring',
  klasifikasi_level: 'Klasifikasi Level',
  tim_krisis_aktif: 'Tim Krisis Aktif',
  balas_via_admin: 'Balas via Admin',
  rilis_pernyataan: 'Rilis Pernyataan Resmi',
  pantau_respons: 'Pantau Respons Publik',
  perbarui_respons: 'Perbarui Respons',
  evaluasi_sop: 'Evaluasi & Laporan SOP',
};

export const LEVEL_LABELS: Record<CrisisLevel, string> = {
  belum_ditentukan: 'Belum Ditentukan',
  rendah: 'Rendah',
  sedang: 'Sedang',
  tinggi: 'Tinggi',
};

export function getTimelineStepIndex(stage: FlowchartStage): 1 | 2 | 3 | 4 | 5 {
  switch (stage) {
    case 'mention_sentimen':
    case 'indikasi_krisis':
    case 'lanjut_monitoring':
      return 1; // Monitoring
    case 'klasifikasi_level':
      return 2; // Klasifikasi Level
    case 'tim_krisis_aktif':
    case 'balas_via_admin':
      return 3; // Eskalasi / Penanganan
    case 'rilis_pernyataan':
    case 'pantau_respons':
    case 'perbarui_respons':
      return 4; // Rilis Pernyataan & Pantau
    case 'evaluasi_sop':
      return 5; // Evaluasi
  }
}
