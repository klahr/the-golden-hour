export interface Contact {
  id: string;
  name: string;
  emoji: string;
  relation: string;
}

export const contacts: Record<string, Contact> = {
  mamma: {
    id: 'mamma',
    name: 'Mamma',
    emoji: '\u2764\ufe0f',
    relation: 'Mamma',
  },
  erik: {
    id: 'erik',
    name: 'Erik',
    emoji: '\ud83d\udc66',
    relation: 'Lillebror',
  },
  sara: {
    id: 'sara',
    name: 'Sara B.',
    emoji: '\ud83d\udc69',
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
    relation: 'Pappa',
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
