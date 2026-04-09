export interface GalleryPhoto {
  id: string;
  description: string;
  timestamp: string;
  emoji: string;
  photo?: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'photo-001',
    description: 'Vincent pa sin 10-arsfest',
    timestamp: '2025-09-15',
    emoji: '\ud83c\udf82',
    photo: '/photos/vincent.jpg',
  },
  {
    id: 'photo-002',
    description: 'Vincent och jag pa stranden i somras',
    timestamp: '2025-07-20',
    emoji: '\ud83c\udfd6\ufe0f',
    photo: '/photos/beach.jpg',
  },
  {
    id: 'photo-003',
    description: 'Vincents teckning - "Jag och Fia"',
    timestamp: '2025-12-10',
    emoji: '\ud83c\udfa8',
  },
  {
    id: 'photo-004',
    description: 'Mamma, Vincent och jag pa jul',
    timestamp: '2025-12-24',
    emoji: '\ud83c\udf84',
  },
  {
    id: 'photo-005',
    description: 'Vincent visar sina Lego-byggen',
    timestamp: '2025-10-03',
    emoji: '\ud83e\uddf1',
    photo: '/photos/lego.jpg',
  },
  {
    id: 'photo-006',
    description: 'Solnedgang fran sjukhusfonster',
    timestamp: '2025-12-01',
    emoji: '\ud83c\udf05',
    photo: '/photos/sunset.jpg',
  },
  {
    id: 'photo-007',
    description: 'Jag och Sara',
    timestamp: '2025-11-20',
    emoji: '\ud83d\udc69',
    photo: '/photos/sara.jpg',
  },
  {
    id: 'photo-009',
    description: 'Festen hos Sara',
    timestamp: '2025-12-27',
    emoji: '\ud83c\udf89',
    photo: '/photos/party1.jpg',
  },
  {
    id: 'photo-010',
    description: 'Gruppbild fran festen',
    timestamp: '2025-12-27',
    emoji: '\ud83e\udd33',
    photo: '/photos/party2.jpg',
  },
  {
    id: 'photo-011',
    description: 'Dansgolvet',
    timestamp: '2025-12-27',
    emoji: '\ud83d\udd7a',
    photo: '/photos/party3.jpg',
  },
  {
    id: 'photo-008',
    description: 'Pappa',
    timestamp: '2025-08-14',
    emoji: '\ud83d\udc68',
    photo: '/photos/pappa.jpg',
  },
];
