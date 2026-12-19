import type {
  ExperienceItem,
  HonorItem,
  ProjectCategory,
  ProjectItem,
  ResearchPublication,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE_DATA = {
  name: 'Zaki Yamani Quthub',
  shortName: 'Zaki Quthub',
  headline: 'Full-Stack Web & Machine Learning',
  university: 'Teknik Informatika, FASILKOM Universitas Sriwijaya',
  cohort: '2024 – Sekarang',
  location: 'Jambi & Indralaya',
  email: 'qhtbzaki@gmail.com',
  githubUrl: 'https://github.com/kaita937',
  githubHandle: 'github.com/kaita937',
  linkedinUrl: 'https://www.linkedin.com/in/zaki-yamani-quthub-a00912326',
  linkedinHandle: 'linkedin.com/in/zaki-yamani-quthub',
  cvUrl: '/CV_Zaki_Yamani_Quthub.pdf',
  avatarSrc: '/images/hero-portrait.png',
  bio: 'Mahasiswa Teknik Informatika Universitas Sriwijaya yang membangun aplikasi web full-stack, sistem pencarian semantik, dan model Machine Learning terapan.',
  quickFacts: [
    { label: 'Kampus', value: 'FASILKOM UNSRI (2024–Sekarang)' },
    { label: 'Fokus', value: 'Web Full-Stack, ML & Search' },
    { label: 'Penghargaan', value: 'Best Paper ARS 2026' },
  ],
};

export const FEATURED_RESEARCH: ResearchPublication = {
  award: 'Best Paper ARS 2026 — Informatika',
  titleEn:
    'Negative-Preference Scientific Literature Retrieval Using Asymmetric SPECTER2 Representations on the LitSearch Corpus',
  titleId:
    'Temu Kembali Literatur Ilmiah Berbasis Preferensi Negatif Menggunakan Representasi Asimetris SPECTER2 pada Korpus LitSearch',
  venue: 'The 8th Annual Research Seminar (ARS) 2026, FASILKOM UNSRI',
  date: 'Nov 2026',
  credentialId: '5176/UN9.FIK/SB3.AF.AF1/2026',
  authors: 'Zaki Yamani Quthub, Malisyah Nadya Marvini, Amirul Nur Cahyo',
  supervisor: 'M. Fachrurrozi',
  summary:
    'Mesin pencari jurnal berbasis AI sering bingung saat pengguna menuliskan topik yang ingin dihindari—jurnal yang tidak diinginkan justru ikut muncul di hasil teratas. Riset ini memisahkan topik yang dicari dan topik yang ingin disingkirkan supaya hasil pencarian lebih tepat sasaran tanpa harus melatih ulang model AI.',
  keyPoints: [
    'Membantu peneliti mencari paper sambil mengecualikan topik yang tidak relevan.',
    'Diuji pada lebih dari 64 ribu jurnal ilmiah dan berhasil mengurangi kesalahan pencarian hingga lebih dari 4 kali lipat.',
    'Berjalan ringan dan langsung diterapkan ke dalam aplikasi pencarian SemantiQ.',
  ],
  gallery: [
    {
      src: '/images/cert-ars-best-paper.png',
      alt: 'Sertifikat Best Paper Award Bidang Informatika ARS 2026',
      caption: 'Sertifikat Best Paper Award — ARS 2026 FASILKOM UNSRI',
    },
    {
      src: '/images/ars-presentation.jpg',
      alt: 'Presentasi riset pada seminar ARS 2026',
      caption: 'Presentasi eksperimen LitSearch di ARS 2026',
    },
    {
      src: '/images/ars-award-stage.jpg',
      alt: 'Penyerahan penghargaan Best Paper ARS 2026',
      caption: 'Penyerahan penghargaan Best Paper ARS 2026',
    },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Full-Stack',
  'AI / ML',
  'Research',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'semantiq',
    title: 'SemantiQ',
    subtitle: 'Mesin Pencari Literatur Ilmiah Dual-Input',
    period: 'Okt – Nov 2026',
    role: 'Full-Stack & ML Developer',
    categories: ['Full-Stack', 'AI / ML', 'Research'],
    summary:
      'Pencarian paper ilmiah dual-input (positif & negatif) di atas 64.183 paper LitSearch dengan failover PostgreSQL.',
    highlights: [
      'Backend FastAPI menjalankan embedding asimetris SPECTER2 (β* = 0,2) dengan rincian skor tiap hasil.',
      'Failover otomatis ke Supabase PostgreSQL Full-Text Search (RPC) saat layanan vektor offline.',
      'Frontend React 19, Tailwind CSS v4, React Router v7, dan Zod untuk koleksi, catatan, dan preset kueri.',
      'Autentikasi Supabase & Row-Level Security (RLS) untuk akses Researcher dan Admin.',
    ],
    techStack: [
      'React 19',
      'Tailwind CSS v4',
      'Vite',
      'React Router v7',
      'Zod',
      'Python',
      'FastAPI',
      'SPECTER2',
      'Supabase',
      'PostgreSQL RLS',
    ],
    screenshots: [
      {
        src: '/images/semantiq-hero.png',
        alt: 'Halaman utama SemantiQ',
        caption: 'Halaman utama SemantiQ',
      },
      {
        src: '/images/semantiq-workspace.png',
        alt: 'Workspace pencarian dual-input SemantiQ',
        caption: 'Workspace pencarian dual-input SPECTER2',
      },
    ],
  },
  {
    id: 'protein-2026',
    title: 'PROTEIN 2026',
    subtitle: 'Platform Kompetisi Nasional & Online TOEFL CBT',
    period: 'Jun – Okt 2026',
    role: 'Full-Stack Web Developer & IT Coordinator',
    categories: ['Full-Stack'],
    summary:
      'Platform resmi kompetisi nasional, seminar, dan ujian Online TOEFL CBT INTEL FASILKOM UNSRI.',
    highlights: [
      'Mesin Online TOEFL CBT berbatas waktu dengan streaming audio terproteksi, auto-save, kunci seksi, dan penilaian otomatis.',
      'Pendaftaran bertahap, verifikasi pembayaran, dan pengumpulan karya Preliminary & Final (Business Plan & Speech).',
      'Panel Admin & Juri memakai Filament v5 dengan ekspor data, e-ticket QR, dan scan presensi kamera.',
      'Otorisasi dokumen privat, proteksi path-traversal, rate limiting, serta uji ~19.700 NCLOC dengan Pest PHP, Selenium, & SonarCloud.',
    ],
    techStack: [
      'React 18',
      'Inertia.js v2',
      'Tailwind CSS',
      'Alpine.js',
      'Laravel 12',
      'Filament v5',
      'MySQL',
      'Pest PHP',
      'Selenium',
      'SonarCloud',
    ],
    screenshots: [
      {
        src: '/images/protein-landing.png',
        alt: 'Halaman utama website PROTEIN 2026',
        caption: 'Portal publik PROTEIN 2026 (protein.intelunsri.org)',
      },
      {
        src: '/images/protein-cbt.png',
        alt: 'Tampilan soal Listening pada Online TOEFL CBT PROTEIN 2026',
        caption: 'Antarmuka ujian Online TOEFL CBT',
      },
      {
        src: '/images/protein-structure.png',
        alt: 'Halaman ringkasan seksi ujian TOEFL PROTEIN 2026',
        caption: 'Ringkasan seksi Reading, Listening, dan Grammar',
      },
    ],
    liveUrl: 'https://protein.intelunsri.org',
  },
  {
    id: 'face-prediction',
    title: 'Face Prediction System',
    subtitle: 'Web Prediksi Atribut Wajah Real-Time',
    period: 'Nov – Des 2025',
    role: 'ML & Backend Developer',
    categories: ['AI / ML', 'Full-Stack'],
    summary:
      'Web prediksi usia, gender, dan warna kulit berbasis MobileNetV2 secara real-time di browser.',
    highlights: [
      'Backend Python untuk pelatihan model MobileNetV2 dan endpoint inferensi real-time.',
      'Integrasi ke frontend web untuk uji foto contoh maupun unggahan gambar pengguna.',
    ],
    techStack: ['Python', 'TensorFlow', 'MobileNetV2', 'Computer Vision', 'JavaScript', 'HTML5 & CSS3'],
    screenshots: [
      {
        src: '/images/face-prediction-input.png',
        alt: 'Tampilan input gambar pada Face Prediction AI',
        caption: 'Pilihan foto contoh & unggahan gambar pengguna',
      },
      {
        src: '/images/face-prediction-result.png',
        alt: 'Hasil prediksi atribut wajah beserta skor confidence',
        caption: 'Hasil prediksi usia, gender, dan skin tone',
      },
    ],
    repoUrl: 'https://github.com/kaita937/face_model_4',
  },
  {
    id: 'iris-classification',
    title: 'Iris Classification Web App',
    subtitle: 'Klasifikasi Bunga Iris C4.5',
    period: 'Nov – Des 2025',
    role: 'Full-Stack ML Developer',
    categories: ['AI / ML', 'Full-Stack'],
    summary:
      'Web klasifikasi spesies bunga Iris menggunakan algoritma Decision Tree C4.5 dan REST API.',
    highlights: [
      'Implementasi algoritma C4.5 dari pelatihan, evaluasi model, hingga penyajian API prediksi.',
      'Form input panjang/lebar sepal & petal di web dengan hasil klasifikasi instan.',
    ],
    techStack: ['Python', 'Decision Trees (C4.5)', 'Machine Learning', 'REST API', 'JavaScript', 'HTML5 & CSS3'],
    screenshots: [
      {
        src: '/images/iris-c45.png',
        alt: 'Antarmuka form Prediksi Jenis Bunga Iris C4.5',
        caption: 'Form input sepal & petal untuk prediksi C4.5',
      },
    ],
    repoUrl: 'https://github.com/kaita937/iris_web_model',
  },
  {
    id: 'intel-redesign',
    title: 'INTEL UNSRI Website Redesign',
    subtitle: 'Desain Ulang Frontend Situs Resmi',
    period: 'Mei – Jun 2026',
    role: 'PIC of Frontend',
    categories: ['Full-Stack'],
    summary:
      'Desain ulang tampilan frontend dan layout responsif situs resmi INTEL UNSRI (intelunsri.org).',
    highlights: [
      'Merancang ulang struktur tampilan dan tata letak responsif situs intelunsri.org.',
      'Kolaborasi bersama divisi ARAIT agar kode mudah dipelihara pengurus berikutnya.',
    ],
    techStack: ['JavaScript', 'HTML5', 'Tailwind CSS', 'Responsive UI', 'Git & GitHub'],
    screenshots: [
      {
        src: '/images/community-intel.jpg',
        alt: 'Tim pengurus INTEL FASILKOM UNSRI',
        caption: 'Tim pengurus INTEL FASILKOM UNSRI',
      },
    ],
    liveUrl: 'https://intelunsri.org',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web',
    skills: [
      'JavaScript',
      'TypeScript',
      'React.js (v18/v19)',
      'Tailwind CSS (v4)',
      'HTML5 & CSS3',
      'Vite',
      'React Router',
      'Zod',
      'Inertia.js v2',
      'Alpine.js',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI, ML & Information Retrieval',
    skills: [
      'Python',
      'Information Retrieval',
      'SPECTER2 Embeddings',
      'Dense Vector Search',
      'NLP',
      'nDCG@10 & Recall@10',
      'Deep Learning & Computer Vision',
      'KNN & Random Forest',
      'Decision Trees (C4.5)',
    ],
  },
  {
    id: 'backend-data',
    title: 'Backend & Database',
    skills: [
      'FastAPI',
      'Laravel 12',
      'Filament v5',
      'RESTful APIs',
      'PostgreSQL',
      'Supabase (Auth, RPC, RLS)',
      'MySQL',
    ],
  },
  {
    id: 'security-qa',
    title: 'Keamanan, QA & Tooling',
    skills: [
      'RBAC & Row-Level Security',
      'Rate Limiting & Path Protection',
      'Pest PHP',
      'Selenium Blackbox Testing',
      'SonarCloud',
      'Git & GitHub',
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'hmif-unsri',
    organization: 'Himpunan Mahasiswa Informatika (HMIF) Universitas Sriwijaya',
    location: 'Sumatera Selatan',
    image: {
      src: '/images/community-srifoton.jpg',
      alt: 'Dokumentasi acara SRIFOTON 2026 HMIF UNSRI',
      caption: 'Panitia & peserta SRIFOTON 2026, FASILKOM UNSRI',
    },
    roles: [
      {
        title: 'PIC Machine Learning Workshop — SRIFOTON 2026',
        period: 'Jun – Okt 2026',
        points: [
          'Menyusun materi praktikum KNN & Random Forest serta mengkoordinasi teknis workshop.',
        ],
      },
      {
        title: 'Staff of Academic — Pengembangan Teknologi Informasi (PTI)',
        period: 'Feb – Des 2026',
        points: [
          'Mengerjakan program teknologi akademik dan web React.js di divisi PTI.',
        ],
      },
    ],
  },
  {
    id: 'intel-unsri',
    organization: "INTEL (Ilkom's Community of English Lover) FASILKOM UNSRI",
    location: 'Indralaya, Sumatera Selatan',
    image: {
      src: '/images/community-protein.jpg',
      alt: 'Dokumentasi panitia acara PROTEIN 2026 INTEL UNSRI',
      caption: 'Panitia nasional PROTEIN 2026, INTEL UNSRI',
    },
    roles: [
      {
        title: 'IT Coordinator, Organizing Committee — PROTEIN 2026',
        period: 'Jun – Nov 2026',
        points: [
          'Memimpin pengembangan full-stack dan infrastruktur platform kompetisi serta TOEFL CBT (protein.intelunsri.org).',
        ],
      },
      {
        title: 'PIC of Frontend — INTEL Website Redesign 2026',
        period: 'Mei – Jun 2026',
        points: [
          'Mendesain ulang tampilan frontend responsif situs resmi organisasi (intelunsri.org).',
        ],
      },
      {
        title: 'Staff of Academic Research and Information Technology (ARAIT)',
        period: 'Feb – Nov 2026',
        points: [
          'Menangani pemeliharaan web organisasi dan program digital divisi.',
        ],
      },
    ],
  },
  {
    id: 'osis-alfalah',
    organization: 'OSIS SMA Islam Al Falah Jambi',
    location: 'Jambi',
    roles: [
      {
        title: 'Social Media Designer — Divisi Medinfo',
        period: 'Okt 2021 – Nov 2022',
        points: [
          'Membuat desain grafis, foto, dan video untuk media organisasi.',
        ],
      },
    ],
  },
];

export const HONORS_AND_CERTS: HonorItem[] = [
  {
    id: 'ars-2026',
    title: 'Best Paper Award (Informatics Track)',
    issuer: 'The 8th Annual Research Seminar (ARS) 2026 — FASILKOM UNSRI',
    date: 'Nov 2026',
    credentialId: '5176/UN9.FIK/SB3.AF.AF1/2026',
    category: 'Penghargaan',
    certificateImage: '/images/cert-ars-best-paper.png',
  },
  {
    id: 'techpo-2026',
    title: 'Finalist — Technology Euphoria (TECHPO) 2026',
    issuer: 'BEM KM FASILKOM UNSRI (Lomba Nasional Data Mining)',
    date: 'Nov 2026',
    category: 'Penghargaan',
    certificateImage: '/images/cert-techpo-finalist.png',
  },
  {
    id: 'kihajar-2023',
    title: 'Top 20 Best Teams (Provinsi Jambi, Basic Stage)',
    issuer: 'Kihajar STEM 2023 — Kemendikbudristek RI',
    date: 'Agu 2023',
    credentialId: '36496/J1.1/TI.03.00/2023',
    category: 'Penghargaan',
    certificateImage: '/images/cert-kihajar-2023.png',
  },
  {
    id: 'osan-2022',
    title: 'Bronze Medalist in Informatics (Predikat B+)',
    issuer: 'Olimpiade Sains Akbar Nasional (OSAN) 2022 — YAPRESINDO',
    date: 'Agu 2022',
    credentialId: '0123059/P/YPI/OSAN/VIII/2022',
    category: 'Penghargaan',
    certificateImage: '/images/cert-osan-2022.png',
  },
  {
    id: 'pcep-python',
    title: 'PCEP – Certified Entry-Level Python Programmer',
    issuer: 'Credly by Pearson (Python Essentials 1)',
    date: 'Sep 2025',
    credentialId: 'dc026699-aa89-479f-9ea6-245c48ae82d5',
    category: 'Sertifikasi',
    certificateImage: '/images/cert-pcep-python.png',
  },
  {
    id: 'revou-da',
    title: 'Intro to Data Analytics (Certificate of Completion)',
    issuer: 'RevoU Mini Course',
    date: 'Jun 2026',
    category: 'Sertifikasi',
    certificateImage: '/images/cert-revou-da.png',
  },
  {
    id: 'revou-se',
    title: 'Intro to Software Engineering (Certificate of Attendance)',
    issuer: 'RevoU Coding Camp',
    date: 'Jun 2026',
    category: 'Sertifikasi',
    certificateImage: '/images/cert-revou-se.png',
  },
  {
    id: 'protein-committee',
    title: 'IT Organizing Committee Certificate — PROTEIN 2026',
    issuer: 'INTEL FASILKOM UNSRI',
    date: 'Sep 2026',
    credentialId: '404/PROTEIN/INTEL-UNSRI/IX/2026',
    category: 'Sertifikasi',
    certificateImage: '/images/cert-protein-2026.png',
  },
];

export const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'riset', label: 'Riset' },
  { id: 'proyek-keahlian', label: 'Proyek & Keahlian' },
  { id: 'penghargaan', label: 'Penghargaan' },
  { id: 'kontak', label: 'Kontak' },
] as const;
