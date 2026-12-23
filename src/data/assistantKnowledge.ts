import { Language } from './translations';
import { TabId } from '../types';
import { PORTFOLIO_DATA } from './portfolioData';

export type AssistantAction =
  | {
      type: 'navigate';
      tab: TabId;
      label: Record<Language, string>;
    }
  | {
      type: 'copy_email';
      label: Record<Language, string>;
    };

export interface AssistantReply {
  intent: 'greeting' | 'about' | 'projects' | 'skills' | 'audio' | 'gallery' | 'contact' | 'fallback';
  text: Record<Language, string>;
  actions?: AssistantAction[];
}

export interface QuickPrompt {
  id: string;
  label: Record<Language, string>;
  query: Record<Language, string>;
}

export const ASSISTANT_UI = {
  title: 'MHT Assistant',
  status: {
    en: 'Online • Instant Reply',
    tr: 'Çevrimiçi • Anında Yanıt',
  } as Record<Language, string>,
  welcome: {
    en: "Hi! I'm MHT Assistant, Muhammed Harun Temel's portfolio guide. Ask me anything about his B.S. in Information Systems, projects, tech stack, intermediate audio mixing & mastering, or contact info!",
    tr: "Merhaba! Ben MHT Assistant, Muhammed Harun Temel'in portfolyo rehberiyim. Bilişim Sistemleri eğitimi, projeleri, teknoloji yığını, orta seviye ses miksaj & mastering deneyimi veya iletişim bilgileri hakkında bana dilediğinizi sorabilirsiniz!",
  } as Record<Language, string>,
  placeholder: {
    en: 'Ask about Harun, projects, skills...',
    tr: 'Harun, projeler veya yetenekler hakkında sor...',
  } as Record<Language, string>,
  resetTooltip: {
    en: 'Reset conversation',
    tr: 'Sohbeti sıfırla',
  } as Record<Language, string>,
  closeTooltip: {
    en: 'Close assistant',
    tr: 'Asistanı kapat',
  } as Record<Language, string>,
  openTooltip: {
    en: 'Open MHT Assistant',
    tr: 'MHT Assistant’ı Aç',
  } as Record<Language, string>,
  sendAria: {
    en: 'Send message',
    tr: 'Mesaj gönder',
  } as Record<Language, string>,
  copiedLabel: {
    en: 'Copied!',
    tr: 'Kopyalandı!',
  } as Record<Language, string>,
};

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'who',
    label: { en: 'Who is Harun?', tr: 'Harun kimdir?' },
    query: { en: 'Who is Harun?', tr: 'Harun kimdir?' },
  },
  {
    id: 'projects',
    label: { en: 'Projects', tr: 'Projeler' },
    query: { en: 'Tell me about his projects', tr: 'Projeleri nelerdir?' },
  },
  {
    id: 'skills',
    label: { en: 'Skills & Audio', tr: 'Yetenekler & Ses' },
    query: { en: 'What are his skills and audio experience?', tr: 'Yetenekleri ve ses miksaj deneyimi nedir?' },
  },
  {
    id: 'contact',
    label: { en: 'Contact', tr: 'İletişim' },
    query: { en: 'How can I contact Harun?', tr: 'Harun ile nasıl iletişime geçebilirim?' },
  },
];

const REPLIES: Record<AssistantReply['intent'], AssistantReply> = {
  greeting: {
    intent: 'greeting',
    text: {
      en: "Hello! Welcome to Muhammed Harun Temel's portfolio. You can ask me about his Information Systems degree in Zonguldak, his 4 featured projects, his coding & audio mixing skills, or how to get in touch.",
      tr: "Merhaba! Muhammed Harun Temel'in portfolyosuna hoş geldiniz. Zonguldak'taki Bilişim Sistemleri eğitimi, öne çıkan 4 projesi, yazılım ve ses miksaj yetenekleri ya da iletişim bilgileri hakkında soru sorabilirsiniz.",
    },
  },
  about: {
    intent: 'about',
    text: {
      en: "Muhammed Harun Temel is an undergraduate B.S. in Information Systems student at Zonguldak Bülent Ecevit University, Türkiye. With a practical, logic-first mindset, he bridges software engineering and business logic—building modern web apps, Python algorithms, Steam indie games, and intermediate-level audio mixes.",
      tr: "Muhammed Harun Temel, Zonguldak Bülent Ecevit Üniversitesi'nde Bilişim Sistemleri lisans öğrencisidir. Pratik ve mantık odaklı yaklaşımıyla yazılım mühendisliği ve iş mantığını bir araya getirerek modern web uygulamaları, Python algoritmaları, Steam için bağımsız oyunlar ve orta seviye ses miksaj/mastering çalışmaları üretmektedir.",
    },
    actions: [
      {
        type: 'navigate',
        tab: 'about',
        label: { en: 'View About & Education', tr: 'Hakkımda & Eğitim’e Git' },
      },
    ],
  },
  projects: {
    intent: 'projects',
    text: {
      en: 'Harun focuses on 4 core projects:\n1. Indie Steam Game Project — commercial-focused small-scale indie game for Steam.\n2. Python Algorithmic & Number-System Toolkit — logic-driven CLI tools for base conversions.\n3. Responsive Web Architecture Showcase — HTML5, CSS3, React & TypeScript grid UI.\n4. Digital Visuals & Game Asset Pipeline — custom sprites and collages crafted with GIMP.',
      tr: 'Harun 4 ana proje üzerinde çalışmaktadır:\n1. Bağımsız Steam Oyun Projesi — Steam için geliştirilen ticari odaklı küçük ölçekli bağımsız oyun.\n2. Python Algoritma & Sayı Sistemleri Araç Seti — taban dönüşümleri ve problem çözümü için CLI araçları.\n3. Duyarlı Web Mimarisi Vitrini — HTML5, CSS3, React ve TypeScript ile modern arayüzler.\n4. Dijital Görseller & Oyun Varlık Hattı — GIMP ile özel sprite ve dijital kolaj üretimi.',
    },
    actions: [
      {
        type: 'navigate',
        tab: 'projects',
        label: { en: 'Explore Projects Tab', tr: 'Projeler Sekmesini Aç' },
      },
    ],
  },
  skills: {
    intent: 'skills',
    text: {
      en: 'Core Tech & Tools: Python, HTML5, CSS3, JavaScript/TypeScript, React, Tailwind CSS, Information Systems, Algorithms, Computer Architecture, Visual Studio / VS Code, Git/GitHub, and GIMP.\n\nAudio Production: Intermediate-level Audio Mixing & Mastering (vocal/track balancing, EQ, compression, loudness normalization, and clean audio finishing for music & game/media projects).',
      tr: 'Temel Teknolojiler & Araçlar: Python, HTML5, CSS3, JavaScript/TypeScript, React, Tailwind CSS, Bilişim Sistemleri, Algoritmalar, Bilgisayar Mimarisi, Visual Studio / VS Code, Git/GitHub ve GIMP.\n\nSes Prodüksiyonu: Orta seviye Ses Miksaj & Mastering (müzik ve oyun/medya projeleri için vokal/kanal dengeleme, EQ, kompresyon, ses yüksekliği normalizasyonu ve temiz ses sonlandırma).',
    },
    actions: [
      {
        type: 'navigate',
        tab: 'skills',
        label: { en: 'View Full Skills', tr: 'Yetenekler Sekmesini Aç' },
      },
    ],
  },
  audio: {
    intent: 'audio',
    text: {
      en: 'Harun has Intermediate-level experience in Audio Mixing & Mastering—covering vocal and track balancing, EQ sculpting, dynamic compression, target LUFS loudness normalization, and clean audio finishing for both music and indie game/media projects.',
      tr: 'Harun, Ses Miksaj & Mastering alanında Orta Seviye deneyime sahiptir. Müzik ve bağımsız oyun/medya projeleri için vokal ve kanal dengeleme, EQ şekillendirme, dinamik kompresyon, hedef LUFS ses yüksekliği normalizasyonu ve temiz ses sonlandırma çalışmaları yapmaktadır.',
    },
    actions: [
      {
        type: 'navigate',
        tab: 'skills',
        label: { en: 'Open Skills & Audio', tr: 'Yetenekler & Ses’e Git' },
      },
    ],
  },
  contact: {
    intent: 'contact',
    text: {
      en: `You can reach Muhammed Harun Temel directly at ${PORTFOLIO_DATA.email}. He is based in Zonguldak, Türkiye (UTC+3) and open to internships and collaborations!`,
      tr: `Muhammed Harun Temel'e doğrudan ${PORTFOLIO_DATA.email} adresi üzerinden ulaşabilirsiniz. Zonguldak, Türkiye'de (UTC+3) bulunmakta olup staj ve iş birliklerine açıktır.`,
    },
    actions: [
      {
        type: 'copy_email',
        label: { en: 'Copy Email', tr: 'E-postayı Kopyala' },
      },
      {
        type: 'navigate',
        tab: 'contact',
        label: { en: 'Go to Contact', tr: 'İletişim Sekmesine Git' },
      },
    ],
  },
  gallery: {
    intent: 'gallery',
    text: {
      en: 'You can browse Muhammed Harun Temel’s personal photos and snapshots in the Gallery tab.',
      tr: 'Muhammed Harun Temel’in kişisel fotoğraflarını ve karelerini Galeri sekmesinde inceleyebilirsiniz.',
    },
    actions: [
      {
        type: 'navigate',
        tab: 'gallery',
        label: { en: 'Open Gallery Tab', tr: 'Galeri Sekmesini Aç' },
      },
    ],
  },
  fallback: {
    intent: 'fallback',
    text: {
      en: "I'm specialized in Muhammed Harun Temel's portfolio! Try asking about his education at Zonguldak Bülent Ecevit University, his 4 featured projects, his coding & intermediate audio mixing/mastering skills, or how to contact him.",
      tr: "Ben yalnızca Muhammed Harun Temel'in portfolyosu hakkında bilgi verebiliyorum! Zonguldak Bülent Ecevit Üniversitesi'ndeki eğitimi, 4 projesi, yazılım ve orta seviye ses miksaj/mastering yetenekleri ya da iletişim bilgileri hakkında soru sorabilirsiniz.",
    },
  },
};

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();
}

function matchesAny(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

export function matchAssistantIntent(rawQuery: string): AssistantReply {
  const q = normalizeText(rawQuery);

  if (!q) {
    return REPLIES.fallback;
  }

  const hasContact = matchesAny(q, [
    'contact',
    'email',
    'e-posta',
    'eposta',
    'mail',
    'gmail',
    'iletisim',
    'ulas',
    'reach',
    'hire',
    'intern',
    'staj',
    'collab',
    'is birligi',
    'mesaj',
    'message',
  ]);
  if (hasContact) {
    return REPLIES.contact;
  }

  const hasProjects = matchesAny(q, [
    'project',
    'proje',
    'steam',
    'game',
    'oyun',
    'toolkit',
    'number-system',
    'number system',
    'sayi',
    'taban',
    'showcase',
    'vitrin',
    'asset',
    'varlik',
    'collage',
    'kolaj',
    'sprite',
    'work',
    'calisma',
  ]);

  const hasSkills = matchesAny(q, [
    'skill',
    'yetenek',
    'tech',
    'stack',
    'teknoloji',
    'tool',
    'arac',
    'python',
    'html',
    'css',
    'javascript',
    'typescript',
    'react',
    'git',
    'github',
    'visual studio',
    'gimp',
    'architecture',
    'mimari',
    'algoritm',
    'capability',
    'yetkinlik',
  ]);

  const hasAudio = matchesAny(q, [
    'mix',
    'master',
    'miksaj',
    'audio',
    'ses',
    'music',
    'muzik',
    'eq',
    'compress',
    'loudness',
    'lufs',
    'vokal',
    'vocal',
  ]);

  const hasAbout = matchesAny(q, [
    'who',
    'kim',
    'about',
    'hakkin',
    'bio',
    'ozgecmis',
    'educat',
    'egitim',
    'universit',
    'bulent ecevit',
    'zbeu',
    'zonguldak',
    'information system',
    'bilisim',
    'student',
    'ogrenci',
    'okul',
    'bolum',
    'harun',
    'temel',
  ]);

  // If user asks specifically about both skills & audio (e.g. quick prompt), return full skills reply
  if (hasSkills && hasAudio) {
    return REPLIES.skills;
  }
  if (hasAudio && !hasProjects) {
    return REPLIES.audio;
  }
  if (hasSkills) {
    return REPLIES.skills;
  }
  if (hasProjects) {
    return REPLIES.projects;
  }
  if (hasAbout) {
    return REPLIES.about;
  }

  const hasGallery = matchesAny(q, [
    'gallery',
    'galeri',
    'photo',
    'foto',
    'fotograf',
    'picture',
    'resim',
    'snapshot',
    'image',
  ]);
  if (hasGallery) {
    return REPLIES.gallery;
  }

  const hasGreeting = matchesAny(q, [
    'hello',
    'hi',
    'hey',
    'merhaba',
    'selam',
    'slm',
    'iyi gunler',
    'gunaydin',
    'nasilsin',
    'how are you',
  ]);
  if (hasGreeting) {
    return REPLIES.greeting;
  }

  return REPLIES.fallback;
}
