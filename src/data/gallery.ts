import { Language } from './translations';

export interface GalleryItem {
  id: string;
  filename: string;
  src: string;
  dateLabel: string;
  content: Record<
    Language,
    {
      title: string;
      caption: string;
      tag: string;
    }
  >;
}

const GALLERY_IMAGE_FILENAMES = [
  'WhatsApp Image 2026-12-23 at 23.26.09.jpeg',
  'WhatsApp Image 2026-12-23 at 23.26.39.jpeg',
  'WhatsApp Image 2026-12-23 at 23.26.40.jpeg',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-01',
    filename: GALLERY_IMAGE_FILENAMES[0],
    src: `/gallery/${encodeURIComponent(GALLERY_IMAGE_FILENAMES[0])}`,
    dateLabel: 'Archive',
    content: {
      en: {
        title: 'Childhood Portrait',
        caption: 'An early childhood snapshot from the family archive.',
        tag: 'Memory',
      },
      tr: {
        title: 'Çocukluk Portresi',
        caption: 'Aile arşivinden erken çocukluk dönemine ait bir hatıra karesi.',
        tag: 'Anı',
      },
    },
  },
  {
    id: 'gallery-02',
    filename: GALLERY_IMAGE_FILENAMES[1],
    src: `/gallery/${encodeURIComponent(GALLERY_IMAGE_FILENAMES[1])}`,
    dateLabel: '2026',
    content: {
      en: {
        title: 'Casual Snapshot I',
        caption: 'Everyday moment between coding sessions and university life.',
        tag: 'Portrait',
      },
      tr: {
        title: 'Günlük Kare I',
        caption: 'Kodlama ve üniversite hayatı arasından doğal bir portre karesi.',
        tag: 'Portre',
      },
    },
  },
  {
    id: 'gallery-03',
    filename: GALLERY_IMAGE_FILENAMES[2],
    src: `/gallery/${encodeURIComponent(GALLERY_IMAGE_FILENAMES[2])}`,
    dateLabel: '2026',
    content: {
      en: {
        title: 'Casual Snapshot II',
        caption: 'Another quick portrait capture in dark monochrome style.',
        tag: 'Portrait',
      },
      tr: {
        title: 'Günlük Kare II',
        caption: 'Siyah ağırlıklı sade tarzda bir diğer portre karesi.',
        tag: 'Portre',
      },
    },
  },
];
