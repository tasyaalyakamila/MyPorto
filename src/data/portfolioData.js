export const PORTFOLIO_DATA = {
  profile: {
    name: 'Tasya Alya Kamila',
    shortName: 'Tasya',
    handle: '@tsyalykmla',
    email: 'tasyakamila1206@gmail.com',
    location: 'Bandung, Indonesia',
    university: 'Universitas Pendidikan Indonesia (UPI)',
    major: {
      id: 'Pendidikan Kimia',
      en: 'Chemistry Education',
    },
    links: {
      instagram: 'https://www.instagram.com/tsyalykmla/',
      linkedin: 'https://www.linkedin.com/in/tasyaalyakamila',
      github: 'https://github.com/tasyaalyakamila',
      cvDoc: 'https://docs.google.com/document/d/11tU2RVdqR2i4IoSpFLQ8EdruZGKNFMCIP0Di5UwkfY0/edit?usp=sharing',
    },
  },

  nav: {
    id: [
      { id: 'hero', label: 'Home' },
      { id: 'services', label: 'Layanan' },
      { id: 'works', label: 'Karya' },
      { id: 'journey', label: 'Rekam Jejak' },
      { id: 'gallery', label: 'Galeri' },
    ],
    en: [
      { id: 'hero', label: 'Home' },
      { id: 'services', label: 'Services' },
      { id: 'works', label: 'Works' },
      { id: 'journey', label: 'Journey' },
      { id: 'gallery', label: 'Gallery' },
    ],
  },

  hero: {
    id: {
      eyebrow: 'DOSSIER KREATIF · KONTEN, EDUKASI & AI',
      headlineStart: 'Menghubungkan',
      headlineItalic1: 'sains, teknologi AI,',
      headlineMid: 'dan',
      headlineItalic2: 'cerita kreatif.',
      subtitle:
        'Content Creator (3.4K+ di @tsyalykmla), Google Student Ambassador ’26, Awardee Beasiswa Unggulan ’25, Learning Innovator, dan MC/Moderator asal Bandung.',
      ctaPrimary: 'Jelajahi Karya',
      ctaSecondary: 'Lihat CV',
      photoCaption: 'Bandung · Pendidikan Kimia UPI · @tsyalykmla',
      photoPlaceholderNote: 'Slot Foto Portrait Utama Tasya',
    },
    en: {
      eyebrow: 'CREATIVE DOSSIER · CONTENT, EDUCATION & AI',
      headlineStart: 'Bridging',
      headlineItalic1: 'science, AI tools,',
      headlineMid: 'and',
      headlineItalic2: 'visual storytelling.',
      subtitle:
        'Content Creator (3.4K+ on @tsyalykmla), Google Student Ambassador ’26, Beasiswa Unggulan ’25 Awardee, Learning Innovator, and MC/Moderator based in Bandung.',
      ctaPrimary: 'Explore Works',
      ctaSecondary: 'View CV',
      photoCaption: 'Bandung · Chemistry Education UPI · @tsyalykmla',
      photoPlaceholderNote: 'Primary Portrait Photo Slot',
    },
    marquee: [
      'CONTENT CREATOR @TSYALYKMLA',
      'GOOGLE STUDENT AMBASSADOR ’26',
      'BEASISWA UNGGULAN ’25',
      'JUARA 2 PKM-VGK AMLI 2026',
      'HKI REGISTERED INNOVATION',
      'JUARA 1 LEARNING INNOVATION',
      'JUARA 1 MICROTEACHING NASIONAL',
      'MC & MODERATOR',
    ],
  },

  metrics: {
    id: [
      { value: '3.4K+', label: 'Komunitas Instagram', sub: '@tsyalykmla · Lifestyle, AI & Edu' },
      { value: 'Juara 1', label: 'Learning Innovation & Microteaching', sub: 'Tingkat Nasional 2026' },
      { value: 'Juara 2', label: 'PKM-VGK AMLI 2026', sub: 'Medali Perak & Pendanaan' },
      { value: 'HKI', label: 'Hak Kekayaan Intelektual', sub: 'Video Gagasan Konstruktif STEM' },
      { value: '698', label: 'Skor UKBI Kemendikbud', sub: 'Predikat Sangat Unggul' },
    ],
    en: [
      { value: '3.4K+', label: 'Instagram Community', sub: '@tsyalykmla · Lifestyle, AI & Edu' },
      { value: '1st Place', label: 'Learning Innovation & Microteaching', sub: 'National Level 2026' },
      { value: '2nd Place', label: 'PKM-VGK AMLI 2026', sub: 'Silver Medal & Grant Awardee' },
      { value: 'HKI', label: 'Intellectual Property', sub: 'Registered STEM Constructive Video' },
      { value: '698', label: 'UKBI Proficiency Score', sub: 'Superior / Sangat Unggul' },
    ],
  },

  folders: [
    {
      id: 'content',
      code: 'EXP. 01',
      tone: 'pink',
      filterKey: 'content',
      title: { id: 'Content Creation & UGC', en: 'Content Creation & UGC' },
      desc: {
        id: 'Reels edukatif, AI productivity, campus lifestyle, scriptwriting & desain Canva/CapCut.',
        en: 'Educational Reels, AI productivity, campus lifestyle, scriptwriting & Canva/CapCut production.',
      },
      tags: ['Reels / TikTok', 'UGC', 'Canva & CapCut'],
      sheetTitle: 'AI Kitchen Sidekick · GSA Campaign',
    },
    {
      id: 'mc',
      code: 'EXP. 02',
      tone: 'blue',
      filterKey: 'speaking',
      title: { id: 'MC, Moderator & Speaker', en: 'MC, Moderator & Speaker' },
      desc: {
        id: 'Memandu seminar nasional, konferensi internasional, workshop Gemini AI & forum mahasiswa.',
        en: 'Hosting national seminars, international conferences, Gemini AI workshops & student forums.',
      },
      tags: ['Public Speaking', 'Bilingual MC', 'Moderator'],
      sheetTitle: 'ICACCE UPI · EXPO Kimia 2026',
    },
    {
      id: 'innovation',
      code: 'EXP. 03',
      tone: 'yellow',
      filterKey: 'innovation',
      title: { id: 'Learning Innovation & HKI', en: 'Learning Innovation & HKI' },
      desc: {
        id: 'Media pembelajaran interaktif berbasis STEM & video gagasan konstruktif ber-HKI.',
        en: 'STEM-based interactive learning media & HKI-registered constructive innovation videos.',
      },
      tags: ['Juara 1 Innovation', 'HKI', 'STEM'],
      sheetTitle: 'Precision Land Restoration · STEM',
    },
    {
      id: 'ambassador',
      code: 'EXP. 04',
      tone: 'kraft',
      filterKey: 'awards',
      title: { id: 'Brand & Campus Ambassador', en: 'Brand & Campus Ambassador' },
      desc: {
        id: 'Google Student Ambassador (Gemini Rising Star) & penggerak literasi digital di UPI.',
        en: 'Google Student Ambassador (Gemini Rising Star) driving AI literacy & campus adoption.',
      },
      tags: ['Google Gemini', 'Workshop', 'Community'],
      sheetTitle: 'Google Indonesia · Rising Star ’26',
    },
  ],

  works: [
    {
      id: 'pkm-vgk-amli',
      category: 'awards',
      featured: true,
      year: '2026',
      badge: { id: 'Juara 2 (Perak) · AMLI 2026', en: '2nd Place (Silver) · AMLI 2026' },
      title: 'Precision Land Restoration & Circular Improvement Berbasis STEM',
      subtitle: {
        id: 'Video Gagasan Konstruktif untuk Rehabilitasi Lahan Pascatambang guna Mendukung Kemandirian Pangan',
        en: 'STEM-Based Constructive Idea Video for Post-Mining Land Rehabilitation Supporting Food Sovereignty',
      },
      summary: {
        id: 'Meraih Medali Perak (Juara 2) serta Pendanaan PKM-VGK AMLI 2026 dengan gagasan restorasi lahan pascatambang terintegrasi pendekatan STEM dan ekonomi sirkular.',
        en: 'Awarded Silver Medal (2nd Place) and PKM-VGK AMLI 2026 funding for an integrated STEM & circular improvement framework for post-mining land restoration.',
      },
      deliverables: {
        id: ['Perumusan konsep STEM & riset literatur', 'Penulisan naskah & storyboard video', 'Produksi & penyuntingan visual gagasan konstruktif'],
        en: ['STEM concept & literature synthesis', 'Scriptwriting & video storyboarding', 'Visual production & constructive video editing'],
      },
      tags: ['PKM-VGK AMLI', 'STEM', 'Sustainability', 'Video Production'],
      accent: 'softPink',
    },
    {
      id: 'hki-vgk',
      category: 'innovation',
      featured: false,
      year: '2026',
      badge: { id: 'Tercatat HKI Resmi', en: 'Official HKI Registered' },
      title: 'HKI: Video Gagasan Konstruktif Precision Land Restoration',
      subtitle: {
        id: 'Hak Kekayaan Intelektual — Ciptaan Video Gagasan Konstruktif Berbasis STEM',
        en: 'Intellectual Property Rights — STEM-Based Constructive Idea Video',
      },
      summary: {
        id: 'Karya audio-visual edukatif mengenai rehabilitasi lahan pascatambang untuk kemandirian pangan telah resmi memperoleh pencatatan Hak Kekayaan Intelektual (HKI).',
        en: 'Educational audio-visual work on post-mining land rehabilitation for food sovereignty officially registered under Indonesian Intellectual Property (HKI).',
      },
      deliverables: {
        id: ['Dokumentasi ciptaan & deskripsi karya', 'Pendaftaran Hak Cipta resmi'],
        en: ['Work documentation & technical brief', 'Official copyright registration'],
      },
      tags: ['HKI', 'Copyright', 'EdTech Video'],
      accent: 'butterYellow',
    },
    {
      id: 'learning-innovation',
      category: 'innovation',
      featured: false,
      year: '2026',
      badge: { id: 'Juara 1 Nasional', en: '1st Place National' },
      title: 'Juara 1 Learning Innovation',
      subtitle: {
        id: 'Inovasi Media & Strategi Pembelajaran Kimia Interaktif',
        en: 'Interactive Chemistry Learning Media & Pedagogical Innovation',
      },
      summary: {
        id: 'Merancang inovasi pembelajaran kreatif yang memadukan visualisasi konsep kimia dengan teknologi digital agar materi abstrak lebih mudah dipahami peserta didik.',
        en: 'Designed a creative learning innovation combining chemistry concept visualization with digital tools so abstract topics become intuitive for students.',
      },
      deliverables: {
        id: ['Desain media pembelajaran interaktif', 'Pengujian & presentasi inovasi'],
        en: ['Interactive learning media design', 'Innovation pitching & demonstration'],
      },
      tags: ['Learning Innovation', 'Chemistry Ed', 'UI/Media'],
      accent: 'powderBlue',
    },
    {
      id: 'gsa-gemini',
      category: 'content',
      featured: true,
      year: '2026',
      badge: { id: 'Google Indonesia · Rising Star', en: 'Google Indonesia · Rising Star' },
      title: 'Google Student Ambassador — AI & Campus Content',
      subtitle: {
        id: 'Seri Konten @tsyalykmla: AI Kitchen Sidekick, Gemini Productivity & Campus Adoption',
        en: '@tsyalykmla Content Series: AI Kitchen Sidekick, Gemini Productivity & Campus Adoption',
      },
      summary: {
        id: 'Mewakili Google Indonesia di lingkungan kampus untuk memperkenalkan ekosistem Gemini AI melalui konten Reels/Carousel yang relatable serta workshop produktivitas mahasiswa.',
        en: 'Represented Google Indonesia on campus to introduce Gemini AI through relatable Reels/Carousels and student productivity workshops.',
      },
      deliverables: {
        id: ['Kampanye konten #TeamGoogle & Gemini', 'Desain visual carousel & skrip video pendek', 'Workshop literasi AI untuk mahasiswa'],
        en: ['#TeamGoogle & Gemini content campaigns', 'Carousel design & short-form video scripts', 'Campus AI literacy workshops'],
      },
      tags: ['Content Creator', 'Google Gemini', 'Reels & Carousel', 'Workshop'],
      accent: 'powderBlue',
    },
    {
      id: 'microteaching-nasional',
      category: 'speaking',
      featured: false,
      year: '2026',
      badge: { id: 'Juara 1 Nasional', en: '1st Place National' },
      title: 'Juara I Microteaching Nasional — FKIP USN Kolaka',
      subtitle: {
        id: 'Kompetisi Mengajar & Komunikasi Pedagogis Tingkat Nasional',
        en: 'National Teaching & Pedagogical Communication Competition',
      },
      summary: {
        id: 'Menyampaikan simulasi pembelajaran kimia yang terstruktur, komunikatif, dan interaktif hingga meraih peringkat pertama tingkat nasional.',
        en: 'Delivered a structured, engaging chemistry teaching simulation, winning 1st place at the national level.',
      },
      deliverables: {
        id: ['Penyusunan RPP/modul ajar kreatif', 'Penyampaian materi & manajemen kelas'],
        en: ['Creative lesson plan design', 'Live pedagogical delivery & engagement'],
      },
      tags: ['Microteaching', 'Public Speaking', 'Pedagogy'],
      accent: 'softPink',
    },
    {
      id: 'mc-moderator',
      category: 'speaking',
      featured: false,
      year: '2025–2026',
      badge: { id: 'MC · Moderator · Event Lead', en: 'MC · Moderator · Event Lead' },
      title: 'MC, Moderator & Acara Konferensi / Kampus',
      subtitle: {
        id: 'ICACCE FPMIPA UPI 2026, EXPO Kimia UPI 2026 & Forum Diskusi Akademik',
        en: 'ICACCE FPMIPA UPI 2026, EXPO Kimia UPI 2026 & Academic Discussion Forums',
      },
      summary: {
        id: 'Berpengalaman memandu acara formal maupun semi-formal, menyusun rundown konferensi internasional, mendampingi moderator & pembicara, serta memimpin 7 sub-divisi acara.',
        en: 'Experienced in hosting formal and semi-formal events, structuring international conference rundowns, supporting speakers, and leading 7 event sub-divisions.',
      },
      deliverables: {
        id: ['Master of Ceremony & Moderator sesi diskusi', 'Manajemen rundown & koordinasi pembicara'],
        en: ['Master of Ceremony & panel moderation', 'Rundown design & speaker coordination'],
      },
      tags: ['MC', 'Moderator', 'Event Management'],
      accent: 'butterYellow',
    },
  ],

  journey: {
    education: [
      {
        period: 'Sep 2025 – Sekarang',
        title: 'Universitas Pendidikan Indonesia (UPI)',
        role: { id: 'S1 Pendidikan Kimia · Bandung', en: 'B.Ed. in Chemistry Education · Bandung' },
        highlight: 'Awardee Beasiswa Unggulan Kemendikdasmen 2025',
      },
      {
        period: 'Jul 2022 – Jun 2025',
        title: 'SMA Negeri 1 Sukaresmi',
        role: { id: 'Peminatan Kimia – Biologi · Cianjur', en: 'Science Track (Chemistry & Biology) · Cianjur' },
        highlight: 'Delegasi OSN Kimia 2024 & Juara II Debat PAI 2024',
      },
    ],
    experience: [
      {
        period: 'Apr 2026 – Agu 2026',
        org: 'Google Indonesia',
        role: 'Google Student Ambassador (Tier Gemini Rising Star)',
        desc: {
          id: 'Representasi resmi Google di kampus, merancang workshop AI & konten edukatif ekosistem Gemini.',
          en: 'Official campus ambassador driving Gemini AI adoption through creative content and student workshops.',
        },
      },
      {
        period: 'Jun 2026 – Sekarang',
        org: 'BEM KEMA FPMIPA UPI',
        role: 'Staff Bidang Akademik dan Profesi',
        desc: {
          id: 'Mengelola informasi karier & kompetisi serta menginisiasi program kesiapan pasca-kampus.',
          en: 'Curating career & competition pipelines and initiating post-campus readiness programs.',
        },
      },
      {
        period: 'Jun 2026 – Sekarang',
        org: 'Rumah Prestasi FPMIPA UPI',
        role: 'Staff Departemen Penalaran dan Literasi',
        desc: {
          id: 'Menginkubasi kandidat Pilmapres fakultas dan melatih delegasi debat NUDC & KDMI.',
          en: 'Incubating Pilmapres delegates and coaching competitive debate teams for NUDC & KDMI.',
        },
      },
      {
        period: 'Apr 2026 – Sekarang',
        org: 'EXPO Kimia UPI 2026 (BEM HMK)',
        role: 'Wakil Koordinator Divisi Acara',
        desc: {
          id: 'Merancang grand design berbasis SDGs, rubrik juri 5 lomba nasional, dan mengintegrasikan 7 sub-divisi.',
          en: 'Designed SDG-aligned event architecture, 5 national competition rubrics, and led 7 sub-divisions.',
        },
      },
      {
        period: 'Jun 2026',
        org: 'ICACCE FPMIPA UPI',
        role: 'Staff Divisi Acara (International Conference)',
        desc: {
          id: 'Menyusun book of program, abstrak internasional, rundown presisi, dan pendampingan moderator.',
          en: 'Compiled international abstract books, timed session rundowns, and supported panel moderators.',
        },
      },
      {
        period: 'Agu 2025 – Sep 2026',
        org: 'Forum Mahasiswa Cianjur UPI',
        role: 'Ketua Angkatan 2025',
        desc: {
          id: 'Memimpin koordinasi angkatan dan menjaga efektivitas komunikasi internal forum.',
          en: 'Led cohort coordination and internal communication across forum programs.',
        },
      },
    ],
  },

  gallerySlots: [
    {
      id: 'gal-1',
      title: 'Google Student Ambassador',
      caption: 'Gemini Rising Star · Campus AI',
      tint: 'bg-skyMist border-powderBlue',
      rotate: '-rotate-3',
      slotNumber: '01',
    },
    {
      id: 'gal-2',
      title: 'PKM-VGK AMLI 2026',
      caption: 'Juara 2 (Medali Perak) · STEM',
      tint: 'bg-blush border-softPink',
      rotate: 'rotate-2',
      slotNumber: '02',
    },
    {
      id: 'gal-3',
      title: 'MC & Moderator',
      caption: 'Stage & Academic Forum',
      tint: 'bg-butterYellow/60 border-butterYellow',
      rotate: '-rotate-2',
      slotNumber: '03',
    },
    {
      id: 'gal-4',
      title: 'Microteaching & Innovation',
      caption: 'Juara 1 Nasional · Chemistry Ed',
      tint: 'bg-cream border-kraft',
      rotate: 'rotate-3',
      slotNumber: '04',
    },
    {
      id: 'gal-5',
      title: 'BEM KEMA & EXPO Kimia',
      caption: 'FPMIPA UPI Leadership',
      tint: 'bg-blush border-softPink',
      rotate: '-rotate-1',
      slotNumber: '05',
    },
    {
      id: 'gal-6',
      title: 'Lifestyle & Content Shoot',
      caption: '@tsyalykmla · Bandung',
      tint: 'bg-skyMist border-powderBlue',
      rotate: 'rotate-2',
      slotNumber: '06',
    },
  ],
};
