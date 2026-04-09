export interface GalleryPhoto {
  id: string;
  description: string;
  timestamp: string;
  emoji: string;
}

// Since we can't ship actual images, we'll render emoji-based "polaroid" cards
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'photo-001',
    description: 'Erik pa sin 10-arsfest',
    timestamp: '2025-09-15',
    emoji: '\ud83c\udf82',
  },
  {
    id: 'photo-002',
    description: 'Erik och jag pa stranden i somras',
    timestamp: '2025-07-20',
    emoji: '\ud83c\udfd6\ufe0f',
  },
  {
    id: 'photo-003',
    description: 'Eriks teckning - "Jag och Fia"',
    timestamp: '2025-12-10',
    emoji: '\ud83c\udfa8',
  },
  {
    id: 'photo-004',
    description: 'Mamma, Erik och jag pa jul',
    timestamp: '2025-12-24',
    emoji: '\ud83c\udf84',
  },
  {
    id: 'photo-005',
    description: 'Erik pa sjukhuset - forsta dagen',
    timestamp: '2025-11-14',
    emoji: '\ud83c\udfe5',
  },
  {
    id: 'photo-006',
    description: 'Erik visar sina Lego-byggen',
    timestamp: '2025-10-03',
    emoji: '\ud83e\uddf1',
  },
  {
    id: 'photo-007',
    description: 'Solnedgang fran sjukhusfonster',
    timestamp: '2025-12-01',
    emoji: '\ud83c\udf05',
  },
  {
    id: 'photo-008',
    description: 'Minneslappar pa kylskapsdorr',
    timestamp: '2026-01-02',
    emoji: '\ud83d\udcdd',
  },
];
