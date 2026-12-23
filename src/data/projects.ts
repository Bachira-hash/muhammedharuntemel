import { Language } from './translations';

export type ProjectCategoryKey = 'web' | 'python' | 'game' | 'tools';

export interface ProjectLocalizedText {
  title: string;
  tagline: string;
  description: string;
  categoryLabel: string;
  techStack: string[];
  metrics?: { label: string; value: string }[];
}

export interface Project {
  id: string;
  categoryKey: ProjectCategoryKey;
  featured: boolean;
  bentoSpan?: 'col-span-1' | 'col-span-2' | 'md:col-span-2' | 'lg:col-span-2';
  liveUrl?: string;
  githubUrl: string;
  stars?: number;
  gradient: string;
  accentColor: string;
  content: Record<Language, ProjectLocalizedText>;
}

export const PROJECTS: Project[] = [
  {
    id: 'indie-steam-game',
    categoryKey: 'game',
    featured: true,
    bentoSpan: 'lg:col-span-2',
    liveUrl: 'https://store.steampowered.com',
    githubUrl: 'https://github.com',
    stars: 85,
    gradient: 'from-purple-500/20 via-indigo-500/10 to-transparent',
    accentColor: '#A855F7',
    content: {
      en: {
        title: 'Indie Steam Game Project',
        tagline: 'Commercial-focused small-scale indie game in active planning & development for Steam',
        description:
          'A commercial indie game project engineered with careful attention to core mechanics, responsive player feedback, systems logic, and game feel. Targeting a digital release on the Steam platform with custom-designed visual assets and progression loops.',
        categoryLabel: 'Indie Game Dev',
        techStack: ['Game Design', 'Steam Platform', 'Python Tooling', 'GIMP', 'Systems Logic'],
        metrics: [
          { label: 'Target Platform', value: 'Steam' },
          { label: 'Production Phase', value: 'Active Development' },
        ],
      },
      tr: {
        title: 'Bağımsız Steam Oyun Projesi',
        tagline: 'Steam için planlama ve geliştirme aşamasında olan ticari odaklı küçük ölçekli bağımsız oyun',
        description:
          'Temel oyun mekanikleri, akıcı oyuncu geri bildirimi, sistem mantığı ve oyun hissine özen gösterilerek geliştirilen ticari odaklı bağımsız oyun projesi. Özel tasarlanmış görsel varlıklar ve ilerleme döngüleriyle Steam platformunda dijital yayınlanması hedeflenmektedir.',
        categoryLabel: 'Bağımsız Oyun',
        techStack: ['Oyun Tasarımı', 'Steam Platformu', 'Python Araçları', 'GIMP', 'Sistem Mantığı'],
        metrics: [
          { label: 'Hedef Platform', value: 'Steam' },
          { label: 'Üretim Aşaması', value: 'Aktif Geliştirme' },
        ],
      },
    },
  },
  {
    id: 'python-algorithmic-toolkit',
    categoryKey: 'python',
    featured: true,
    bentoSpan: 'col-span-1',
    liveUrl: '',
    githubUrl: 'https://github.com',
    stars: 42,
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    accentColor: '#06B6D4',
    content: {
      en: {
        title: 'Python Algorithmic & Number-System Toolkit',
        tagline: 'Logic-driven CLI tools for base conversions and algorithmic problem solving',
        description:
          'A precision Python computational utility featuring base-N numerical conversions (Binary, Octal, Decimal, Hexadecimal, and arbitrary bases), bitwise operators, and algorithmic problem-solving routines with interactive command-line interfaces.',
        categoryLabel: 'Python / Algorithms',
        techStack: ['Python', 'Algorithms', 'CLI', 'Number Systems', 'Data Structures'],
        metrics: [
          { label: 'Core Focus', value: 'Base Conversions & Logic' },
          { label: 'Execution', value: 'Python 3 Standard Library' },
        ],
      },
      tr: {
        title: 'Python Algoritma & Sayı Sistemleri Araç Seti',
        tagline: 'Sayı tabanı dönüşümleri ve algoritmik problem çözümü için mantık odaklı CLI araçları',
        description:
          'İkili (Binary), Sekizli (Octal), Onlu (Decimal), Onaltılı (Hexadecimal) ve keyfi tabanlar arasında hassas sayısal dönüşümler, bitsel işlemler ve etkileşimli komut satırı arayüzüne sahip algoritmik problem çözme modülleri sunan Python aracı.',
        categoryLabel: 'Python / Algoritmalar',
        techStack: ['Python', 'Algoritmalar', 'CLI', 'Sayı Sistemleri', 'Veri Yapıları'],
        metrics: [
          { label: 'Temel Odak', value: 'Taban Dönüşümleri & Mantık' },
          { label: 'Çalışma Ortamı', value: 'Python 3 Standart Kütüphane' },
        ],
      },
    },
  },
  {
    id: 'responsive-web-architecture',
    categoryKey: 'web',
    featured: true,
    bentoSpan: 'col-span-1',
    liveUrl: 'https://localhost:3000',
    githubUrl: 'https://github.com',
    stars: 56,
    gradient: 'from-indigo-500/20 via-purple-500/10 to-transparent',
    accentColor: '#6366F1',
    content: {
      en: {
        title: 'Responsive Web Architecture Showcase',
        tagline: 'Modern grid layouts, fluid typography, and responsive UI components',
        description:
          'A showcase of responsive front-end engineering using HTML5 semantic structure, modern CSS3 (Flexbox and Grid systems), and React with TypeScript. Emphasizes fluid layouts, mobile-first design, accessibility, and high visual contrast.',
        categoryLabel: 'Web Development',
        techStack: ['HTML5', 'CSS3', 'React', 'TypeScript', 'Tailwind CSS'],
        metrics: [
          { label: 'Layout Paradigm', value: 'Bento & CSS Grid' },
          { label: 'Breakpoints', value: '100% Mobile-first' },
        ],
      },
      tr: {
        title: 'Duyarlı Web Mimarisi Vitrini',
        tagline: 'Modern ızgara düzenleri, akışkan tipografi ve duyarlı arayüz bileşenleri',
        description:
          'Semantik HTML5 yapısı, modern CSS3 (Flexbox ve Grid sistemleri) ile React ve TypeScript kullanılarak geliştirilmiş ön yüz mühendisliği vitrini. Akışkan düzenler, mobil öncelikli tasarım, erişilebilirlik ve yüksek görsel kontrast üzerine kuruludur.',
        categoryLabel: 'Web Geliştirme',
        techStack: ['HTML5', 'CSS3', 'React', 'TypeScript', 'Tailwind CSS'],
        metrics: [
          { label: 'Yerleşim Yapısı', value: 'Bento & CSS Grid' },
          { label: 'Uyumluluk', value: '%100 Mobil Öncelikli' },
        ],
      },
    },
  },
  {
    id: 'digital-visuals-gimp-pipeline',
    categoryKey: 'tools',
    featured: false,
    bentoSpan: 'lg:col-span-2',
    liveUrl: '',
    githubUrl: 'https://github.com',
    stars: 38,
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    accentColor: '#10B981',
    content: {
      en: {
        title: 'Digital Visuals & Game Asset Pipeline',
        tagline: 'Custom digital collages, interface sprites, and promotional media assets',
        description:
          'A creative asset workflow utilizing GIMP and digital graphic techniques to design pixel-perfect 2D sprites, user interface elements, graphic collages, and promotional artwork for indie game and software distribution.',
        categoryLabel: 'Tools & Graphics',
        techStack: ['GIMP', 'UI Graphics', '2D Sprites', 'Visual Studio', 'Asset Pipeline'],
        metrics: [
          { label: 'Primary Tool', value: 'GIMP' },
          { label: 'Outputs', value: 'UI Sprites & Digital Collages' },
        ],
      },
      tr: {
        title: 'Dijital Görseller & Oyun Varlık Hattı',
        tagline: 'Özel dijital kolajlar, arayüz sprite’ları ve tanıtım medya varlıkları',
        description:
          'Bağımsız oyun ve yazılım dağıtımı için piksel hassasiyetinde 2D sprite’lar, kullanıcı arayüzü öğeleri, grafik kolajlar ve tanıtım görselleri üretmek amacıyla GIMP ve dijital grafik tekniklerini birleştiren yaratıcı varlık iş akışı.',
        categoryLabel: 'Araçlar & Tasarım',
        techStack: ['GIMP', 'Arayüz Grafikleri', '2D Sprite', 'Visual Studio', 'Varlık Hattı'],
        metrics: [
          { label: 'Ana Araç', value: 'GIMP' },
          { label: 'Çıktılar', value: 'Arayüz Sprite & Dijital Kolajlar' },
        ],
      },
    },
  },
];
