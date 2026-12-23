export type Language = 'en' | 'tr';

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    gallery: string;
    contact: string;
    resume: string;
    toggleTheme: string;
    toggleMenu: string;
    toggleLanguage: string;
  };
  hero: {
    statusMessage: string;
    greeting: string;
    role: string;
    shortBio: string;
    ctaProjects: string;
    ctaContact: string;
    copyEmailTooltip: string;
    toolkitTitle: string;
    codeHeader: string;
    codeComments: {
      python: string;
      web: string;
      game: string;
      audio: string;
    };
    stats: {
      label: string;
      value: string;
    }[];
  };
  about: {
    badge: string;
    heading: string;
    subheading: string;
    storyTitle: string;
    detailedBio: string[];
    coreInterestsLabel: string;
    coreInterests: {
      systems: string;
      software: string;
      gamedev: string;
      audio: string;
    };
    quote: string;
    educationTitle: string;
    educationSubtitle: string;
    education: {
      year: string;
      title: string;
      institution: string;
      description: string;
      highlights: string[];
    }[];
    milestonesTitle: string;
    milestonesSubtitle: string;
    milestones: {
      year: string;
      title: string;
      description: string;
    }[];
  };
  projects: {
    badge: string;
    heading: string;
    subheading: string;
    categories: {
      key: 'all' | 'web' | 'python' | 'game' | 'tools';
      label: string;
    }[];
    liveDemoLabel: string;
    githubRepoLabel: string;
    githubCta: string;
  };
  skills: {
    badge: string;
    heading: string;
    subheading: string;
    capabilitiesSuffix: string;
    summaryLeft: string;
    summaryRight: string;
  };
  gallery: {
    badge: string;
    heading: string;
    subheading: string;
    photoCountSuffix: string;
    viewPhoto: string;
    closeModal: string;
    previousPhoto: string;
    nextPhoto: string;
    emptyState: string;
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    directEmailTitle: string;
    directEmailDesc: string;
    copyButton: string;
    copiedButton: string;
    locationLabel: string;
    timezoneLabel: string;
    timezoneValue: string;
    socialsLabel: string;
    formTitle: string;
    formSubtitle: string;
    submittedTitle: string;
    submittedDesc: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
    };
    submitButton: string;
    submittingButton: string;
    toasts: {
      emailCopied: string;
      missingFields: string;
      messageSent: string;
    };
  };
  footer: {
    craftedPrefix: string;
    craftedSuffix: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: 'Muhammed Harun Temel | Information Systems Student & Software Developer',
      description:
        'Personal portfolio of Muhammed Harun Temel - Information Systems Student & Indie Game Developer in Zonguldak, Türkiye.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      gallery: 'Gallery',
      contact: 'Contact',
      resume: 'Resume / CV',
      toggleTheme: 'Toggle Theme',
      toggleMenu: 'Toggle Navigation Menu',
      toggleLanguage: 'Switch Language',
    },
    hero: {
      statusMessage: 'Based in Zonguldak, Türkiye • Open to internships & collaborations',
      greeting: "Hi, I'm",
      role: 'Information Systems Student | Software & Indie Game Developer',
      shortBio:
        'Undergraduate Information Systems student in Zonguldak, Türkiye. Focused on bridging software engineering and business logic—building modern web applications, writing clean Python algorithms, and developing indie games for Steam.',
      ctaProjects: 'Explore Projects',
      ctaContact: 'Get in Touch',
      copyEmailTooltip: 'Copy Email',
      toolkitTitle: 'Primary Toolkit',
      codeHeader: '// developer profile',
      codeComments: {
        python: '/* Algorithms */',
        web: '/* Modern Web */',
        game: '/* Indie */',
        audio: '/* Audio */',
      },
      stats: [
        { label: 'Target Platform', value: 'Steam' },
        { label: 'Core Tooling', value: 'Python' },
        { label: 'Frontend', value: 'HTML/CSS' },
        { label: 'Design Tool', value: 'GIMP' },
      ],
    },
    about: {
      badge: 'BACKGROUND & EXPERIENCE',
      heading: 'About Me & Education',
      subheading: 'A glimpse into my journey as a student engineer, problem solver, and builder.',
      storyTitle: 'My Story & Mindset',
      detailedBio: [
        'Hello! I am an undergraduate Information Systems student at Zonguldak Bülent Ecevit University, Türkiye, driven by a practical, logic-first approach to systems thinking, programming, and digital product creation.',
        'My academic and personal focus bridges software engineering and business logic—designing responsive web architectures with HTML5, CSS3, and React/TypeScript, developing clean algorithmic toolkits in Python, and understanding computational architecture.',
        'In parallel with my studies, I actively plan and develop commercial-focused indie games targeting release on Steam, combining custom game logic, systems analysis, and creative asset pipelines crafted with GIMP. Beyond visual and software work, I also bring intermediate-level experience in audio mixing and mastering—balancing vocals and tracks with EQ, compression, and loudness normalization for music and game/media projects.',
      ],
      coreInterestsLabel: 'Core Interests',
      coreInterests: {
        systems: 'Systems Analysis',
        software: 'Software Development',
        gamedev: 'Indie Game Production',
        audio: 'Audio Mixing & Mastering',
      },
      quote:
        '"Bridging software engineering, systems analysis, and creative game logic with a practical, logic-first mindset."',
      educationTitle: 'Academic Background',
      educationSubtitle: 'Undergraduate studies & core focus areas',
      education: [
        {
          year: 'Undergraduate',
          title: 'B.S. in Information Systems',
          institution: 'Zonguldak Bülent Ecevit University, Türkiye',
          description:
            'Gaining a rigorous, logic-driven foundation in computing systems, algorithmic problem solving, software design, and business information integration.',
          highlights: [
            'Programming Fundamentals (Python, Logic & Problem Solving)',
            'Web Development (HTML5, CSS3, JavaScript/TypeScript)',
            'Computer Architecture & Hardware Fundamentals',
            'Systems Analysis, Design & Indie Game Production',
          ],
        },
      ],
      milestonesTitle: 'Key Milestones',
      milestonesSubtitle: 'Projects & active initiatives',
      milestones: [
        {
          year: 'Active',
          title: 'Steam Commercial Indie Game',
          description:
            'Planning and developing a commercial-focused indie game project targeted for Steam.',
        },
        {
          year: '2024',
          title: 'Python Algorithmic Toolkit',
          description:
            'Engineered CLI base-conversion and computational problem-solving utilities.',
        },
        {
          year: '2024',
          title: 'Web Architecture Showcase',
          description:
            'Built clean, responsive web user interfaces following modern design standards.',
        },
      ],
    },
    projects: {
      badge: 'FEATURED WORK',
      heading: 'Selected Projects',
      subheading:
        'Bento-style showcase of game development, Python algorithms, web architecture, and digital assets.',
      categories: [
        { key: 'all', label: 'All' },
        { key: 'web', label: 'Web Development' },
        { key: 'python', label: 'Python / Algorithms' },
        { key: 'game', label: 'Indie Game Dev' },
        { key: 'tools', label: 'Tools & Graphics' },
      ],
      liveDemoLabel: 'Live Demo / Steam',
      githubRepoLabel: 'GitHub Repo',
      githubCta: 'Discover more repositories on GitHub →',
    },
    skills: {
      badge: 'TECHNICAL & CREATIVE CAPABILITIES',
      heading: 'Tech Stack & Tooling',
      subheading:
        'Languages, systems theory, creative tools, and audio production skills I utilize across software and media projects.',
      capabilitiesSuffix: 'capabilities',
      summaryLeft: '● ALWAYS EXPANDING & LEARNING',
      summaryRight: 'SOFTWARE • GAME DEV • AUDIO PRODUCTION',
    },
    gallery: {
      badge: 'PERSONAL GALLERY',
      heading: 'Moments & Snapshots',
      subheading: 'A curated collection of personal photos and snapshots from my journey.',
      photoCountSuffix: 'photos',
      viewPhoto: 'View full photo',
      closeModal: 'Close preview',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      emptyState: 'No photos found in public/gallery/.',
    },
    contact: {
      badge: "LET'S CONNECT",
      heading: 'Get in Touch',
      subheading:
        'Have an internship opportunity, a project idea, or just want to chat tech? My inbox is always open.',
      directEmailTitle: 'Direct Email',
      directEmailDesc: 'Click below to copy my personal email directly to your clipboard.',
      copyButton: 'Copy Email',
      copiedButton: 'Copied!',
      locationLabel: 'Location',
      timezoneLabel: 'Timezone',
      timezoneValue: 'UTC+3 (TRT) (Fast response)',
      socialsLabel: 'Connect on Socials',
      formTitle: 'Send a Message',
      formSubtitle: 'I usually reply within 24 hours',
      submittedTitle: 'Message Sent!',
      submittedDesc: "Thanks for reaching out! I'll read your note and get back to you shortly.",
      fields: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Jane Doe',
        emailLabel: 'Your Email',
        emailPlaceholder: 'jane@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project Inquiry / Internship Opportunity',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me a bit about what you have in mind...',
      },
      submitButton: 'Send Message',
      submittingButton: 'Sending message...',
      toasts: {
        emailCopied: 'Email address copied to clipboard!',
        missingFields: 'Please fill out all required fields.',
        messageSent: 'Thank you! Your message has been sent.',
      },
    },
    footer: {
      craftedPrefix: 'Crafted with',
      craftedSuffix: 'using React, Tailwind & Framer Motion',
      backToTop: 'Back to Top',
    },
  },
  tr: {
    meta: {
      title: 'Muhammed Harun Temel | Bilişim Sistemleri Öğrencisi & Yazılım Geliştirici',
      description:
        'Muhammed Harun Temel kişisel portfolyosu - Zonguldak, Türkiye merkezli Bilişim Sistemleri Öğrencisi, Yazılım ve Bağımsız Oyun Geliştirici.',
    },
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkımda',
      projects: 'Projeler',
      skills: 'Yetenekler',
      gallery: 'Galeri',
      contact: 'İletişim',
      resume: 'Özgeçmiş / CV',
      toggleTheme: 'Temayı Değiştir',
      toggleMenu: 'Menüyü Aç / Kapat',
      toggleLanguage: 'Dili Değiştir',
    },
    hero: {
      statusMessage: 'Zonguldak, Türkiye • Staj ve iş birliklerine açık',
      greeting: 'Merhaba, ben',
      role: 'Bilişim Sistemleri Öğrencisi | Yazılım & Bağımsız Oyun Geliştirici',
      shortBio:
        "Zonguldak'ta Bilişim Sistemleri lisans öğrencisi. Yazılım mühendisliği ile iş mantığını birleştirerek modern web uygulamaları geliştiriyor, temiz Python algoritmaları yazıyor ve Steam için bağımsız oyunlar üretiyorum.",
      ctaProjects: 'Projeleri İncele',
      ctaContact: 'İletişime Geç',
      copyEmailTooltip: 'E-postayı Kopyala',
      toolkitTitle: 'Temel Araç Seti',
      codeHeader: '// geliştirici profili',
      codeComments: {
        python: '/* Algoritmalar */',
        web: '/* Modern Web */',
        game: '/* Bağımsız */',
        audio: '/* Ses */',
      },
      stats: [
        { label: 'Hedef Platform', value: 'Steam' },
        { label: 'Temel Dil', value: 'Python' },
        { label: 'Ön Yüz', value: 'HTML/CSS' },
        { label: 'Tasarım Aracı', value: 'GIMP' },
      ],
    },
    about: {
      badge: 'GEÇMİŞ & DENEYİM',
      heading: 'Hakkımda & Eğitim',
      subheading:
        'Bir bilişim öğrencisi, problem çözücü ve ürün geliştirici olarak yolculuğuma kısa bir bakış.',
      storyTitle: 'Hikayem & Yaklaşımım',
      detailedBio: [
        'Merhaba! Zonguldak Bülent Ecevit Üniversitesi Bilişim Sistemleri lisans öğrencisiyim. Sistem düşüncesi, programlama ve dijital ürün geliştirme süreçlerine pratik ve mantık odaklı bir yaklaşımla yaklaşıyorum.',
        'Akademik ve bireysel odağım yazılım mühendisliği ile iş mantığını bir araya getirmek üzerine kurulu: HTML5, CSS3 ve React/TypeScript ile duyarlı web mimarileri tasarlıyor, Python ile temiz algoritmik araçlar geliştiriyor ve bilgisayar mimarisi temelleri üzerine çalışıyorum.',
        'Eğitimime paralel olarak, özel oyun mantığı, sistem analizi ve GIMP ile oluşturulan görsel varlık hatlarını birleştirerek Steam platformu hedefli ticari ölçekli bağımsız oyunlar planlıyor ve geliştiriyorum. Yazılım ve görsel çalışmaların yanı sıra, müzik ve oyun/medya projeleri için EQ, kompresyon ve ses yüksekliği normalizasyonu odaklı orta seviye ses miksaj ve mastering deneyimine sahibim.',
      ],
      coreInterestsLabel: 'Temel İlgi Alanları',
      coreInterests: {
        systems: 'Sistem Analizi',
        software: 'Yazılım Geliştirme',
        gamedev: 'Bağımsız Oyun Üretimi',
        audio: 'Ses Miksaj & Mastering',
      },
      quote:
        '"Pratik ve mantık odaklı bir yaklaşımla yazılım mühendisliği, sistem analizi ve yaratıcı oyun mantığını bir araya getiriyorum."',
      educationTitle: 'Eğitim Geçmişi',
      educationSubtitle: 'Lisans eğitimi ve temel odak alanları',
      education: [
        {
          year: 'Lisans',
          title: 'Bilişim Sistemleri Lisans Programı',
          institution: 'Zonguldak Bülent Ecevit Üniversitesi, Türkiye',
          description:
            'Bilişim sistemleri, algoritmik problem çözme, yazılım tasarımı ve kurumsal bilgi entegrasyonu alanlarında mantık temelli sağlam bir akademik altyapı.',
          highlights: [
            'Programlama Temelleri (Python, Mantık & Problem Çözme)',
            'Web Geliştirme (HTML5, CSS3, JavaScript/TypeScript)',
            'Bilgisayar Mimarisi ve Donanım Temelleri',
            'Sistem Analizi, Tasarımı & Bağımsız Oyun Üretimi',
          ],
        },
      ],
      milestonesTitle: 'Önemli Dönüm Noktaları',
      milestonesSubtitle: 'Projeler ve aktif çalışmalar',
      milestones: [
        {
          year: 'Aktif',
          title: 'Steam Bağımsız Oyun Projesi',
          description:
            'Steam için hedeflenen ticari odaklı küçük ölçekli bağımsız oyun planlama ve geliştirme süreci.',
        },
        {
          year: '2024',
          title: 'Python Algoritma Araç Seti',
          description:
            'Sayı tabanı dönüşümleri ve hesaplamalı problem çözme için komut satırı araçları geliştirildi.',
        },
        {
          year: '2024',
          title: 'Web Mimarisi Vitrini',
          description:
            'Modern tasarım standartlarına uygun, temiz ve tam duyarlı web arayüzleri inşa edildi.',
        },
      ],
    },
    projects: {
      badge: 'ÖNE ÇIKAN ÇALIŞMALAR',
      heading: 'Seçili Projeler',
      subheading:
        'Oyun geliştirme, Python algoritmaları, web mimarisi ve dijital tasarım varlıklarını içeren Bento vitrini.',
      categories: [
        { key: 'all', label: 'Tümü' },
        { key: 'web', label: 'Web Geliştirme' },
        { key: 'python', label: 'Python / Algoritmalar' },
        { key: 'game', label: 'Bağımsız Oyun' },
        { key: 'tools', label: 'Araçlar & Tasarım' },
      ],
      liveDemoLabel: 'Canlı Demo / Steam',
      githubRepoLabel: 'GitHub Reposu',
      githubCta: 'GitHub üzerinden daha fazla projeyi inceleyin →',
    },
    skills: {
      badge: 'TEKNİK & YARATICI YETKİNLİKLER',
      heading: 'Teknoloji Yığını & Araçlar',
      subheading:
        'Yazılım, oyun ve medya projelerinde kullandığım programlama dilleri, sistem mimarisi bilgisi, üretim araçları ve ses prodüksiyonu yetkinlikleri.',
      capabilitiesSuffix: 'yetkinlik',
      summaryLeft: '● SÜREKLİ GELİŞİM & ÖĞRENME',
      summaryRight: 'YAZILIM • OYUN GELİŞTİRME • SES PRODÜKSİYONU',
    },
    gallery: {
      badge: 'KİŞİSEL GALERİ',
      heading: 'Anlar & Kareler',
      subheading: 'Yolculuğumdan kişisel fotoğraflar ve anlık karelerden oluşan bir seçki.',
      photoCountSuffix: 'fotoğraf',
      viewPhoto: 'Fotoğrafı büyüt',
      closeModal: 'Önizlemeyi kapat',
      previousPhoto: 'Önceki fotoğraf',
      nextPhoto: 'Sonraki fotoğraf',
      emptyState: 'public/gallery/ klasöründe fotoğraf bulunamadı.',
    },
    contact: {
      badge: 'İLETİŞİME GEÇİN',
      heading: 'İletişime Geç',
      subheading:
        'Bir staj fırsatı, proje fikri veya teknoloji üzerine sohbet etmek için bana dilediğiniz zaman ulaşabilirsiniz.',
      directEmailTitle: 'Doğrudan E-posta',
      directEmailDesc: 'Kişisel e-posta adresimi doğrudan panoya kopyalamak için aşağıya tıklayın.',
      copyButton: 'E-postayı Kopyala',
      copiedButton: 'Kopyalandı!',
      locationLabel: 'Konum',
      timezoneLabel: 'Saat Dilimi',
      timezoneValue: 'UTC+3 (TSİ) (Hızlı dönüş)',
      socialsLabel: 'Sosyal Medya',
      formTitle: 'Mesaj Gönder',
      formSubtitle: 'Genellikle 24 saat içinde yanıt veririm',
      submittedTitle: 'Mesaj Gönderildi!',
      submittedDesc:
        'İletişime geçtiğiniz için teşekkürler! Mesajınızı inceleyip en kısa sürede size dönüş yapacağım.',
      fields: {
        nameLabel: 'Adınız',
        namePlaceholder: 'Adınız Soyadınız',
        emailLabel: 'E-posta Adresiniz',
        emailPlaceholder: 'ornek@eposta.com',
        subjectLabel: 'Konu',
        subjectPlaceholder: 'Proje Talebi / Staj Fırsatı',
        messageLabel: 'Mesajınız',
        messagePlaceholder: 'Aklınızdaki proje veya konu hakkında kısaca bilgi verin...',
      },
      submitButton: 'Mesaj Gönder',
      submittingButton: 'Mesaj gönderiliyor...',
      toasts: {
        emailCopied: 'E-posta adresi panoya kopyalandı!',
        missingFields: 'Lütfen tüm zorunlu alanları doldurun.',
        messageSent: 'Teşekkürler! Mesajınız gönderildi.',
      },
    },
    footer: {
      craftedPrefix: 'React, Tailwind & Framer Motion ile',
      craftedSuffix: 'kullanılarak tasarlandı',
      backToTop: 'Yukarı Çık',
    },
  },
};
