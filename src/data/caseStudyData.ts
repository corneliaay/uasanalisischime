export interface ProfileCardItem {
  id: string;
  title: string;
  summary: string;
  detailHeading: string;
  detailPoints: string[];
}

export interface TimelineItem {
  year: string;
  label: string;
  description: string;
}

export interface DefinitionItem {
  term: string;
  definition: string;
  citationLabel: string;
  refId: number;
}

export interface FlowStep {
  id: string;
  stepNumber: number;
  title: string;
  shortDesc: string;
  detail: string;
}

export interface ArchitectureLayer {
  id: string;
  level: number;
  name: string;
  role: string;
  owner: string;
}

export interface ReferenceEntry {
  id: number;
  category:
    | 'Sumber akademik'
    | 'Sumber data perusahaan'
    | 'Sumber pendukung'
    | 'Sumber sisi kesuksesan & teknologi (2022–2026)'
    | 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)';
  authorsYear: string;
  title: string;
  source: string;
  url: string;
  fullApa: string;
}

export interface CaseHighlightItem {
  id: string;
  tag: string;
  period: string;
  title: string;
  description: string;
  metricBadge: string;
  refIds: { label: string; refId: number }[];
}

export interface SubjectiveOpinionItem {
  id: string;
  number: string;
  title: string;
  analysis: string;
}

export interface RecommendationItem {
  id: string;
  audience: string;
  title: string;
  points: string[];
}

export const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Latar Belakang', href: '#latar-belakang' },
  { label: 'Sejarah', href: '#sejarah' },
  { label: 'Teknologi', href: '#teknologi' },
  { label: 'Kejayaan & Krisis', href: '#risiko-kegagalan' },
  { label: 'Kesimpulan', href: '#kesimpulan' },
  { label: 'Profil', href: '#profil' },
  { label: 'Referensi', href: '#referensi' },
];

export const PROFILE_CARDS: ProfileCardItem[] = [
  {
    id: 'identitas',
    title: 'Identitas',
    summary:
      'Chime Financial, Inc., berkantor pusat di San Francisco, didirikan 2012 oleh Chris Britt (CEO) dan Ryan King (CTO).',
    detailHeading: 'Identitas Perusahaan',
    detailPoints: [
      'Nama resmi: Chime Financial, Inc.',
      'Kantor pusat: San Francisco, Amerika Serikat.',
      'Tahun berdiri: 2012 oleh Chris Britt (CEO) dan Ryan King (CTO).',
      'Peluncuran publik: April 2014 dengan aplikasi mobile-first tanpa biaya pemeliharaan bulanan.',
      'Status pasar modal: Tercatat di Nasdaq dengan kode saham CHYM sejak 12 Juni 2025.',
    ],
  },
  {
    id: 'model-bisnis',
    title: 'Model Bisnis',
    summary:
      'Perusahaan fintech, bukan bank. Bank mitra: The Bancorp Bank, N.A. dan Stride Bank, N.A. (anggota FDIC).',
    detailHeading: 'Kemitraan Bank Berlisensi',
    detailPoints: [
      'Chime adalah perusahaan teknologi finansial (fintech), bukan bank berlisensi.',
      'Chime mengelola antarmuka aplikasi seluler dan pengalaman pengguna.',
      'Rekening dan simpanan nasabah disediakan oleh bank mitra: The Bancorp Bank, N.A. dan Stride Bank, N.A. (anggota FDIC).',
      'Dalam prospektus resmi SEC Form S-1, Chime menegaskan statusnya sebagai perusahaan teknologi keuangan bukan bank dan bukan anggota langsung FDIC; perlindungan asuransi simpanan FDIC hingga US$250.000 disediakan melalui kedua bank mitra tersebut.',
      'Sumber pendapatan utama berasal dari biaya interchange transaksi kartu debit dan kartu kredit bermerek Chime.',
      'Pada 8 September 2026, Chime mengumumkan kesepakatan akuisisi tunai senilai US$590 juta untuk membeli Stride Bank, N.A. menuju bank charter nasional (Chime Bank, N.A., target selesai semester I 2027).',
    ],
  },
  {
    id: 'produk',
    title: 'Produk',
    summary:
      'Rekening tanpa biaya bulanan, kartu debit Visa, SpotMe (overdraft tanpa biaya), Credit Builder, MyPay, Instant Loans, Chime Prime, Chime Invest.',
    detailHeading: 'Portofolio Produk Utama',
    detailPoints: [
      'Pembayaran & transaksi: Rekening tanpa biaya bulanan, kartu debit Visa, Pay Anyone, serta SpotMe (overdraft tanpa biaya).',
      'Kredit & akses dana: Credit Builder (diluncurkan 2020 bersama Stride Bank), MyPay, dan Instant Loans.',
      'Keanggotaan & investasi: Chime Prime (diluncurkan 2024) dan Chime Invest.',
      'Get Paid Early: Pencairan gaji hingga 2 hari lebih awal bagi pengguna setoran langsung.',
      'Credit Builder (kartu kredit berjaminan tanpa bunga sejak 2020) dan MyPay (akses gaji awal hingga US$500 menjelang IPO, diluncurkan Mei 2024).',
    ],
  },
  {
    id: 'target-pasar',
    title: 'Target Pasar',
    summary:
      'Masyarakat AS berpenghasilan sekitar US$100.000 per tahun atau kurang.',
    detailHeading: 'Fokus Segmen Nasabah',
    detailPoints: [
      'Menyasar masyarakat Amerika Serikat dengan penghasilan sekitar US$100.000 per tahun atau kurang.',
      'Dirancang sebagai alternatif perbankan tradisional tanpa biaya bulanan dan tanpa saldo minimum.',
      'Melayani 10,9 juta Active Members pada kuartal III 2026.',
      'Mencakup sekitar 75% populasi dewasa AS berpendapatan hingga US$100.000/tahun melalui pendekatan aplikasi mobile-first.',
      'Per 30 September 2026, tercatat sebanyak 10,9 juta anggota aktif menggunakan layanan Chime.',
    ],
  },
  {
    id: 'pendapatan',
    title: 'Pendapatan',
    summary:
      'US$1,3 miliar (2023), US$1,7 miliar (2024); Q3 2026 sebesar US$718 juta.',
    detailHeading: 'Kinerja Pendapatan',
    detailPoints: [
      'Pendapatan tahun 2023: US$1,3 miliar.',
      'Pendapatan tahun 2024: US$1,7 miliar.',
      'Pendapatan kuartal III 2026: US$718 juta dengan laba bersih GAAP selama tiga kuartal berturut-turut.',
      'Rincian laporan tahunan: pendapatan tumbuh dari US$1,28 miliar (2023, rugi bersih US$203 juta) menjadi US$1,67 miliar (2024, rugi bersih menyusut menjadi US$25 juta).',
      'Kinerja 2025–2026: IPO Nasdaq Juni 2025 menghimpun US$864 juta, dan Q1 2026 mencetak pendapatan US$647 juta dengan laba bersih US$53 juta.',
    ],
  },
];

export const STATS_ITEMS = [
  {
    id: 'founded',
    numericTarget: 2012,
    prefix: '',
    suffix: '',
    decimals: 0,
    displayFallback: '2012',
    label: 'Tahun berdiri',
  },
  {
    id: 'members',
    numericTarget: 10.9,
    prefix: '',
    suffix: ' juta',
    decimals: 1,
    displayFallback: '10,9 juta',
    label: 'Active Members (Q3 2026)',
  },
  {
    id: 'revenue',
    numericTarget: 718,
    prefix: 'US$',
    suffix: ' juta',
    decimals: 0,
    displayFallback: 'US$718 juta',
    label: 'Pendapatan Q3 2026',
  },
  {
    id: 'gaap',
    numericTarget: 3,
    prefix: '',
    suffix: ' kuartal',
    decimals: 0,
    displayFallback: '3 kuartal',
    label: 'Laba GAAP berturut-turut',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: '2012',
    label: '2012',
    description:
      'Chris Britt dan Ryan King mendirikan Chime di San Francisco sebagai alternatif perbankan tradisional.',
  },
  {
    year: '2014',
    label: '2014',
    description:
      'Aplikasi diluncurkan ke publik (15 April), dengan kartu tanpa biaya bulanan dan tanpa saldo minimum.',
  },
  {
    year: '2015',
    label: '2015',
    description:
      'Fitur Pay Anyone untuk kirim dan terima uang tanpa biaya.',
  },
  {
    year: '2019',
    label: '2019',
    description:
      'SpotMe (overdraft tanpa biaya) diluncurkan; valuasi sekitar US$5,8 miliar.',
  },
  {
    year: '2020',
    label: '2020',
    description:
      'Credit Builder bersama Stride Bank; valuasi sekitar US$14,5 miliar.',
  },
  {
    year: '2021',
    label: '2021',
    description:
      'Putaran Seri G US$750 juta dipimpin Sequoia Capital Global Equities, valuasi sekitar US$25 miliar.',
  },
  {
    year: '2022',
    label: '2022',
    description:
      'Rencana IPO ditunda; sekitar 160 karyawan (12%) diberhentikan.',
  },
  {
    year: '2023',
    label: '2023',
    description:
      'Perpanjangan kemitraan strategis dengan The Bancorp Bank; pendapatan tercatat US$1,28 miliar dengan rugi bersih US$203 juta.',
  },
  {
    year: '2024',
    label: '2024',
    description:
      'Chime Prime diluncurkan; pendapatan 2024 mencapai US$1,7 miliar.',
  },
  {
    year: '2024-reg-mypay',
    label: 'Feb–Mei 2024',
    description:
      'Denda DFPI California US$2,5 juta (Februari) dan sanksi CFPB sebesar US$3,25 juta plus restitusi minimal US$1,3 juta (Mei), diikuti peluncuran produk MyPay hingga US$500.',
  },
  {
    year: '2025',
    label: 'Juni 2025',
    description:
      'IPO di Nasdaq (kode CHYM) pada 12 Juni dengan harga US$27 per saham; saham naik lebih dari 37% di hari pertama.',
  },
  {
    year: '2026-q1',
    label: 'Q1 2026',
    description:
      'Pendapatan kuartal I 2026 menembus US$647 juta dengan laba bersih US$53 juta; proyeksi pendapatan setahun penuh memicu lonjakan saham pada Februari 2026.',
  },
  {
    year: '2026-jul',
    label: 'Juli 2026',
    description:
      'Gelombang PHK kedua terhadap sekitar 150 karyawan (~10% dari total 1.519 staf) pada 31 Juli 2026 dengan alasan efisiensi AI dan penyederhanaan manajemen.',
  },
  {
    year: '2026-sep',
    label: '8 Sep 2026',
    description:
      'Kesepakatan akuisisi tunai Stride Bank, N.A. senilai US$590 juta diumumkan untuk bertransformasi menuju lisensi bank nasional (Chime Bank, N.A.).',
  },
  {
    year: '2026',
    label: '2026',
    description:
      'Q3 2026 pendapatan US$718 juta dan 10,9 juta Active Members; rencana akuisisi Stride Bank ditargetkan selesai semester I 2027, menunggu persetujuan regulator.',
  },
];

export const DEFINITIONS: DefinitionItem[] = [
  {
    term: 'Fintech',
    definition:
      'Penerapan teknologi pada layanan keuangan yang menciptakan model bisnis, proses, atau produk baru',
    citationLabel: 'Lynn et al., 2019',
    refId: 2,
  },
  {
    term: 'Bank digital',
    definition:
      'Bank yang layanannya diberikan terutama lewat kanal digital tanpa perlu ke cabang',
    citationLabel: 'Meier et al., 2023',
    refId: 3,
  },
  {
    term: 'Neobank',
    definition:
      'Penyedia layanan perbankan sepenuhnya daring tanpa cabang fisik, biaya operasional lebih rendah',
    citationLabel: 'Shanti et al., 2024',
    refId: 4,
  },
  {
    term: 'De-branching',
    definition: 'Pengurangan jumlah kantor cabang akibat digitalisasi',
    citationLabel: 'Carbó-Valverde et al., 2024',
    refId: 1,
  },
  {
    term: 'Perbankan digital berbasis fintech',
    definition:
      'Layanan perbankan oleh perusahaan fintech dengan antarmuka digital, bekerja sama dengan bank berlisensi',
    citationLabel: 'Lynn et al., 2019',
    refId: 2,
  },
];

export const CONCEPT_CARDS = [
  {
    id: 'digital-first',
    title: 'Digital-first',
    description: 'Seluruh layanan dirancang untuk seluler tanpa perlu mengunjungi kantor cabang.',
  },
  {
    id: 'biaya-rendah',
    title: 'Biaya operasional rendah',
    description: 'Tanpa jaringan cabang fisik, biaya tetap dapat ditekan sehingga struktur biaya lebih efisien.',
    citation: 'Shanti et al., 2024',
    refId: 4,
  },
  {
    id: 'pengalaman-pengguna',
    title: 'Berpusat pada pengalaman pengguna',
    description: 'Antarmuka dirancang agar nasabah dapat mengelola transaksi harian dengan cepat dan jelas.',
    citation: 'Carbó-Valverde et al., 2024',
    refId: 1,
  },
  {
    id: 'model-kemitraan',
    title: 'Model kemitraan',
    description: 'Perusahaan fintech mengelola aplikasi dan pengalaman pengguna bersama bank berlisensi sebagai penerbit rekening.',
    citation: 'Lynn et al., 2019',
    refId: 2,
  },
];

export const FLOW_STEPS: FlowStep[] = [
  {
    id: 'daftar',
    stepNumber: 1,
    title: 'Daftar lewat aplikasi',
    shortDesc: 'Pembukaan akun dimulai sepenuhnya dari ponsel.',
    detail:
      'Calon nasabah mengunduh aplikasi Chime dan mengisi data pendaftaran secara daring tanpa datang ke kantor cabang.',
  },
  {
    id: 'ekyc',
    stepNumber: 2,
    title: 'Verifikasi identitas (e-KYC)',
    shortDesc: 'Pemeriksaan identitas berlangsung secara elektronik.',
    detail:
      'Sistem melakukan verifikasi identitas elektronik (e-KYC) dan autentikasi berlapis untuk memenuhi kepatuhan sebelum akun aktif.',
  },
  {
    id: 'rekening',
    stepNumber: 3,
    title: 'Bank mitra menerbitkan rekening',
    shortDesc: 'The Bancorp Bank atau Stride Bank bertindak sebagai penerbit.',
    detail:
      'Setelah verifikasi selesai, bank mitra berlisensi anggota FDIC menerbitkan rekening dan menyimpan dana nasabah secara resmi.',
  },
  {
    id: 'transaksi',
    stepNumber: 4,
    title: 'Transaksi diproses lewat API dan jaringan pembayaran',
    shortDesc: 'Koneksi API menghubungkan Chime, bank mitra, dan jaringan kartu.',
    detail:
      'Saat kartu debit Visa atau fitur transfer digunakan, instruksi transaksi mengalir melalui integrasi API menuju infrastruktur bank mitra dan jaringan pembayaran.',
  },
  {
    id: 'notifikasi',
    stepNumber: 5,
    title: 'Saldo dan notifikasi diperbarui hampir real-time',
    shortDesc: 'Nasabah langsung melihat pembaruan di aplikasi.',
    detail:
      'Setelah transaksi diproses, aplikasi memperbarui tampilan saldo dan mengirimkan notifikasi kepada nasabah hampir seketika.',
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'antarmuka',
    level: 1,
    name: 'Antarmuka (aplikasi)',
    role: 'Menyajikan tampilan saldo, kartu, notifikasi, dan interaksi harian nasabah.',
    owner: 'Chime Financial',
  },
  {
    id: 'logika',
    level: 2,
    name: 'Logika bisnis',
    role: 'Mengatur aturan produk seperti SpotMe, Credit Builder, Pay Anyone, dan analitik.',
    owner: 'Chime Financial',
  },
  {
    id: 'integrasi',
    level: 3,
    name: 'Integrasi (API)',
    role: 'Menghubungkan sistem aplikasi Chime dengan sistem inti perbankan secara terstruktur.',
    owner: 'Lapisan penghubung',
  },
  {
    id: 'infrastruktur',
    level: 4,
    name: 'Infrastruktur perbankan (bank mitra)',
    role: 'Mengelola rekening resmi, penyimpanan dana, dan kepatuhan regulasi FDIC.',
    owner: 'The Bancorp Bank & Stride Bank',
  },
  {
    id: 'jaringan',
    level: 5,
    name: 'Jaringan pembayaran',
    role: 'Menyalurkan otorisasi dan penyelesaian transaksi kartu serta transfer antarbank.',
    owner: 'Jaringan Visa & sistem kliring',
  },
];

export const SUPPORTING_TECHNOLOGIES = [
  'Cloud computing',
  'API/open banking',
  'e-KYC dan autentikasi berlapis',
  'Analitik data/AI',
  'Keamanan siber',
];

export const REFERENCES: ReferenceEntry[] = [
  {
    id: 1,
    category: 'Sumber akademik',
    authorsYear: 'Carbó-Valverde, S., Cuadros-Solas, P. J., Rodríguez-Fernández, F., & Sánchez-Béjar, J. J. (2024).',
    title: 'Digital innovation and de-branching in the banking industry: Customer perception and satisfaction.',
    source: 'Global Policy, 15(S1), 8–20.',
    url: 'https://doi.org/10.1111/1758-5899.13313',
    fullApa:
      'Carbó-Valverde, S., Cuadros-Solas, P. J., Rodríguez-Fernández, F., & Sánchez-Béjar, J. J. (2024). Digital innovation and de-branching in the banking industry: Customer perception and satisfaction. Global Policy, 15(S1), 8–20. https://doi.org/10.1111/1758-5899.13313',
  },
  {
    id: 2,
    category: 'Sumber akademik',
    authorsYear: 'Lynn, T., Mooney, J. G., Rosati, P., & Cummins, M. (Eds.). (2019).',
    title: 'Disrupting finance: FinTech and strategy in the 21st century.',
    source: 'Palgrave Macmillan.',
    url: 'https://doi.org/10.1007/978-3-030-02330-0',
    fullApa:
      'Lynn, T., Mooney, J. G., Rosati, P., & Cummins, M. (Eds.). (2019). Disrupting finance: FinTech and strategy in the 21st century. Palgrave Macmillan. https://doi.org/10.1007/978-3-030-02330-0',
  },
  {
    id: 3,
    category: 'Sumber akademik',
    authorsYear: 'Meier, H. B., Marthinsen, J. E., Gantenbein, P. A., et al. (2023).',
    title: 'Swiss finance: Banking, finance, and digitalization.',
    source: 'Springer.',
    url: 'https://doi.org/10.1007/978-3-031-23194-0',
    fullApa:
      'Meier, H. B., Marthinsen, J. E., Gantenbein, P. A., et al. (2023). Swiss finance: Banking, finance, and digitalization. Springer. https://doi.org/10.1007/978-3-031-23194-0',
  },
  {
    id: 4,
    category: 'Sumber akademik',
    authorsYear: 'Shanti, R., Siregar, H., Zulbainarni, N., & Tony. (2024).',
    title: "Revolutionizing banking: Neobanks' digital transformation for enhanced efficiency.",
    source: 'Journal of Risk and Financial Management, 17(5), 188.',
    url: 'https://doi.org/10.3390/jrfm17050188',
    fullApa:
      "Shanti, R., Siregar, H., Zulbainarni, N., & Tony. (2024). Revolutionizing banking: Neobanks' digital transformation for enhanced efficiency. Journal of Risk and Financial Management, 17(5), 188. https://doi.org/10.3390/jrfm17050188",
  },
  {
    id: 5,
    category: 'Sumber data perusahaan',
    authorsYear: 'Chime Financial, Inc. (2026, November 4).',
    title: 'Chime reports third quarter 2026 financial results.',
    source: 'Chime Newsroom.',
    url: 'https://www.chime.com/newsroom/chime-reports-third-quarter-2026-financial-results/',
    fullApa:
      'Chime Financial, Inc. (2026, November 4). Chime reports third quarter 2026 financial results. https://www.chime.com/newsroom/chime-reports-third-quarter-2026-financial-results/',
  },
  {
    id: 6,
    category: 'Sumber data perusahaan',
    authorsYear: 'Chime. (n.d.).',
    title: 'About us.',
    source: 'Chime.',
    url: 'https://www.chime.com/about-us/',
    fullApa: 'Chime. (n.d.). About us. https://www.chime.com/about-us/',
  },
  {
    id: 7,
    category: 'Sumber data perusahaan',
    authorsYear: 'Davis Polk. (2025).',
    title: 'Chime $993.6 million IPO.',
    source: 'Davis Polk.',
    url: 'https://www.davispolk.com/experience/chime-9936-million-ipo',
    fullApa:
      'Davis Polk. (2025). Chime $993.6 million IPO. https://www.davispolk.com/experience/chime-9936-million-ipo',
  },
  {
    id: 8,
    category: 'Sumber pendukung',
    authorsYear: 'Entrepreneur. (2025).',
    title: 'How banking app Chime went from broke to IPO billions.',
    source: 'Entrepreneur.',
    url: 'https://www.entrepreneur.com/business-news/how-banking-app-chime-went-from-broke-to-ipo-billions/493263',
    fullApa:
      'Entrepreneur. (2025). How banking app Chime went from broke to IPO billions. https://www.entrepreneur.com/business-news/how-banking-app-chime-went-from-broke-to-ipo-billions/493263',
  },
  {
    id: 9,
    category: 'Sumber pendukung',
    authorsYear: 'SiliconANGLE. (2025, June 12).',
    title: 'Chime jumps 37% in Nasdaq debut after raising $700M in IPO.',
    source: 'SiliconANGLE.',
    url: 'https://siliconangle.com/2025/06/12/chime-closes-37-nasdaq-debut-raising-700m-ipo/',
    fullApa:
      'SiliconANGLE. (2025, June 12). Chime jumps 37% in Nasdaq debut after raising $700M in IPO. https://siliconangle.com/2025/06/12/chime-closes-37-nasdaq-debut-raising-700m-ipo/',
  },
  {
    id: 10,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Amazon Web Services (AWS). (n.d.).',
    title: 'Chime Financial Case Study.',
    source: 'AWS Case Studies.',
    url: 'https://aws.amazon.com/id/solutions/case-studies/chime-financial-case-study/',
    fullApa:
      'Amazon Web Services (AWS). (n.d.). Chime Financial Case Study. https://aws.amazon.com/id/solutions/case-studies/chime-financial-case-study/',
  },
  {
    id: 11,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Amazon Web Services (AWS) Big Data Blog. (n.d.).',
    title: 'How Chime Financial Uses AWS to Build a Serverless Stream Analytics Platform and Defeat Fraudsters.',
    source: 'AWS Big Data Blog.',
    url: 'https://aws.amazon.com/id/blogs/big-data/how-chime-financial-uses-aws-to-build-a-serverless-stream-analytics-platform-and-defeat-fraudsters/',
    fullApa:
      'Amazon Web Services (AWS) Big Data Blog. (n.d.). How Chime Financial Uses AWS to Build a Serverless Stream Analytics Platform and Defeat Fraudsters. https://aws.amazon.com/id/blogs/big-data/how-chime-financial-uses-aws-to-build-a-serverless-stream-analytics-platform-and-defeat-fraudsters/',
  },
  {
    id: 12,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Banking Dive. (2026).',
    title: 'How Chime Overcame Trust Challenges Deploying AI Agent Jade.',
    source: 'Banking Dive.',
    url: 'https://www.bankingdive.com/news/how-chime-overcame-trust-challenges-deploying-ai-agent-jade/819673/',
    fullApa:
      'Banking Dive. (2026). How Chime Overcame Trust Challenges Deploying AI Agent Jade. https://www.bankingdive.com/news/how-chime-overcame-trust-challenges-deploying-ai-agent-jade/819673/',
  },
  {
    id: 13,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Business Insider. (2025, November).',
    title: 'Chime CMO on Using AI to Speed Up Ad Production and Reduce Agency Costs.',
    source: 'Business Insider.',
    url: 'https://www.businessinsider.com/chime-cmo-ai-speed-up-ad-production-reduce-agency-costs-2025-11',
    fullApa:
      'Business Insider. (2025, November). Chime CMO on Using AI to Speed Up Ad Production and Reduce Agency Costs. https://www.businessinsider.com/chime-cmo-ai-speed-up-ad-production-reduce-agency-costs-2025-11',
  },
  {
    id: 14,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'TechCrunch. (2020, June 30).',
    title: 'U.S. Challenger Bank Chime Launches Credit Builder, a Credit Card That Works More Like Debit.',
    source: 'TechCrunch.',
    url: 'https://techcrunch.com/2020/06/30/u-s-challenger-bank-chime-launches-credit-builder-a-credit-card-that-works-more-like-debit/',
    fullApa:
      'TechCrunch. (2020, June 30). U.S. Challenger Bank Chime Launches Credit Builder, a Credit Card That Works More Like Debit. https://techcrunch.com/2020/06/30/u-s-challenger-bank-chime-launches-credit-builder-a-credit-card-that-works-more-like-debit/',
  },
  {
    id: 15,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Shevlin, R. (2020, November 16).',
    title: 'How $14 Billion Chime Is Dominating Digital Banking—And All Of Banking.',
    source: 'Forbes.',
    url: 'http://forbes.com/sites/ronshevlin/2020/11/16/how-14-billion-chime-is-dominating-digital-banking-and-all-of-banking/',
    fullApa:
      'Shevlin, R. (2020, November 16). How $14 Billion Chime Is Dominating Digital Banking—And All Of Banking. Forbes. http://forbes.com/sites/ronshevlin/2020/11/16/how-14-billion-chime-is-dominating-digital-banking-and-all-of-banking/',
  },
  {
    id: 16,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Forbes Australia. (n.d.).',
    title: "Inside Chime: America's Biggest Digital Bank.",
    source: 'Forbes Australia.',
    url: 'https://www.forbes.com.au/news/investing/inside-chime-americas-biggest-digital-bank/',
    fullApa:
      "Forbes Australia. (n.d.). Inside Chime: America's Biggest Digital Bank. https://www.forbes.com.au/news/investing/inside-chime-americas-biggest-digital-bank/",
  },
  {
    id: 17,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'TechCrunch. (2017, September 27).',
    title: 'Chime Raises $18 Million for Mobile Banking Without the Fees.',
    source: 'TechCrunch.',
    url: 'https://techcrunch.com/2017/09/27/chime-raises-18-million-for-mobile-banking-without-the-fees/',
    fullApa:
      'TechCrunch. (2017, September 27). Chime Raises $18 Million for Mobile Banking Without the Fees. https://techcrunch.com/2017/09/27/chime-raises-18-million-for-mobile-banking-without-the-fees/',
  },
  {
    id: 18,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Reuters. (2024, May 14).',
    title: 'Digital Bank Chime Debuts Advance-Wage Product Ahead of Anticipated IPO.',
    source: 'Reuters.',
    url: 'https://www.reuters.com/business/finance/digital-bank-chime-debuts-advance-wage-product-ahead-anticipated-ipo-2024-05-14/',
    fullApa:
      'Reuters. (2024, May 14). Digital Bank Chime Debuts Advance-Wage Product Ahead of Anticipated IPO. https://www.reuters.com/business/finance/digital-bank-chime-debuts-advance-wage-product-ahead-anticipated-ipo-2024-05-14/',
  },
  {
    id: 19,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'The Bancorp Investor Relations. (2023).',
    title: 'The Bancorp and Chime Extend Partnership.',
    source: 'The Bancorp, Inc.',
    url: 'https://investors.thebancorp.com/press-releases/news-details/2023/The-Bancorp-and-Chime-Extend-Partnership/default.aspx',
    fullApa:
      'The Bancorp Investor Relations. (2023). The Bancorp and Chime Extend Partnership. https://investors.thebancorp.com/press-releases/news-details/2023/The-Bancorp-and-Chime-Extend-Partnership/default.aspx',
  },
  {
    id: 20,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Reuters. (2026, September 9).',
    title: 'Chime Surges 11% as Stride Deal Puts Fintech on Path to Bank Charter.',
    source: 'Reuters.',
    url: 'https://www.reuters.com/legal/transactional/chime-surges-11-stride-deal-puts-fintech-path-bank-charter-2026-09-09/',
    fullApa:
      'Reuters. (2026, September 9). Chime Surges 11% as Stride Deal Puts Fintech on Path to Bank Charter. https://www.reuters.com/legal/transactional/chime-surges-11-stride-deal-puts-fintech-path-bank-charter-2026-09-09/',
  },
  {
    id: 21,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Reuters. (2025, June 12).',
    title: 'Chime Set for Long-Awaited Market Debut After $864 Million US IPO.',
    source: 'Reuters.',
    url: 'https://www.reuters.com/business/finance/chime-set-long-awaited-market-debut-after-864-million-us-ipo-2025-06-12/',
    fullApa:
      'Reuters. (2025, June 12). Chime Set for Long-Awaited Market Debut After $864 Million US IPO. https://www.reuters.com/business/finance/chime-set-long-awaited-market-debut-after-864-million-us-ipo-2025-06-12/',
  },
  {
    id: 22,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Casperson, N. (2026, June 25).',
    title: 'The AI Race in Fintech Comes Down to One Thing: Trust.',
    source: 'Forbes.',
    url: 'https://www.forbes.com/sites/nicolecasperson/2026/06/25/the-ai-race-in-fintech-comes-down-to-one-thing-trust/',
    fullApa:
      'Casperson, N. (2026, June 25). The AI Race in Fintech Comes Down to One Thing: Trust. Forbes. https://www.forbes.com/sites/nicolecasperson/2026/06/25/the-ai-race-in-fintech-comes-down-to-one-thing-trust/',
  },
  {
    id: 23,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Reuters. (2026, February 25).',
    title: 'Fintech Chime Sees 2026 Revenue Above Estimates on Strong Demand, Shares Surge.',
    source: 'Reuters.',
    url: 'https://www.reuters.com/business/finance/fintech-chime-sees-2026-revenue-above-estimates-strong-demand-shares-surge-2026-02-25/',
    fullApa:
      'Reuters. (2026, February 25). Fintech Chime Sees 2026 Revenue Above Estimates on Strong Demand, Shares Surge. https://www.reuters.com/business/finance/fintech-chime-sees-2026-revenue-above-estimates-strong-demand-shares-surge-2026-02-25/',
  },
  {
    id: 24,
    category: 'Sumber sisi kesuksesan & teknologi (2022–2026)',
    authorsYear: 'Reuters. (2025, May 13).',
    title: 'Digital Banking Startup Chime Files for US IPO.',
    source: 'Reuters.',
    url: 'https://www.reuters.com/business/digital-banking-startup-chime-files-us-ipo-2025-05-13',
    fullApa:
      'Reuters. (2025, May 13). Digital Banking Startup Chime Files for US IPO. https://www.reuters.com/business/digital-banking-startup-chime-files-us-ipo-2025-05-13',
  },
  {
    id: 25,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Consumer Financial Protection Bureau (CFPB Newsroom). (2024, May 7).',
    title: 'CFPB Takes Action Against Chime Financial for Illegally Delaying Consumer Refunds.',
    source: 'CFPB.',
    url: 'https://www.consumerfinance.gov/archive/newsroom/cfpb-takes-action-against-chime-financial-for-illegally-delaying-consumer-refunds/',
    fullApa:
      'Consumer Financial Protection Bureau (CFPB Newsroom). (2024, May 7). CFPB Takes Action Against Chime Financial for Illegally Delaying Consumer Refunds. https://www.consumerfinance.gov/archive/newsroom/cfpb-takes-action-against-chime-financial-for-illegally-delaying-consumer-refunds/',
  },
  {
    id: 26,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Consumer Financial Protection Bureau (CFPB Enforcement Actions). (2024, May 7).',
    title: 'Enforcement Action: Chime Financial, Inc.',
    source: 'CFPB.',
    url: 'https://www.consumerfinance.gov/enforcement/actions/chime-financial-inc/',
    fullApa:
      'Consumer Financial Protection Bureau (CFPB Enforcement Actions). (2024, May 7). Enforcement Action: Chime Financial, Inc. https://www.consumerfinance.gov/enforcement/actions/chime-financial-inc/',
  },
  {
    id: 27,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Retail Banker International. (2024, May 7).',
    title: 'CFPB Takes Action Against Chime Financial for Delaying Consumer Refunds.',
    source: 'Retail Banker International.',
    url: 'https://www.retailbankerinternational.com/news/cfpb-takes-action-against-chime-financial-for-delaying-consumer-refunds/',
    fullApa:
      'Retail Banker International. (2024, May 7). CFPB Takes Action Against Chime Financial for Delaying Consumer Refunds. https://www.retailbankerinternational.com/news/cfpb-takes-action-against-chime-financial-for-delaying-consumer-refunds/',
  },
  {
    id: 28,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Banking Dive. (2024, February 28).',
    title: 'Chime to Pay California Regulator $2.5M Over Customer Service Flaws.',
    source: 'Banking Dive.',
    url: 'https://www.bankingdive.com/news/chime-california-dfpi-2-5-million-customer-service-2021/708723/',
    fullApa:
      'Banking Dive. (2024, February 28). Chime to Pay California Regulator $2.5M Over Customer Service Flaws. https://www.bankingdive.com/news/chime-california-dfpi-2-5-million-customer-service-2021/708723/',
  },
  {
    id: 29,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: "California's Credit Unions. (2024, March 13).",
    title: 'Chime Financial to Pay Fine, Improve Customer Service Standards.',
    source: 'Compliance Corner.',
    url: 'https://www.californiascreditunions.org/compliance-corner/chime-financial-to-pay-fine-improve-customer-service-standards/',
    fullApa:
      "California's Credit Unions. (2024, March 13). Chime Financial to Pay Fine, Improve Customer Service Standards. https://www.californiascreditunions.org/compliance-corner/chime-financial-to-pay-fine-improve-customer-service-standards/",
  },
  {
    id: 30,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Dodd Frank Update. (2024, March 19).',
    title: 'Chime Ordered to Pay $2.5 Million for Poor Complaint Handling.',
    source: 'Dodd Frank Update.',
    url: 'https://www.doddfrankupdate.com/dfu/articlesdfu/chime-ordered-to-pay-25-million-for-poor-complaint-90898.aspx',
    fullApa:
      'Dodd Frank Update. (2024, March 19). Chime Ordered to Pay $2.5 Million for Poor Complaint Handling. https://www.doddfrankupdate.com/dfu/articlesdfu/chime-ordered-to-pay-25-million-for-poor-complaint-90898.aspx',
  },
  {
    id: 31,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'TechCrunch. (2022, November 2).',
    title: 'Digital Bank Chime Is Cutting Costs Across the Board – Including 12% of Staff.',
    source: 'TechCrunch.',
    url: 'https://techcrunch.com/2022/11/02/digital-bank-chime-is-cutting-costs-across-the-board-including-12-of-staff/',
    fullApa:
      'TechCrunch. (2022, November 2). Digital Bank Chime Is Cutting Costs Across the Board – Including 12% of Staff. https://techcrunch.com/2022/11/02/digital-bank-chime-is-cutting-costs-across-the-board-including-12-of-staff/',
  },
  {
    id: 32,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Banking Dive. (2022, November 2).',
    title: 'Digital Bank Chime Cuts 12% of Workforce.',
    source: 'Banking Dive.',
    url: 'https://www.bankingdive.com/news/digital-bank-chime-cuts-12-of-workforce/635635/',
    fullApa:
      'Banking Dive. (2022, November 2). Digital Bank Chime Cuts 12% of Workforce. https://www.bankingdive.com/news/digital-bank-chime-cuts-12-of-workforce/635635/',
  },
  {
    id: 33,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'TechCrunch. (2025, June 2).',
    title: 'Chime, Last Valued at $25B, Aims for $11B in Upcoming IPO.',
    source: 'TechCrunch.',
    url: 'https://techcrunch.com/2025/06/02/chime-last-valued-at-25b-aims-for-11b-in-upcoming-ipo/',
    fullApa:
      'TechCrunch. (2025, June 2). Chime, Last Valued at $25B, Aims for $11B in Upcoming IPO. https://techcrunch.com/2025/06/02/chime-last-valued-at-25b-aims-for-11b-in-upcoming-ipo/',
  },
  {
    id: 34,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'FNEX Institutional Research. (2025, January 13).',
    title: 'Chime Gears Up for 2025 IPO: A Closer Look at the Fintech Pioneer.',
    source: 'FNEX.',
    url: 'https://fnex.com/chime-gears-up-for-2025-ipo-a-closer-look-at-the-fintech-pioneer/',
    fullApa:
      'FNEX Institutional Research. (2025, January 13). Chime Gears Up for 2025 IPO: A Closer Look at the Fintech Pioneer. https://fnex.com/chime-gears-up-for-2025-ipo-a-closer-look-at-the-fintech-pioneer/',
  },
  {
    id: 35,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'U.S. Securities and Exchange Commission (SEC EDGAR). (2025, May).',
    title: 'Chime Financial, Inc. Form S-1 Registration Statement.',
    source: 'SEC EDGAR.',
    url: 'https://www.sec.gov/Archives/edgar/data/1795586/000162828025025059/chimefinancialinc-sx1wq1da.htm',
    fullApa:
      'U.S. Securities and Exchange Commission (SEC EDGAR). (2025, May). Chime Financial, Inc. Form S-1 Registration Statement. https://www.sec.gov/Archives/edgar/data/1795586/000162828025025059/chimefinancialinc-sx1wq1da.htm',
  },
  {
    id: 36,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'Banking Dive. (2025, May 14).',
    title: 'Chime Files for IPO.',
    source: 'Banking Dive.',
    url: 'https://www.bankingdive.com/news/chime-files-for-ipo-sec-nasdaq-chym/748152/',
    fullApa:
      'Banking Dive. (2025, May 14). Chime Files for IPO. https://www.bankingdive.com/news/chime-files-for-ipo-sec-nasdaq-chym/748152/',
  },
  {
    id: 37,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'AI Layoffs & SEC/WARN Filings Tracker. (2026, November 30).',
    title: 'Chime Layoffs 2026: Was AI the Reason?',
    source: 'AI Layoffs Tracker.',
    url: 'https://ailayoffs.org/companies/chime',
    fullApa:
      'AI Layoffs & SEC/WARN Filings Tracker. (2026, November 30). Chime Layoffs 2026: Was AI the Reason? https://ailayoffs.org/companies/chime',
  },
  {
    id: 38,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'BankingNewsAI Layoffs Monitor. (2026, November 30).',
    title: 'Bank Layoffs 2026: Notices and Announcements by Date.',
    source: 'BankingNewsAI.',
    url: 'https://www.bankingnewsai.com/layoffs/2026',
    fullApa:
      'BankingNewsAI Layoffs Monitor. (2026, November 30). Bank Layoffs 2026: Notices and Announcements by Date. https://www.bankingnewsai.com/layoffs/2026',
  },
  {
    id: 39,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'BankingNewsAI Incident & Regulatory Tracker. (2026, October 21).',
    title: "Chime Applicants' Face-Scan Suit Against ID Vendor Incode.",
    source: 'BankingNewsAI.',
    url: 'https://www.bankingnewsai.com/ai-incidents/chime-2023-incode-bipa-face-scan-suit',
    fullApa:
      "BankingNewsAI Incident & Regulatory Tracker. (2026, October 21). Chime Applicants' Face-Scan Suit Against ID Vendor Incode. https://www.bankingnewsai.com/ai-incidents/chime-2023-incode-bipa-face-scan-suit",
  },
  {
    id: 40,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'BankingNewsAI Risk & Strategy Brief. (2026, November 11).',
    title: 'Chime AI Strategy (2026): Use Cases, Regulatory Oversight & Model Risk.',
    source: 'BankingNewsAI.',
    url: 'https://www.bankingnewsai.com/fintech/chime',
    fullApa:
      'BankingNewsAI Risk & Strategy Brief. (2026, November 11). Chime AI Strategy (2026): Use Cases, Regulatory Oversight & Model Risk. https://www.bankingnewsai.com/fintech/chime',
  },
  {
    id: 41,
    category: 'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
    authorsYear: 'HostTracker Uptime Monitor. (2026, September 23).',
    title: 'Chime Outage Incident Log (September–October 2026).',
    source: 'HostTracker.',
    url: 'https://www.host-tracker.com/en/is-chime-down/incidents/2026-09-23-0811',
    fullApa:
      'HostTracker Uptime Monitor. (2026, September 23). Chime Outage Incident Log (September–October 2026). https://www.host-tracker.com/en/is-chime-down/incidents/2026-09-23-0811',
  },
];

export const SUCCESS_HIGHLIGHTS: CaseHighlightItem[] = [
  {
    id: 'aws-fraud',
    tag: 'INFRASTRUKTUR CLOUD',
    period: '2022–2026',
    title: 'Arsitektur Cloud & Deteksi Fraud Real-Time',
    description:
      'Chime membangun platform analitik streaming serverless di atas Amazon Web Services (AWS) untuk memproses transaksi secara real-time dan memblokir penipuan siber tanpa menurunkan kenyamanan nasabah.',
    metricBadge: 'Serverless AWS Real-Time',
    refIds: [
      { label: 'AWS Case Study', refId: 10 },
      { label: 'AWS Big Data Blog', refId: 11 },
    ],
  },
  {
    id: 'ai-jade',
    tag: 'AI LAYANAN & PEMASARAN',
    period: '2025–2026',
    title: 'Implementasi Agen AI Jade & AI Generatif',
    description:
      'Mengoperasikan agen AI Jade yang menangani sekitar 70% interaksi dukungan pelanggan, meningkatkan rasio penyelesaian masalah lebih dari 40 poin persentase, dan memangkas cost-to-serve hingga 60% dengan tetap menjaga eskalasi ke agen manusia; pada akhir 2025 tim pemasaran juga memanfaatkan AI generatif untuk mempercepat produksi iklan dan menekan biaya agensi.',
    metricBadge: '70% Interaksi · -60% Biaya',
    refIds: [
      { label: 'Banking Dive, 2026', refId: 12 },
      { label: 'Business Insider, 2025', refId: 13 },
      { label: 'Forbes, 2026', refId: 22 },
    ],
  },
  {
    id: 'mypay-bancorp',
    tag: 'INOVASI PRODUK',
    period: '2023–2025',
    title: 'Inovasi MyPay & Penguatan Kemitraan Bank',
    description:
      'Memperpanjang kemitraan strategis dengan The Bancorp Bank (2023) dan meluncurkan produk akses gaji awal MyPay hingga US$500 (Mei 2024), yang mendorong rata-rata frekuensi transaksi anggota aktif mencapai 54 kali per bulan pada awal 2025.',
    metricBadge: '54 Transaksi / Bulan',
    refIds: [
      { label: 'The Bancorp, 2023', refId: 19 },
      { label: 'Reuters, 2024', refId: 18 },
    ],
  },
  {
    id: 'ipo-nasdaq',
    tag: 'PASAR MODAL',
    period: '2025–2026',
    title: 'Keberhasilan IPO Nasdaq 2025 & Kinerja Pasar 2026',
    description:
      'Sukses menghimpun US$864 juta pada IPO AS Juni 2025 (kode CHYM) setelah pengajuan S-1 Mei 2025, lalu memproyeksikan pendapatan 2026 di atas estimasi analis dengan capaian US$647 juta pada Q1 2026 (laba bersih US$53 juta) sehingga memicu lonjakan harga saham pada Februari 2026.',
    metricBadge: 'IPO US$864 Juta · Q1 US$647 Juta',
    refIds: [
      { label: 'Reuters, Mei 2025', refId: 24 },
      { label: 'Reuters, Jun 2025', refId: 21 },
      { label: 'Reuters, Feb 2026', refId: 23 },
    ],
  },
  {
    id: 'stride-acquisition',
    tag: 'TRANSFORMASI LISENSI',
    period: '8 Sep 2026',
    title: 'Langkah Strategis Kemandirian Lisensi Bank',
    description:
      'Mengumumkan kesepakatan akuisisi tunai atas Stride Bank, N.A. senilai US$590 juta guna mengakhiri ketergantungan pada skema sewa infrastruktur bank mitra, mempercepat peluncuran produk, serta memperbaiki margin ekonomi jangka panjang melalui Chime Bank, N.A.',
    metricBadge: 'Akuisisi US$590 Juta',
    refIds: [{ label: 'Reuters, Sep 2026', refId: 20 }],
  },
];

export const FAILURE_CASES: CaseHighlightItem[] = [
  {
    id: 'phk-2022',
    tag: 'RESTRUKTURISASI AWAL',
    period: '2 November 2022',
    title: 'Gelombang PHK Massal Pertama (12% Tenaga Kerja)',
    description:
      'Di tengah tekanan makroekonomi dan pengetatan biaya di sektor teknologi keuangan, Chime menunda rencana penawaran umum perdana dan memangkas 12% tenaga kerjanya atau sekitar 160 karyawan pada 2 November 2022.',
    metricBadge: '-160 Karyawan (12%)',
    refIds: [
      { label: 'TechCrunch, 2022', refId: 31 },
      { label: 'Banking Dive, 2022', refId: 32 },
    ],
  },
  {
    id: 'dfpi-2024',
    tag: 'SANKSI NEGARA BAGIAN',
    period: 'Februari 2024',
    title: 'Sanksi Regulator California (DFPI) atas Penanganan Keluhan',
    description:
      'California Department of Financial Protection and Innovation (DFPI) menjatuhkan denda sebesar US$2,5 juta karena Chime dinilai melanggar California Consumer Financial Protection Law akibat buruknya akurasi serta lambatnya penanganan keluhan transaksi nasabah.',
    metricBadge: 'Denda US$2,5 Juta',
    refIds: [
      { label: 'Banking Dive, Feb 2024', refId: 28 },
      { label: 'CCUL, Mar 2024', refId: 29 },
      { label: 'Dodd Frank Update, 2024', refId: 30 },
    ],
  },
  {
    id: 'cfpb-2024',
    tag: 'SANKSI FEDERAL',
    period: '7 Mei 2024',
    title: 'Sanksi Regulator Federal (CFPB) atas Penahanan Pengembalian Dana',
    description:
      'Consumer Financial Protection Bureau (CFPB) menjatuhkan perintah penegakan hukum berupa denda perdata US$3,25 juta serta ganti rugi konsumen minimal US$1,3 juta (minimal US$150 bagi nasabah dengan sisa saldo >US$10 yang tertahan >14 hari). Chime terbukti melanggar Consumer Financial Protection Act of 2010 karena menahan pengembalian dana rekening tertutup selama berminggu-minggu hingga berbulan-bulan, sehingga ribuan nasabah kesulitan memenuhi kebutuhan dasar dan terpaksa mengambil pinjaman berbunga tinggi.',
    metricBadge: 'Denda US$3,25 Juta + Restitusi ≥US$1,3 Juta',
    refIds: [
      { label: 'CFPB Newsroom, 2024', refId: 25 },
      { label: 'CFPB Enforcement, 2024', refId: 26 },
      { label: 'RBI, 2024', refId: 27 },
    ],
  },
  {
    id: 'valuasi-ipo-2025',
    tag: 'KOREKSI VALUASI',
    period: 'Juni 2025',
    title: 'Anjloknya Valuasi IPO Lebih dari 50% dari Puncak 2021',
    description:
      'Setelah sempat menyandang valuasi puncak US$24,93 miliar (~US$25 miliar) pada pendanaan Seri G 2021 dengan rugi bersih US$200 juta akibat beban pemasaran besar, Chime terpaksa memasang harga indikatif IPO di kisaran US$24–US$26 per saham dengan kapitalisasi pasar sekitar US$11,2 miliar pada Juni 2025—terkoreksi lebih dari separuh dari valuasi tertingginya.',
    metricBadge: 'US$24,93M → ~US$11,2M (-55%)',
    refIds: [
      { label: 'TechCrunch, Jun 2025', refId: 33 },
      { label: 'FNEX Research, 2025', refId: 34 },
    ],
  },
  {
    id: 'keterbatasan-baas',
    tag: 'RISIKO STRUKTURAL BAAS',
    period: 'Mei 2025 – Sep 2026',
    title: 'Keterbatasan Struktural Model Kemitraan Bank',
    description:
      'Dalam prospektus resmi SEC Form S-1 (Mei 2025) dan pernyataan CEO Chris Britt (September 2026), Chime mengakui bahwa ketergantungan pada bank mitra membatasi kecepatan peluncuran produk, memicu risiko kepatuhan berlapis, dan menekan margin unit hingga mendorong akuisisi Stride Bank senilai US$590 juta.',
    metricBadge: 'Friksi Kepatuhan & Margin',
    refIds: [
      { label: 'SEC Form S-1, 2025', refId: 35 },
      { label: 'Banking Dive, Mei 2025', refId: 36 },
      { label: 'Reuters, Sep 2026', refId: 20 },
    ],
  },
  {
    id: 'biometrik-outage',
    tag: 'PRIVASI & KEANDALAN SISTEM',
    period: '2023–Oktober 2026',
    title: 'Gugatan Hukum Privasi Biometrik & Gangguan Layanan Teknis',
    description:
      'Chime menghadapi gugatan class action di Illinois terkait pemindaian biometrik wajah pendaftar melalui vendor verifikasi identitas Incode di bawah UU BIPA, serta tercatat mengalami insiden gangguan akses layanan (outage) pada September dan Oktober 2026.',
    metricBadge: 'Gugatan BIPA & Outage 2026',
    refIds: [
      { label: 'BankingNewsAI BIPA, 2026', refId: 39 },
      { label: 'BankingNewsAI Risk, 2026', refId: 40 },
      { label: 'HostTracker, 2026', refId: 41 },
    ],
  },
  {
    id: 'phk-ai-2026',
    tag: 'RESTRUKTURISASI BERBASIS AI',
    period: '31 Juli 2026',
    title: 'Gelombang PHK Kedua & Restrukturisasi Berbasis AI',
    description:
      'Setelah mengklaim 84% kode dikirim dengan bantuan AI tanpa menambah pegawai pada Q1 2026, Chime kembali memangkas sekitar 150 karyawan (~10% dari total 1.519 staf) pada 31 Juli 2026—termasuk 135 pekerja di San Francisco berdasarkan California WARN Notice—dengan alasan efisiensi AI dan penyederhanaan struktur manajemen.',
    metricBadge: '-150 Karyawan (~10%)',
    refIds: [
      { label: 'AI Layoffs Tracker, 2026', refId: 37 },
      { label: 'BankingNewsAI Layoffs, 2026', refId: 38 },
    ],
  },
];

export const SUBJECTIVE_OPINIONS: SubjectiveOpinionItem[] = [
  {
    id: 'opini-ux-backoffice',
    number: '01',
    title: 'Keunggulan Antarmuka & Cloud Tidak Menjamin Kematangan Tata Kelola Back-Office',
    analysis:
      'Keberhasilan Chime membangun pengalaman seluler yang intuitif, deteksi penipuan berbasis serverless AWS, serta agen AI Jade terbukti menekan biaya layanan secara drastis. Namun, sanksi DFPI (US$2,5 juta) dan CFPB (US$3,25 juta plus restitusi minimal US$1,3 juta) menunjukkan adanya kesenjangan antara kecanggihan front-end dengan disiplin operasional back-office dalam menangani sengketa dan pengembalian dana nasabah.',
  },
  {
    id: 'opini-baas-batas',
    number: '02',
    title: 'Model Banking-as-a-Service (BaaS) Efektif di Fase Awal, tetapi Rentan saat Skala Membesar',
    analysis:
      'Skema "sewa infrastruktur lisensi bank" memungkinkan Chime bertumbuh cepat tanpa beban modal pendirian bank pada dekade pertamanya. Akan tetapi, ketika basis pengguna melampaui 10 juta anggota aktif, ketergantungan pada pihak ketiga memicu friksi kepatuhan berlapis, perlambatan inovasi produk, dan tekanan margin unit—yang pada akhirnya memaksa Chime mengakuisisi Stride Bank senilai US$590 juta demi memiliki kendali penuh atas lisensi perbankan.',
  },
  {
    id: 'opini-ai-hitl',
    number: '03',
    title: 'Otomatisasi AI di Sektor Keuangan Memerlukan Pengawasan Manusia & Audit Risiko Model',
    analysis:
      'Klaim efisiensi pengkodean dan penanganan 70% interaksi pelanggan melalui AI yang diikuti gelombang PHK 2026 menandakan pergeseran struktural tenaga kerja fintech. Dalam konteks layanan keuangan yang menyentuh hak finansial masyarakat rentan, otomasi AI tidak boleh sepenuhnya menggantikan human-in-the-loop dan audit risiko model (model risk management), agar kecepatan efisiensi biaya tidak mengorbankan keadilan serta akurasi penyelesaian keluhan konsumen.',
  },
];

export const RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'saran-fintech',
    audience: 'Untuk Perusahaan Fintech & Neobank',
    title: 'Penguatan Kepatuhan & SLA Operasional Sejak Fase Pertumbuhan',
    points: [
      'Menetapkan Service Level Agreement (SLA) yang ketat dan transparan untuk penyelesaian sengketa serta pengembalian dana rekening yang ditutup agar tidak memicu pelanggaran perlindungan konsumen.',
      'Menjaga keseimbangan antara adopsi AI untuk efisiensi biaya dengan mekanisme eskalasi manusia (human-in-the-loop) dan audit privasi biometrik pada vendor e-KYC.',
      'Menyiapkan peta jalan tata kelola jangka panjang—termasuk opsi integrasi vertikal menuju kepemilikan lisensi bank apabila skala bisnis melampaui batas efisiensi model BaaS.',
    ],
  },
  {
    id: 'saran-regulator',
    audience: 'Untuk Regulator & Pengawas Industri',
    title: 'Pengawasan Kemitraan BaaS & Tata Kelola Risiko Model AI',
    points: [
      'Memperketat pengawasan terhadap perjanjian kemitraan antara fintech non-bank dan bank sponsor berlisensi FDIC agar akuntabilitas penanganan keluhan nasabah tidak terpecah.',
      'Mewajibkan audit berkala atas keandalan sistem (uptime), keamanan data biometrik pendaftar, serta transparansi algoritma AI yang dipakai dalam layanan pelanggan dan keputusan akses dana.',
    ],
  },
];
