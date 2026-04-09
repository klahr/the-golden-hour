export interface TimelineEvent {
  id: string;
  offsetMinutes: number;
  type: 'sms' | 'missed-call' | 'health-alert' | 'system';
  contactId: string;
  conversationId: string;
  content: string;
  isOutgoing?: boolean;
  isHistory?: boolean;
  isNotification?: boolean;
  notificationTitle?: string;
  notificationBody?: string;
}

export const timelineEvents: TimelineEvent[] = [
  // ============================================================
  // History: Messages from before the phone was lost.
  // These give context — Fia's life, her relationships, the plan.
  // ============================================================

  // --- Sara conversation history ---
  {
    id: 'hist-sara-01',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'ska vi göra ngt ikväll?? 🍕',
    isHistory: true,
  },
  {
    id: 'hist-sara-02',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'ja!! kom förbi typ 7?? jag fixar käk 😍',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-sara-03',
    offsetMinutes: -2880,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'hur mår erik förresten?? ❤️',
    isHistory: true,
  },
  {
    id: 'hist-sara-04',
    offsetMinutes: -2880,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'det går ok tror jag. dom kör massa tester. mamma är där hela dagarna',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-sara-05',
    offsetMinutes: -2880,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'kräm på er båda 🥺 finns här om du behöver prata',
    isHistory: true,
  },
  {
    id: 'hist-sara-06',
    offsetMinutes: -1440,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'imorgon då va?? operationen? 😰 hur mår du?',
    isHistory: true,
  },
  {
    id: 'hist-sara-07',
    offsetMinutes: -1440,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'nervös men d går bra. erik behöver mig. d e allt som räknas ❤️',
    isOutgoing: true,
    isHistory: true,
  },

  // --- Mamma conversation history ---
  {
    id: 'hist-mamma-01',
    offsetMinutes: -5760,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Hur gick provet?? 🙏',
    isHistory: true,
  },
  {
    id: 'hist-mamma-02',
    offsetMinutes: -5760,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'bra tror jag!! får se när resultatet kommer 🤞',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-mamma-03',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Erik fick sin nya medicin idag. Han klagar på smaken men doktorn säger d går bra 🙏',
    isHistory: true,
  },
  {
    id: 'hist-mamma-04',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'stackars lansen ❤️ säg att jag älskar honom. kommer förbi imorgon',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-mamma-05',
    offsetMinutes: -2880,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Kan du handla mjölk på vägen? Glöm int havregryn också',
    isHistory: true,
  },
  {
    id: 'hist-mamma-06',
    offsetMinutes: -2880,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'fixar! 🛒',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-mamma-07',
    offsetMinutes: -720,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Operationen är imorgon gumman. Du måste vara på Karolinska senast kl 10. Skriv ner vägen ifall du glömmer ❤️',
    isHistory: true,
  },
  {
    id: 'hist-mamma-08',
    offsetMinutes: -720,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'jag vet mamma!! har skrivit allt i anteckningar. jag kommer, oroa dig int 🤞',
    isOutgoing: true,
    isHistory: true,
  },

  // --- Erik conversation history ---
  {
    id: 'hist-erik-01',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'FIA!! kolla på min pokemon den e level 100!!! 😱😱',
    isHistory: true,
  },
  {
    id: 'hist-erik-02',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'omg snygg!! 💪 vilken är d??',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-erik-03',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'charizard såklart!! 🔥🔥 när kommer du så kan jag visa',
    isHistory: true,
  },
  {
    id: 'hist-erik-04',
    offsetMinutes: -4320,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'snart!! ❤️ du får visa allt när jag kommer',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-erik-05',
    offsetMinutes: -1440,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'doktorn säger att jag får en ny njure imorgon!!! 🎉 o att DU ger den till mig!! du e bäst i hela världen ❤️❤️',
    isHistory: true,
  },
  {
    id: 'hist-erik-06',
    offsetMinutes: -1440,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'du är modigast i hela världen vet du d va?? ❤️❤️ imorgon fixar vi detta ihop',
    isOutgoing: true,
    isHistory: true,
  },

  // --- Pappa conversation history ---
  {
    id: 'hist-pappa-01',
    offsetMinutes: -10080,
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Hej älskling. Tänker på er. Hur är det med Erik?',
    isHistory: true,
  },
  {
    id: 'hist-pappa-02',
    offsetMinutes: -10080,
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'hej pappa. d är ok. han är trött men glad när ngt roligt händer',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-pappa-03',
    offsetMinutes: -10080,
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Bra. Säg till om ni behöver ngt. Älskar er båda ❤️',
    isHistory: true,
  },

  // ============================================================
  // Phase 1: She should be here by now (0-15 min)
  // Fia was on her way but dropped her phone. Family starts wondering.
  // ============================================================
  {
    id: 'msg-001',
    offsetMinutes: 0,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Gumman är du på väg nu?? Operationen börjar om 2 timmar 🙏',
  },
  {
    id: 'msg-002',
    offsetMinutes: 3,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'FIA!! 😄 du kommer idag va?? mamma sa d!! jag har ritat en teckning till dig 🎨',
  },
  {
    id: 'msg-003',
    offsetMinutes: 5,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'lycka till idag ❤️ tänker på er allihopa. du e modig as',
  },
  {
    id: 'msg-004',
    offsetMinutes: 8,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Borde du int vara här snart nu?? Du sa du gick för 20 min sen 😟',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'Borde du int vara här snart nu??',
  },
  {
    id: 'msg-005',
    offsetMinutes: 10,
    type: 'missed-call',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Missat samtal från Mamma',
    isNotification: true,
    notificationTitle: 'Missat samtal',
    notificationBody: 'Mamma',
  },
  {
    id: 'msg-006',
    offsetMinutes: 12,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Svara på telefonen!! Sjukhuset frågar var du är. Dom behöver förbereda dig innan operationen 😰',
  },
  {
    id: 'msg-007',
    offsetMinutes: 14,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'mamma ser orolig ut 😟 hon ringer dig hela tiden. var är du??',
  },

  // ============================================================
  // Phase 2: The Stakes (15-30 min)
  // Hospital gets involved. Everyone realizes something is wrong.
  // ============================================================
  {
    id: 'msg-008',
    offsetMinutes: 15,
    type: 'health-alert',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska Universitetssjukhuset: Påminnelse - Donator förväntas på plats senast kl 10:00. Barnonkologen avd 34. Kontakta oss på 08-517 700 00.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'Donator förväntas på plats senast kl 10:00',
  },
  {
    id: 'msg-009',
    offsetMinutes: 17,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'allvarligt är allt ok?? din mamma ringde mig o lät stressad. sa att du int dykt upp?? 😰',
  },
  {
    id: 'msg-010',
    offsetMinutes: 20,
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska: Donator har INTE ankommit. Operationen kan inte påbörjas utan donator på plats. Ring 08-517 700 00 OMEDELBART.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'BRÅDSKANDE: Donator har inte ankommit',
  },
  {
    id: 'msg-011',
    offsetMinutes: 22,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'VAR ÄR DU?! Sjukhuset säger dom kan int vänta mkt längre!! Du SA att du var på väg 😭',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'VAR ÄR DU?! Sjukhuset säger...',
  },
  {
    id: 'msg-012',
    offsetMinutes: 25,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'mamma gråter 😢 hon säger du kanske int hittar hit?? jag sa att du ALLTID hittar. du kommer va?? 🥺',
  },
  {
    id: 'msg-013',
    offsetMinutes: 27,
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Fia, mamma ringde mig. Var är du nånstans? Erik väntar på dig. Snälla ring sjukhuset om du ser detta ❤️',
  },
  {
    id: 'msg-014',
    offsetMinutes: 28,
    type: 'missed-call',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Missat samtal från Karolinska (3 försök)',
    isNotification: true,
    notificationTitle: 'Missat samtal',
    notificationBody: 'Karolinska (3 försök)',
  },

  // ============================================================
  // Phase 3: Desperation (30-50 min)
  // Panic. Time is running out. Erik is getting worse.
  // ============================================================
  {
    id: 'msg-015',
    offsetMinutes: 30,
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska: KRITISKT. Patientens tillstånd försämras. Transplantationen måste genomföras inom 30 minuter. Donator saknas fortfarande. Ring 08-517 700 00.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'KRITISKT: Patientens tillstånd försämras',
  },
  {
    id: 'msg-016',
    offsetMinutes: 32,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'jag åker till sjukhuset nu. din mamma är hysterisk. ingen fattar va som hänt med dig 😨',
  },
  {
    id: 'msg-017',
    offsetMinutes: 35,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Doktorerna säger att dom int kan vänta längre. Vart tog du vägen?? Du LOVADE att du skulle komma 😭😭',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'Doktorerna säger att dom int kan vänta...',
  },
  {
    id: 'msg-018',
    offsetMinutes: 37,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'jag är rädd 😢 doktorn säger att operationen kanske int blir av. men du kommer va?? snälla 🥺🥺',
    isNotification: true,
    notificationTitle: 'Erik 👦',
    notificationBody: 'jag är rädd 😢 kommer du snart??',
  },
  {
    id: 'msg-019',
    offsetMinutes: 39,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Har du gått vilse?? Svarar du int för att du int hittar?? RING NÅN! Fråga nån på gatan!! 🙏🙏',
  },
  {
    id: 'msg-020',
    offsetMinutes: 40,
    type: 'missed-call',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Missat samtal från Mamma (5 försök)',
    isNotification: true,
    notificationTitle: 'Missat samtal',
    notificationBody: 'Mamma (5 försök)',
  },
  {
    id: 'msg-021',
    offsetMinutes: 42,
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Vet int vad som hänt men din bror dör utan dig. Säger d rakt ut. Sjukhuset kan int hålla operationssalen öppen längre.',
  },
  {
    id: 'msg-022',
    offsetMinutes: 44,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'sitter m din mamma nu. hon skakar. erik frågar hela tiden var du är. ingen fattar va som hänt med dig 😢',
  },
  {
    id: 'msg-023',
    offsetMinutes: 46,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Dom stänger operationssalen. Dom sa att tiden är ute. Jag håller Eriks hand o han viskar ditt namn 💔',
  },
  {
    id: 'msg-024',
    offsetMinutes: 48,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'mamma säger att du kanske tappat telefonen 😢 att du kanske int hittar hit utan den. jag önskar jag kunde hjälpa dig hitta vägen',
  },

  // ============================================================
  // Phase 4: The End (50-60 min)
  // It's over. The aftermath.
  // ============================================================
  {
    id: 'msg-025',
    offsetMinutes: 50,
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska: Transplantationsfönstret har stängts. Patienten överförd till palliativ vård. Vi beklagar djupt.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'Transplantationsfönstret har stängts',
  },
  {
    id: 'msg-026',
    offsetMinutes: 52,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'hoppas du int är ledsen. jag älskar dig ändå ❤️ mamma säger du säkert ville komma men int kunde',
  },
  {
    id: 'msg-027',
    offsetMinutes: 54,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'D är för sent. Doktorerna sa dom gjort allt dom kan. Han ligger stilla nu. Han orkade int vänta längre.',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'D är för sent. Han orkade int...',
  },
  {
    id: 'msg-028',
    offsetMinutes: 55,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'vet int va jag ska säga. erik är borta. din mamma är i chock. om du hittar telefonen nånstans... ring ngn. snälla 💔💔',
  },
  {
    id: 'msg-029',
    offsetMinutes: 56,
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Erik gick bort. Han frågade efter dig in i det sista. Mamma sa att du tappade telefonen på vägen. Att vägen till sjukhuset låg i den.',
  },
  {
    id: 'msg-030',
    offsetMinutes: 57,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Sitter kvar i hans rum. Teckningen han gjort till dig ligger på bordet. En sol o två figurer som håller händer. Han skrev "jag och Fia" under 🎨❤️',
  },
  {
    id: 'msg-031',
    offsetMinutes: 58,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Du hittade aldrig hit.',
  },
  {
    id: 'msg-032',
    offsetMinutes: 59,
    type: 'system',
    contactId: 'system',
    conversationId: 'system',
    content: 'Vägbeskrivningen låg i telefonen. Hon hittade aldrig fram.',
  },
];

// Get IDs of all history messages (should be unlocked on game start)
export function getHistoryMessageIds(): string[] {
  return timelineEvents.filter(e => e.isHistory).map(e => e.id);
}

// Get all unique conversation IDs
export function getConversationIds(): string[] {
  const ids = new Set(timelineEvents.map(e => e.conversationId));
  ids.delete('system');
  return Array.from(ids);
}

// Get messages for a specific conversation
export function getConversationMessages(conversationId: string, unlockedIds: string[]): TimelineEvent[] {
  return timelineEvents.filter(
    e => e.conversationId === conversationId && unlockedIds.includes(e.id)
  );
}

// Get the latest message per conversation for the list view
export function getConversationPreviews(unlockedIds: string[]): { conversationId: string; lastMessage: TimelineEvent; unreadCount: number }[] {
  const convos = new Map<string, TimelineEvent[]>();

  for (const event of timelineEvents) {
    if (event.conversationId === 'system') continue;
    if (!unlockedIds.includes(event.id)) continue;
    if (!convos.has(event.conversationId)) {
      convos.set(event.conversationId, []);
    }
    convos.get(event.conversationId)!.push(event);
  }

  return Array.from(convos.entries())
    .map(([conversationId, messages]) => ({
      conversationId,
      lastMessage: messages[messages.length - 1],
      unreadCount: messages.length,
    }))
    .sort((a, b) => b.lastMessage.offsetMinutes - a.lastMessage.offsetMinutes);
}
