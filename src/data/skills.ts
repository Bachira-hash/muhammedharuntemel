import { Language } from './translations';

export type SkillLevelKey = 'advanced' | 'proficient' | 'intermediate' | 'familiar';

export interface SkillItem {
  levelKey: SkillLevelKey;
  isPrimary?: boolean;
  content: Record<
    Language,
    {
      name: string;
      levelLabel: string;
      detail?: string;
    }
  >;
}

export interface SkillCategory {
  id: string;
  content: Record<
    Language,
    {
      title: string;
      description: string;
    }
  >;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    content: {
      en: {
        title: 'Programming Languages',
        description: 'Core languages for algorithmic logic, system scripting, and web interfaces.',
      },
      tr: {
        title: 'Programlama Dilleri',
        description: 'Algoritmik mantık, sistem betikleri ve web arayüzleri için temel diller.',
      },
    },
    skills: [
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'Python', levelLabel: 'Advanced' },
          tr: { name: 'Python', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'HTML5', levelLabel: 'Advanced' },
          tr: { name: 'HTML5', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'CSS3', levelLabel: 'Advanced' },
          tr: { name: 'CSS3', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'proficient',
        isPrimary: true,
        content: {
          en: { name: 'JavaScript / TypeScript', levelLabel: 'Proficient' },
          tr: { name: 'JavaScript / TypeScript', levelLabel: 'Yetkin' },
        },
      },
    ],
  },
  {
    id: 'systems',
    content: {
      en: {
        title: 'Core Systems & Architecture',
        description: 'Academic foundation in systems thinking, hardware architecture, and computation.',
      },
      tr: {
        title: 'Temel Sistemler & Mimari',
        description: 'Sistem düşüncesi, donanım mimarisi ve hesaplama kuramında akademik temel.',
      },
    },
    skills: [
      {
        levelKey: 'proficient',
        isPrimary: true,
        content: {
          en: { name: 'Information Systems', levelLabel: 'Proficient' },
          tr: { name: 'Bilişim Sistemleri', levelLabel: 'Yetkin' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'Algorithms & Logic', levelLabel: 'Advanced' },
          tr: { name: 'Algoritmalar & Mantık', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'proficient',
        isPrimary: true,
        content: {
          en: { name: 'Computer Architecture', levelLabel: 'Proficient' },
          tr: { name: 'Bilgisayar Mimarisi', levelLabel: 'Yetkin' },
        },
      },
      {
        levelKey: 'proficient',
        isPrimary: true,
        content: {
          en: { name: 'Systems Analysis & Design', levelLabel: 'Proficient' },
          tr: { name: 'Sistem Analizi ve Tasarımı', levelLabel: 'Yetkin' },
        },
      },
    ],
  },
  {
    id: 'web',
    content: {
      en: {
        title: 'Web & Software Engineering',
        description: 'Modern framework components, state management, and interface layouts.',
      },
      tr: {
        title: 'Web & Yazılım Mühendisliği',
        description: 'Modern çerçeve bileşenleri, durum yönetimi ve duyarlı arayüz tasarımları.',
      },
    },
    skills: [
      {
        levelKey: 'proficient',
        isPrimary: true,
        content: {
          en: { name: 'React.js', levelLabel: 'Proficient' },
          tr: { name: 'React.js', levelLabel: 'Yetkin' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'Tailwind CSS', levelLabel: 'Advanced' },
          tr: { name: 'Tailwind CSS', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'Responsive UI/UX Design', levelLabel: 'Advanced' },
          tr: { name: 'Duyarlı UI/UX Tasarımı', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'proficient',
        isPrimary: false,
        content: {
          en: { name: 'Component Architecture', levelLabel: 'Proficient' },
          tr: { name: 'Bileşen Mimarisi', levelLabel: 'Yetkin' },
        },
      },
    ],
  },
  {
    id: 'tools',
    content: {
      en: {
        title: 'Tools & Production',
        description: 'IDEs, version control workflows, indie game production, and digital graphics.',
      },
      tr: {
        title: 'Araçlar & Üretim',
        description: 'Geliştirme ortamları, sürüm kontrolü, bağımsız oyun üretimi ve dijital grafik.',
      },
    },
    skills: [
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'Git & GitHub', levelLabel: 'Advanced' },
          tr: { name: 'Git & GitHub', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'Visual Studio & VS Code', levelLabel: 'Advanced' },
          tr: { name: 'Visual Studio & VS Code', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'advanced',
        isPrimary: true,
        content: {
          en: { name: 'GIMP (Graphics & Sprites)', levelLabel: 'Advanced' },
          tr: { name: 'GIMP (Grafik & Sprite)', levelLabel: 'İleri Seviye' },
        },
      },
      {
        levelKey: 'proficient',
        isPrimary: true,
        content: {
          en: { name: 'Indie Game Production', levelLabel: 'Proficient' },
          tr: { name: 'Bağımsız Oyun Üretimi', levelLabel: 'Yetkin' },
        },
      },
    ],
  },
  {
    id: 'audio',
    content: {
      en: {
        title: 'Audio Production',
        description:
          'Clean audio finishing, track balancing, and dynamic processing for music and game/media projects.',
      },
      tr: {
        title: 'Ses Prodüksiyonu',
        description:
          'Müzik ve oyun/medya projeleri için temiz ses sonlandırma, kanal dengeleme ve dinamik işleme.',
      },
    },
    skills: [
      {
        levelKey: 'intermediate',
        isPrimary: true,
        content: {
          en: {
            name: 'Mixing & Mastering',
            levelLabel: 'Intermediate Level',
            detail:
              'Vocal/track balancing, EQ, compression, loudness normalization, and clean audio finishing for music and game/media projects.',
          },
          tr: {
            name: 'Miksaj & Mastering',
            levelLabel: 'Orta Seviye',
            detail:
              'Müzik ve oyun/medya projeleri için vokal/kanal dengeleme, EQ, kompresyon, ses yüksekliği normalizasyonu ve temiz ses sonlandırma.',
          },
        },
      },
      {
        levelKey: 'intermediate',
        isPrimary: true,
        content: {
          en: {
            name: 'EQ & Dynamic Compression',
            levelLabel: 'Intermediate Level',
            detail: 'Frequency sculpting, tonal clarity, and controlled dynamics.',
          },
          tr: {
            name: 'EQ & Dinamik Kompresyon',
            levelLabel: 'Orta Seviye',
            detail: 'Frekans şekillendirme, tonal netlik ve dengeli dinamik aralık.',
          },
        },
      },
      {
        levelKey: 'intermediate',
        isPrimary: true,
        content: {
          en: {
            name: 'Vocal & Track Balancing',
            levelLabel: 'Intermediate Level',
            detail: 'Gain staging, stereo imaging, and cohesive mix placement.',
          },
          tr: {
            name: 'Vokal & Kanal Dengeleme',
            levelLabel: 'Orta Seviye',
            detail: 'Kazanç katlama (gain staging), stereo yerleşim ve uyumlu miks dengesi.',
          },
        },
      },
      {
        levelKey: 'intermediate',
        isPrimary: false,
        content: {
          en: {
            name: 'Loudness Normalization',
            levelLabel: 'Intermediate Level',
            detail: 'Target LUFS mastering and clean export prep for streaming & games.',
          },
          tr: {
            name: 'Ses Yüksekliği Normalizasyonu',
            levelLabel: 'Orta Seviye',
            detail: 'Yayın platformları ve oyunlar için hedef LUFS mastering ve temiz dışa aktarım.',
          },
        },
      },
    ],
  },
];
