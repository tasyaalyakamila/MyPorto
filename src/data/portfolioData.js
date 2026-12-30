export const PORTFOLIO_DATA = {
  profile: {
    name: 'Tasya Alya Kamila',
    firstName: 'Tasya',
    lastName: 'Kamila',
    handleIg: '@tsyalykmla',
    handleTiktok: '@c4151um',
    email: 'tasyakamila1206@gmail.com',
    location: 'Bandung, Indonesia',
    heroPhoto: '/images/hero-portrait.jpg',
    aboutPhoto: '/images/cafe-lifestyle.jpg',
    links: {
      instagram: 'https://www.instagram.com/tsyalykmla/',
      tiktok: 'https://www.tiktok.com/@c4151um',
      linkedin: 'https://www.linkedin.com/in/tasyaalyakamila',
      github: 'https://github.com/tasyaalyakamila',
      cvDoc: 'https://docs.google.com/document/d/11tU2RVdqR2i4IoSpFLQ8EdruZGKNFMCIP0Di5UwkfY0/edit?usp=sharing',
      certificatesDrive: 'https://drive.google.com/drive/folders/1NV5QJMCZtEeF1Z_7YTpm7u4xOq-AOVvD?usp=drive_link',
    },
  },

  nav: {
    id: [
      { id: 'works', label: 'Karya' },
      { id: 'content', label: 'Konten' },
      { id: 'skills', label: 'Keahlian' },
      { id: 'certificates', label: 'Sertifikat' },
      { id: 'documents', label: 'CV' },
    ],
    en: [
      { id: 'works', label: 'Works' },
      { id: 'content', label: 'Content' },
      { id: 'skills', label: 'Skills' },
      { id: 'certificates', label: 'Certificates' },
      { id: 'documents', label: 'CV' },
    ],
  },

  hero: {
    id: {
      roleLine: 'Content Creator, AI & Tech Enthusiast, MC & Moderator',
      subLine: 'Pendidikan Kimia, Universitas Pendidikan Indonesia. Bandung.',
      ctaPrimary: 'Lihat karya',
      ctaSecondary: 'Kirim pesan',
    },
    en: {
      roleLine: 'Content Creator, AI & Tech Enthusiast, MC & Moderator',
      subLine: 'Chemistry Education, Universitas Pendidikan Indonesia. Bandung.',
      ctaPrimary: 'View works',
      ctaSecondary: 'Send message',
    },
    constellationNodes: [
      { label: 'Content Creator', x: 9, y: 15, size: 10, accent: true },
      { label: 'Google Gemini', x: 26, y: 12, size: 7, accent: false },
      { label: 'PKM-VGK AMLI', x: 74, y: 12, size: 9, accent: true },
      { label: 'HKI STEM', x: 91, y: 17, size: 7, accent: false },
      { label: 'Canva & CapCut', x: 9, y: 58, size: 7, accent: false },
      { label: 'MC & Moderator', x: 21, y: 74, size: 8, accent: true },
      { label: 'Microteaching', x: 79, y: 73, size: 8, accent: false },
      { label: 'Learning Innovation', x: 89, y: 55, size: 10, accent: true },
      { label: 'UGC & Reels', x: 35, y: 77, size: 6, accent: false },
      { label: 'Chemistry Ed', x: 64, y: 77, size: 6, accent: false },
    ],
    constellationEdges: [
      [0, 1], [1, 2], [2, 3], [3, 7],
      [0, 4], [4, 5], [5, 8], [7, 6], [6, 9], [8, 9],
    ],
  },

  marquee: [
    { label: 'IMPACT 2026', image: '/images/learning-innovation-impact.jpg', tag: '1st Place' },
    { label: 'Beasiswa Unggulan ’25', image: '/images/beasiswa-unggulan.jpg', tag: 'Awardee' },
    { label: '@tsyalykmla', image: '/images/cafe-lifestyle.jpg', tag: 'Content' },
    { label: 'FPMIPA UPI', image: '/images/fpmipa-upi.jpg', tag: 'Leadership' },
    { label: 'SMA Labschool UPI', image: '/images/labschool-upi.jpg', tag: 'Teaching' },
    { label: 'Cultural & Formal', image: '/images/kebaya-outdoor.jpg', tag: 'Events' },
    { label: 'PKM-VGK AMLI', image: '/images/hero-portrait.jpg', tag: 'Silver Medal' },
  ],

  about: {
    id: {
      headingLine1: 'Kimia di kampus,',
      headingLine2: 'AI & cerita di layar.',
      p1: 'Halo, saya Tasya Alya Kamila, mahasiswi Pendidikan Kimia di Universitas Pendidikan Indonesia (UPI) yang senang mengulik AI dan teknologi digital untuk belajar sehari-hari. Lewat Instagram (@tsyalykmla) dan TikTok (@c4151um), saya rutin berbagi eksperimen tools AI, tips kuliah, dan keseharian kampus dalam format video pendek.',
      p2: 'Tahun 2026 saya lulus sebagai Google Student Ambassador (Gemini Rising Star) dan memandu workshop AI di kampus sebagai penerima Beasiswa Unggulan 2025. Di jalur kompetisi, saya meraih Juara 1 Learning Innovation (IMPACT 2026), Juara 1 Microteaching Nasional (Eduforia 2026), serta Juara 2 (Medali Perak) PKM-VGK AMLI 2026 dengan karya video STEM yang sudah tercatat HKI. Di luar itu, saya aktif memandu seminar, forum mahasiswa, hingga konferensi sebagai MC dan moderator.',
      stats: [
        { target: 5, suffix: '.2K+', label: 'Followers gabungan IG & TikTok', accent: false },
        { target: 81, suffix: '.5K', label: 'Likes TikTok @c4151um', accent: false },
        { target: 14, suffix: '', label: 'Sertifikat kompetisi, AI & acara', accent: false },
        { target: 698, suffix: '', label: 'Skor UKBI (Sangat Unggul)', accent: true },
      ],
    },
    en: {
      headingLine1: 'Chemistry in the lab,',
      headingLine2: 'AI & stories on screen.',
      p1: 'Hi, I’m Tasya Alya Kamila. I study Chemistry Education at Universitas Pendidikan Indonesia (UPI) and spend much of my time exploring how AI and everyday tech make learning less intimidating. On Instagram (@tsyalykmla) and TikTok (@c4151um), I turn AI tools, study workflows, and college life into short videos students can put to work right away.',
      p2: 'In 2026, I graduated as a Google Student Ambassador (Gemini Rising Star), leading campus AI workshops alongside my studies as a 2025 Beasiswa Unggulan awardee. Along the way, I won 1st Place in Learning Innovation (IMPACT 2026), 1st Place in National Microteaching (Eduforia 2026), and 2nd Place (Silver Medal) in PKM-VGK AMLI 2026 for a STEM video now registered under Indonesian copyright (HKI). Away from my desk, I’m usually on stage hosting seminars, student forums, and conferences as an MC and moderator.',
      stats: [
        { target: 5, suffix: '.2K+', label: 'Combined IG & TikTok followers', accent: false },
        { target: 81, suffix: '.5K', label: 'TikTok likes on @c4151um', accent: false },
        { target: 14, suffix: '', label: 'Verified competition & AI certs', accent: false },
        { target: 698, suffix: '', label: 'UKBI score (Superior)', accent: true },
      ],
    },
  },

  worksBento: [
    {
      id: 'pkm-vgk-amli',
      featured: true,
      role: { id: 'Juara 2 (Medali Perak) · PKM-VGK AMLI 2026', en: '2nd Place (Silver Medal) · PKM-VGK AMLI 2026' },
      title: 'Precision Land Restoration & Circular Improvement',
      date: 'Jul – Nov 2026',
      image: '/images/fpmipa-upi.jpg',
      summary: {
        id: 'Video gagasan konstruktif berbasis STEM untuk rehabilitasi lahan pascatambang guna mendukung kemandirian pangan. Meraih Juara 2 (Medali Perak) dan pendanaan AMLI 2026 di UNESA.',
        en: 'STEM-based constructive idea video on post-mining land rehabilitation supporting food sovereignty. Won 2nd Place (Silver Medal) and AMLI 2026 funding at UNESA.',
      },
      tags: ['PKM-VGK AMLI', 'STEM', 'Circular Economy', 'Video Production'],
      contributions: {
        id: [
          'Riset literatur dan perumusan alur restorasi lahan pascatambang berbasis STEM.',
          'Penulisan naskah narasi dan storyboard video gagasan konstruktif.',
          'Koordinasi produksi visual serta penyuntingan video akhir.',
        ],
        en: [
          'Literature research and STEM-based post-mining land restoration framework.',
          'Scriptwriting and visual storyboarding for the constructive idea video.',
          'Visual production coordination and final video editing.',
        ],
      },
      externalUrl: 'https://drive.google.com/file/d/1ravlVVt1QqGH87vR6AivTclmRjFD21MN/view',
      externalLabel: { id: 'Lihat sertifikat', en: 'View certificate' },
    },
    {
      id: 'impact-2026',
      featured: false,
      role: { id: 'First Place · IMPACT 2026 UMRAH', en: 'First Place · IMPACT 2026 UMRAH' },
      title: 'Learning Innovation',
      date: '12 Nov 2026',
      image: '/images/learning-innovation-impact.jpg',
      summary: {
        id: 'Juara 1 kategori Learning Innovation pada International Maritime, Pedagogy, and Innovation Competition (IMPACT) 2026 di Universitas Maritim Raja Ali Haji.',
        en: 'First Place in Learning Innovation at the International Maritime, Pedagogy, and Innovation Competition (IMPACT) 2026 at UMRAH.',
      },
      tags: ['IMPACT 2026', 'Learning Media', 'Pedagogy'],
      contributions: {
        id: [
          'Perancangan media pembelajaran kimia yang interaktif dan mudah dipahami.',
          'Penyusunan deck presentasi dan demonstrasi langsung di tahap final.',
        ],
        en: [
          'Designed interactive chemistry learning media tailored for clarity.',
          'Prepared pitch deck and delivered the live final demonstration.',
        ],
      },
      externalUrl: 'https://drive.google.com/file/d/1sLCiNfj2jv38Ssy2SHYXFYfoqtnXlP66/view',
      externalLabel: { id: 'Sertifikat IMPACT', en: 'IMPACT cert' },
    },
    {
      id: 'hki-vgk',
      featured: false,
      role: { id: 'Hak Kekayaan Intelektual', en: 'Intellectual Property (HKI)' },
      title: 'HKI Video Gagasan Konstruktif',
      date: '2026',
      image: '/images/hero-portrait.jpg',
      summary: {
        id: 'Karya audio-visual “Precision Land Restoration dan Circular Improvement Berbasis STEM” resmi terdaftar sebagai Hak Cipta (HKI).',
        en: 'The STEM constructive video “Precision Land Restoration & Circular Improvement” is officially registered under Indonesian copyright (HKI).',
      },
      tags: ['HKI', 'Copyright', 'STEM Video'],
      contributions: {
        id: [
          'Dokumentasi teknis dan deskripsi ciptaan video gagasan.',
          'Pengurusan dan pencatatan Hak Kekayaan Intelektual resmi.',
        ],
        en: [
          'Prepared technical documentation and creative brief.',
          'Completed official Indonesian copyright registration (HKI).',
        ],
      },
      externalUrl: 'https://drive.google.com/file/d/1qv_yZWxCU0e6nDdSsebEv1ccSdYa_MXO/view',
      externalLabel: { id: 'Medali Perak', en: 'Silver Medal' },
    },
    {
      id: 'gsa-2026',
      featured: false,
      role: { id: 'Google Indonesia · Rising Star', en: 'Google Indonesia · Rising Star' },
      title: 'Google Student Ambassador ’26',
      date: 'Apr – Agu 2026',
      image: '/images/cafe-lifestyle.jpg',
      summary: {
        id: 'Membuat seri konten AI productivity & Gemini di IG/TikTok serta mengadakan workshop literasi digital di lingkungan kampus UPI.',
        en: 'Produced AI productivity & Gemini content series on IG/TikTok and ran campus digital literacy workshops at UPI.',
      },
      tags: ['Gemini AI', 'Workshop', 'Campus Campaign'],
      contributions: {
        id: [
          '11+ video edukasi Gemini AI di TikTok @c4151um (playlist GSA ’26).',
          'Merancang dan memandu workshop pemanfaatan Google AI untuk mahasiswa.',
        ],
        en: [
          '11+ Gemini AI educational videos on TikTok @c4151um (GSA ’26 playlist).',
          'Designed and hosted Google AI workshops for university students.',
        ],
      },
      externalUrl: 'https://drive.google.com/file/d/1mVvbHbMItHQIgE3tndg6QP-HznEmJh6t/view',
      externalLabel: { id: 'Sertifikat GSA', en: 'GSA cert' },
    },
    {
      id: 'microteaching-2026',
      featured: false,
      role: { id: 'Juara 1 Nasional · Eduforia 2026', en: '1st Place National · Eduforia 2026' },
      title: 'Microteaching FKIP USN Kolaka',
      date: '19 Jun 2026',
      image: '/images/labschool-upi.jpg',
      summary: {
        id: 'Peringkat pertama lomba microteaching nasional lewat simulasi mengajar kimia yang terstruktur, komunikatif, dan interaktif.',
        en: 'First place in a national microteaching competition with a structured, engaging chemistry lesson simulation.',
      },
      tags: ['Microteaching', 'Teaching', 'Public Speaking'],
      contributions: {
        id: [
          'Penyusunan perangkat ajar dan skenario pembelajaran aktif.',
          'Praktik mengajar dan manajemen interaksi peserta secara efektif.',
        ],
        en: [
          'Developed lesson plans and active classroom scenarios.',
          'Delivered live instruction and interactive Q&A.',
        ],
      },
      externalUrl: 'https://drive.google.com/file/d/10kRbW0pAJ2PQh_utl95NSRTV8tLNMfL4/view',
      externalLabel: { id: 'Sertifikat', en: 'Certificate' },
    },
    {
      id: 'mc-moderator',
      featured: false,
      role: { id: 'MC · Moderator · Divisi Acara', en: 'MC · Moderator · Events' },
      title: 'ICoACCE, EXPO Kimia & Peer Facilitator',
      date: '2025 – 2026',
      image: '/images/kebaya-outdoor.jpg',
      summary: {
        id: 'Berpengalaman memandu acara formal & semi-formal, menyusun rundown konferensi internasional, dan memimpin 7 sub-divisi EXPO Kimia UPI.',
        en: 'Hosted formal and semi-formal events, designed international conference rundowns, and coordinated 7 sub-divisions for EXPO Kimia UPI.',
      },
      tags: ['MC', 'Moderator', 'Event Lead'],
      contributions: {
        id: [
          'Memandu sesi diskusi & mendampingi pembicara di ICoACCE 2026.',
          'Menyusun book of program, rundown, dan rubrik 5 lomba nasional.',
          'Peer Facilitator UPI (Yayasan Plan International Indonesia & Kemenpora).',
        ],
        en: [
          'Supported panel discussions and international speakers at ICoACCE 2026.',
          'Compiled program books, rundowns, and 5 national competition rubrics.',
          'UPI Peer Facilitator (Plan International Indonesia & Kemenpora).',
        ],
      },
      externalUrl: 'https://drive.google.com/file/d/1oBxdYkjPel_dUOlFf4_PL9Irh0_1Dddd/view',
      externalLabel: { id: 'ICoACCE ’26', en: 'ICoACCE ’26' },
    },
  ],

  contentBento: [
    {
      id: 'tiktok-bu-viral',
      featured: true,
      platform: 'TikTok · @c4151um',
      views: '321.7K views',
      title: 'Beasiswa Unggulan 2025',
      image: '/images/beasiswa-unggulan.jpg',
      summary: {
        id: 'Postingan paling ramai di TikTok @c4151um tentang perjalanan Beasiswa Unggulan Kemendikdasmen 2025, menjangkau lebih dari 321.7K penonton.',
        en: 'Top-performing post on TikTok @c4151um about the 2025 Beasiswa Unggulan journey, reaching over 321.7K views.',
      },
      tags: ['Beasiswa', 'Storytelling', '321.7K Views'],
      url: 'https://www.tiktok.com/@c4151um/photo/7556490037911686421',
    },
    {
      id: 'tiktok-gsa-series',
      featured: false,
      platform: 'TikTok · @c4151um',
      views: '11+ video',
      title: 'Playlist GSA ’26 & Gemini AI',
      image: '/images/cafe-lifestyle.jpg',
      summary: {
        id: 'Tips produktivitas kuliah pakai Gemini, unboxing welcoming kit Google, hingga hacks LinkedIn.',
        en: 'College productivity tips using Gemini, Google kit unboxing, and LinkedIn branding hacks.',
      },
      tags: ['Google Gemini', 'UGC', 'Tips'],
      url: 'https://www.tiktok.com/@c4151um/video/7669461866275704085',
    },
    {
      id: 'reel-yesc',
      featured: false,
      platform: 'IG Reels · @tsyalykmla',
      views: '3.4K views',
      title: 'E-TRACE — YESC 2026 (BRIN)',
      image: '/images/fpmipa-upi.jpg',
      summary: {
        id: 'Video pitch inovasi Energy Tracking & Adaptive Decision Engine untuk kompetisi YESC 2026.',
        en: 'Innovation pitch Reel introducing E-TRACE for Young Energy Scientist Competition 2026.',
      },
      tags: ['Innovation', 'BRIN', 'Pitch Video'],
      url: 'https://www.instagram.com/tsyalykmla/reel/DcqlxQdPhaY/',
    },
    {
      id: 'reel-top-1',
      featured: false,
      platform: 'IG Reels · @tsyalykmla',
      views: '9.3K views',
      title: 'Featured Reel · 506 Likes',
      image: '/images/hero-portrait.jpg',
      summary: {
        id: 'Reel dengan views tertinggi di @tsyalykmla.',
        en: 'Highest-viewed Reel on @tsyalykmla.',
      },
      tags: ['Reels', '9.3K Views'],
      url: 'https://www.instagram.com/tsyalykmla/reel/DbPGkgUP199/',
    },
    {
      id: 'reel-top-2',
      featured: false,
      platform: 'IG Reels · @tsyalykmla',
      views: '7.5K views',
      title: 'Campus & Lifestyle Reel',
      image: '/images/kebaya-outdoor.jpg',
      summary: {
        id: 'Cerita keseharian kuliah dan visual hangat khas @tsyalykmla.',
        en: 'Relatable college stories and warm visual pacing.',
      },
      tags: ['Lifestyle', '7.5K Views'],
      url: 'https://www.instagram.com/tsyalykmla/reel/DZ-LcllvcQK/',
    },
    {
      id: 'reel-top-3',
      featured: false,
      platform: 'IG Reels · @tsyalykmla',
      views: '6.7K views',
      title: 'Education & Productivity Reel',
      image: '/images/labschool-upi.jpg',
      summary: {
        id: 'Konten edukatif dan tips belajar untuk mahasiswa & pelajar.',
        en: 'Educational tips and study content for students.',
      },
      tags: ['Education', '6.7K Views'],
      url: 'https://www.instagram.com/tsyalykmla/reel/DajhHNGvg7V/',
    },
  ],

  skillsTable: {
    id: [
      {
        category: 'Konten & Kreatif',
        rows: [
          {
            label: 'Produksi & editing',
            items: [
              { name: 'CapCut', bold: true },
              { name: 'Canva', bold: true },
              { name: 'Content scripting', bold: false },
              { name: 'Storyboarding', bold: false },
              { name: 'Short-form pacing', bold: false },
            ],
          },
          {
            label: 'Brand & AI tools',
            items: [
              { name: 'UGC & Endorsement', bold: true },
              { name: 'Google Gemini', bold: true },
              { name: 'Copywriting', bold: false },
              { name: 'Community building', bold: false },
            ],
          },
        ],
      },
      {
        category: 'Edukasi & Panggung',
        rows: [
          {
            label: 'Pengajaran & inovasi',
            items: [
              { name: 'STEM & Chemistry Ed', bold: true },
              { name: 'Microteaching', bold: true },
              { name: 'Learning Innovation', bold: false },
              { name: 'Penulisan HKI', bold: false },
            ],
          },
          {
            label: 'Acara & komunikasi',
            items: [
              { name: 'MC & Moderator', bold: true },
              { name: 'Workshop AI', bold: true },
              { name: 'Event Rundown', bold: false },
              { name: 'Peer Facilitation', bold: false },
            ],
          },
        ],
      },
      {
        category: 'Bahasa & Admin',
        rows: [
          {
            label: 'Bahasa',
            items: [
              { name: 'Bahasa Indonesia (UKBI 698 — Sangat Unggul)', bold: true },
              { name: 'English (Intermediate)', bold: false },
            ],
          },
          {
            label: 'Produktivitas',
            items: [
              { name: 'Microsoft Office', bold: true },
              { name: 'Google Workspace', bold: true },
              { name: 'Pelaporan terstruktur', bold: false },
            ],
          },
        ],
      },
    ],
    en: [
      {
        category: 'Content & Creative',
        rows: [
          {
            label: 'Production & editing',
            items: [
              { name: 'CapCut', bold: true },
              { name: 'Canva', bold: true },
              { name: 'Content scripting', bold: false },
              { name: 'Storyboarding', bold: false },
              { name: 'Short-form pacing', bold: false },
            ],
          },
          {
            label: 'Brand & AI tools',
            items: [
              { name: 'UGC & Endorsement', bold: true },
              { name: 'Google Gemini', bold: true },
              { name: 'Copywriting', bold: false },
              { name: 'Community building', bold: false },
            ],
          },
        ],
      },
      {
        category: 'Education & Stage',
        rows: [
          {
            label: 'Teaching & innovation',
            items: [
              { name: 'STEM & Chemistry Ed', bold: true },
              { name: 'Microteaching', bold: true },
              { name: 'Learning Innovation', bold: false },
              { name: 'HKI documentation', bold: false },
            ],
          },
          {
            label: 'Events & speaking',
            items: [
              { name: 'MC & Moderator', bold: true },
              { name: 'AI Workshops', bold: true },
              { name: 'Event Rundowns', bold: false },
              { name: 'Peer Facilitation', bold: false },
            ],
          },
        ],
      },
      {
        category: 'Language & Admin',
        rows: [
          {
            label: 'Languages',
            items: [
              { name: 'Indonesian (UKBI 698 — Superior)', bold: true },
              { name: 'English (Intermediate)', bold: false },
            ],
          },
          {
            label: 'Productivity',
            items: [
              { name: 'Microsoft Office', bold: true },
              { name: 'Google Workspace', bold: true },
              { name: 'Structured reporting', bold: false },
            ],
          },
        ],
      },
    ],
  },

  certificates: [
    {
      id: 'cert-impact',
      category: 'competition',
      title: 'First Place — Learning Innovation (IMPACT 2026)',
      issuer: 'Universitas Maritim Raja Ali Haji (UMRAH)',
      date: '12 Nov 2026',
      url: 'https://drive.google.com/file/d/1sLCiNfj2jv38Ssy2SHYXFYfoqtnXlP66/view',
    },
    {
      id: 'cert-pkm-juara2',
      category: 'competition',
      title: 'Juara 2 Skim PKM-VGK — AMLI 2026',
      issuer: 'Asosiasi MIPA LPTK Indonesia (UNESA)',
      date: 'Jul–Nov 2026',
      url: 'https://drive.google.com/file/d/1ravlVVt1QqGH87vR6AivTclmRjFD21MN/view',
    },
    {
      id: 'cert-pkm-perak',
      category: 'competition',
      title: 'Medali Perak PKM — AMLI 2026',
      issuer: 'Asosiasi MIPA LPTK Indonesia (UNESA)',
      date: '2026',
      url: 'https://drive.google.com/file/d/1qv_yZWxCU0e6nDdSsebEv1ccSdYa_MXO/view',
    },
    {
      id: 'cert-microteaching',
      category: 'competition',
      title: 'Juara 1 Microteaching Nasional — Eduforia 2026',
      issuer: 'FKIP Univ. Sembilanbelas November Kolaka',
      date: '19 Jun 2026',
      url: 'https://drive.google.com/file/d/10kRbW0pAJ2PQh_utl95NSRTV8tLNMfL4/view',
    },
    {
      id: 'cert-kdmi',
      category: 'competition',
      title: 'Peserta Seleksi KDMI Tingkat Universitas',
      issuer: 'Universitas Pendidikan Indonesia',
      date: '25 Jun 2026',
      url: 'https://drive.google.com/file/d/1xutPV12hilP4K5JDiY2Ur3J3pVYU7uvC/view',
    },
    {
      id: 'cert-gsa',
      category: 'ai',
      title: 'Google Student Ambassador Class of 2026',
      issuer: 'Google Indonesia · GSAID260142',
      date: '26 Agu 2026',
      url: 'https://drive.google.com/file/d/1mVvbHbMItHQIgE3tndg6QP-HznEmJh6t/view',
    },
    {
      id: 'cert-gemini',
      category: 'ai',
      title: 'Siswa Tersertifikasi Gemini',
      issuer: 'Google for Education',
      date: '11 Apr 2026',
      url: 'https://drive.google.com/file/d/12sNEkNrdiWgfv9yyjwdz_N6SO66WmCfY/view',
    },
    {
      id: 'cert-google-tools',
      category: 'ai',
      title: 'Next-Level Google Tools Hacks & Certification',
      issuer: 'Google for Education',
      date: '6 & 10 Apr 2026',
      url: 'https://drive.google.com/file/d/1qElqBHFESvRQinpRT69qeyxZvqukvIqX/view',
    },
    {
      id: 'cert-plan-ai',
      category: 'ai',
      title: 'Training “Berinovasi dengan AI” (15 Jam)',
      issuer: 'Yayasan Plan International Indonesia & Kemenpora',
      date: '18 Mar 2026',
      url: 'https://drive.google.com/file/d/119dl0hHnZ3Qpr-zEheqqQrKkEWFAvUdq/view',
    },
    {
      id: 'cert-dicoding',
      category: 'ai',
      title: 'Dicoding Indonesia Tech Certificate',
      issuer: 'Dicoding Indonesia',
      date: '10 Jul 2026',
      url: 'https://drive.google.com/file/d/18vQmUqGVKUqUqlLV1IatQQPjofrYT0Vn/view',
    },
    {
      id: 'cert-peer-fac',
      category: 'leadership',
      title: 'Peer Facilitator UPI',
      issuer: 'Yayasan Plan International Indonesia & Kemenpora',
      date: '16 Apr 2026',
      url: 'https://drive.google.com/file/d/1AzUBpTvHIO9AHbgi_PZx8MJzDos4iz62/view',
    },
    {
      id: 'cert-icoacce',
      category: 'leadership',
      title: 'Committee Member — ICoACCE 2026',
      issuer: 'FPMIPA Universitas Pendidikan Indonesia',
      date: '13 Jun 2026',
      url: 'https://drive.google.com/file/d/1oBxdYkjPel_dUOlFf4_PL9Irh0_1Dddd/view',
    },
    {
      id: 'cert-arduino',
      category: 'leadership',
      title: 'Organizer — Fabrication Lab Workshop Arduino',
      issuer: 'Chemistry & Chemistry Education FPMIPA UPI',
      date: '4 Feb 2026',
      url: 'https://drive.google.com/file/d/1A4FPnTc9FXfBJTFbpMfYD26AKVvj-2MA/view',
    },
    {
      id: 'cert-esq',
      category: 'training',
      title: 'Training ESQ Character & Leadership',
      issuer: 'ESQ Corp / Arga Bangun Bangsa',
      date: '22–23 Des 2025',
      url: 'https://drive.google.com/file/d/1YgJdxspGI6Lz-v7tlJNshyPN7F1T-Lxt/view',
    },
  ],

  journey: {
    education: [
      {
        period: 'Sep 2025 – Sekarang',
        org: 'Universitas Pendidikan Indonesia (UPI)',
        role: { id: 'S1 Pendidikan Kimia · Bandung', en: 'B.Ed. Chemistry Education · Bandung' },
        note: { id: 'Awardee Beasiswa Unggulan Kemendikdasmen 2025', en: '2025 Beasiswa Unggulan Awardee' },
      },
      {
        period: 'Jul 2022 – Jun 2025',
        org: 'SMA Negeri 1 Sukaresmi',
        role: { id: 'Peminatan Kimia – Biologi · Cianjur', en: 'Chemistry & Biology Track · Cianjur' },
        note: { id: 'Delegasi OSN Kimia 2024 · Juara II Debat PAI 2024', en: 'OSN Chemistry 2024 Delegate · 2nd Place PAI Debate' },
      },
    ],
    experience: [
      {
        period: 'Apr – Agu 2026',
        org: 'Google Indonesia',
        role: 'Google Student Ambassador (Tier Gemini Rising Star)',
        desc: {
          id: 'Mengenalkan Gemini AI di kampus lewat konten Reels/TikTok dan workshop mahasiswa.',
          en: 'Introduced Gemini AI on campus via Reels/TikTok content and student workshops.',
        },
      },
      {
        period: 'Jun 2026 – Sekarang',
        org: 'BEM KEMA FPMIPA UPI',
        role: 'Staff Bidang Akademik dan Profesi',
        desc: {
          id: 'Mengelola informasi lomba & karier serta program persiapan pasca-kampus.',
          en: 'Shared competition & career opportunities and post-campus prep programs.',
        },
      },
      {
        period: 'Jun 2026 – Sekarang',
        org: 'Rumah Prestasi FPMIPA UPI',
        role: 'Staff Departemen Penalaran dan Literasi',
        desc: {
          id: 'Mendampingi pembinaan Pilmapres fakultas dan latihan debat NUDC/KDMI.',
          en: 'Supported Pilmapres mentoring and NUDC/KDMI debate training.',
        },
      },
      {
        period: 'Apr 2026 – Sekarang',
        org: 'EXPO Kimia UPI 2026',
        role: 'Wakil Koordinator Divisi Acara',
        desc: {
          id: 'Menyusun konsep acara, rubrik 5 lomba nasional, dan mengoordinasikan 7 sub-divisi.',
          en: 'Planned event concepts, 5 national competition rubrics, and 7 sub-divisions.',
        },
      },
      {
        period: 'Jun 2026',
        org: 'ICoACCE FPMIPA UPI',
        role: 'Committee Member',
        desc: {
          id: 'Menyusun book of program, abstrak internasional, rundown, dan mendampingi moderator.',
          en: 'Compiled abstract books, timed rundowns, and supported moderators.',
        },
      },
      {
        period: 'Agu 2025 – Sep 2026',
        org: 'Forum Mahasiswa Cianjur UPI',
        role: 'Ketua Angkatan 2025',
        desc: {
          id: 'Mengoordinasikan kegiatan angkatan dan komunikasi internal forum.',
          en: 'Led cohort coordination and internal forum communication.',
        },
      },
    ],
  },
};
