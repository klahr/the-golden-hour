export interface Contact {
  id: string;
  name: string;
  emoji: string;
  photo?: string;
  relation: string;
}

export const contacts: Record<string, Contact> = {
  mamma: {
    id: 'mamma',
    name: 'Mamma',
    emoji: '\u2764\ufe0f',
    photo: '/photos/mamma.jpg',
    relation: 'Mamma',
  },
  vincent: {
    id: 'vincent',
    name: 'Vincent',
    emoji: '\ud83d\udc66',
    photo: '/photos/vincent.jpg',
    relation: 'Lillebror',
  },
  sara: {
    id: 'sara',
    name: 'Sara B.',
    emoji: '\ud83d\udc69',
    photo: '/photos/sara.jpg',
    relation: 'Basta kompis',
  },
  sjukhuset: {
    id: 'sjukhuset',
    name: 'Karolinska',
    emoji: '\ud83c\udfe5',
    relation: 'Sjukhus',
  },
  pappa: {
    id: 'pappa',
    name: 'Pappa',
    emoji: '\ud83d\udc68',
    photo: '/photos/pappa.jpg',
    relation: 'Pappa',
  },
  tilde: {
    id: 'tilde',
    name: 'Tilde',
    emoji: '\ud83d\udc95',
    photo: '/photos/tilde.jpg',
    relation: 'Kusin',
  },
  victor: {
    id: 'victor',
    name: 'Victor W',
    emoji: '\ud83d\ude0f',
    photo: '/photos/victor.jpg',
    relation: '',
  },
  felicia: {
    id: 'felicia',
    name: 'Felicia H',
    emoji: '\ud83d\udc69',
    photo: '/photos/felicia.jpg',
    relation: 'Klasskompis',
  },
  olivia: {
    id: 'olivia',
    name: 'Olivia',
    emoji: '\ud83c\udf38',
    photo: '/photos/olivia.jpg',
    relation: 'Skolkompis',
  },
  mormor: {
    id: 'mormor',
    name: 'Mormor',
    emoji: '\ud83d\udc75',
    photo: '/photos/mormor.jpg',
    relation: 'Mormor',
  },
  kasper: {
    id: 'kasper',
    name: 'Kasper',
    emoji: '\ud83e\udd13',
    photo: '/photos/kasper.jpg',
    relation: 'Klasskompis',
  },
  okand: {
    id: 'okand',
    name: 'Okant nummer',
    emoji: '\ud83d\udcf1',
    relation: '',
  },
};

export function getContact(id: string): Contact {
  return contacts[id] || { id, name: id, emoji: '\ud83d\udc64', relation: '' };
}
