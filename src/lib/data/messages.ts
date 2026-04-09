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

// Helper: hours and minutes to total minutes
function hm(hours: number, minutes: number = 0): number {
  return hours * 60 + minutes;
}

export const timelineEvents: TimelineEvent[] = [
  // ============================================================
  // History: Messages from before the phone was lost.
  // These give context — Fia's life, her relationships, her voice.
  // ============================================================

  // --- Sara conversation history ---
  {
    id: 'hist-sara-01',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'ska vi g\u00f6ra ngt ikv\u00e4ll?? \ud83c\udf55',
    isHistory: true,
  },
  {
    id: 'hist-sara-02',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'ja!! kom f\u00f6rbi typ 7?? jag fixar k\u00e4k \ud83d\ude0d',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-sara-03',
    offsetMinutes: -hm(48),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'hur m\u00e5r erik f\u00f6rresten?? \u2764\ufe0f',
    isHistory: true,
  },
  {
    id: 'hist-sara-04',
    offsetMinutes: -hm(48),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'det g\u00e5r ok tror jag. dom k\u00f6r massa tester. mamma \u00e4r d\u00e4r hela dagarna',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-sara-05',
    offsetMinutes: -hm(48),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'kr\u00e4m p\u00e5 er b\u00e5da \ud83e\udd7a finns h\u00e4r om du beh\u00f6ver prata',
    isHistory: true,
  },
  {
    id: 'hist-sara-06',
    offsetMinutes: -hm(24),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'vi ses p\u00e5 linas ikv\u00e4ll va?? \ud83c\udf7b',
    isHistory: true,
  },
  {
    id: 'hist-sara-07',
    offsetMinutes: -hm(24),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'absolut! beh\u00f6ver komma ut lite haha \ud83d\ude05',
    isOutgoing: true,
    isHistory: true,
  },

  // --- Mamma conversation history ---
  {
    id: 'hist-mamma-01',
    offsetMinutes: -hm(96),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Hur gick provet?? \ud83d\ude4f',
    isHistory: true,
  },
  {
    id: 'hist-mamma-02',
    offsetMinutes: -hm(96),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'bra tror jag!! f\u00e5r se n\u00e4r resultatet kommer \ud83e\udd1e',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-mamma-03',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Erik fick sin nya medicin idag. Han klagar p\u00e5 smaken men doktorn s\u00e4ger d g\u00e5r bra \ud83d\ude4f',
    isHistory: true,
  },
  {
    id: 'hist-mamma-04',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'stackars lansen \u2764\ufe0f s\u00e4g att jag \u00e4lskar honom. kommer f\u00f6rbi imorgon',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-mamma-05',
    offsetMinutes: -hm(48),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Kan du handla mj\u00f6lk p\u00e5 v\u00e4gen? Gl\u00f6m int havregryn ocks\u00e5',
    isHistory: true,
  },
  {
    id: 'hist-mamma-06',
    offsetMinutes: -hm(48),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'fixar! \ud83d\uded2',
    isOutgoing: true,
    isHistory: true,
  },

  // --- Erik conversation history ---
  {
    id: 'hist-erik-01',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'FIA!! kolla p\u00e5 min pokemon den e level 100!!! \ud83d\ude31\ud83d\ude31',
    isHistory: true,
  },
  {
    id: 'hist-erik-02',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'omg snygg!! \ud83d\udcaa vilken \u00e4r d??',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-erik-03',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'charizard s\u00e5klart!! \ud83d\udd25\ud83d\udd25 n\u00e4r kommer du s\u00e5 kan jag visa',
    isHistory: true,
  },
  {
    id: 'hist-erik-04',
    offsetMinutes: -hm(72),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'snart!! \u2764\ufe0f du f\u00e5r visa allt n\u00e4r jag kommer',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-erik-05',
    offsetMinutes: -hm(24),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'doktorn s\u00e4ger jag m\u00e5ste va kvar lite till \ud83d\ude14 men mamma k\u00f6pte glass s\u00e5 d e ok \ud83c\udf66',
    isHistory: true,
  },
  {
    id: 'hist-erik-06',
    offsetMinutes: -hm(24),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'du \u00e4r modigast i hela v\u00e4rlden vet du d va?? \u2764\ufe0f\u2764\ufe0f snart e du hemma',
    isOutgoing: true,
    isHistory: true,
  },

  // --- Pappa conversation history ---
  {
    id: 'hist-pappa-01',
    offsetMinutes: -hm(168),
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Hej \u00e4lskling. T\u00e4nker p\u00e5 er. Hur \u00e4r det med Erik?',
    isHistory: true,
  },
  {
    id: 'hist-pappa-02',
    offsetMinutes: -hm(168),
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'hej pappa. d \u00e4r ok. han \u00e4r tr\u00f6tt men glad n\u00e4r ngt roligt h\u00e4nder',
    isOutgoing: true,
    isHistory: true,
  },
  {
    id: 'hist-pappa-03',
    offsetMinutes: -hm(168),
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Bra. S\u00e4g till om ni beh\u00f6ver ngt. \u00c4lskar er b\u00e5da \u2764\ufe0f',
    isHistory: true,
  },

  // ============================================================
  // Phase 1: Everyday life / Curiosity (0-10h)
  // Mundane, warm messages. You're peeking into someone's life.
  // ============================================================
  {
    id: 'msg-001',
    offsetMinutes: 0,
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'hej?? vart tog du v\u00e4gen ig\u00e5r liksom vi v\u00e4nta p\u00e5 dig hela kv\u00e4llen \ud83d\ude29',
  },
  {
    id: 'msg-002',
    offsetMinutes: 8,
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Gumman gl\u00f6mde du nycklarna igen?? \ud83d\ude10 Ring n\u00e4r du ser detta',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'Gl\u00f6mde du nycklarna igen?? \ud83d\ude10',
  },
  {
    id: 'msg-003',
    offsetMinutes: 25,
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'FIA!! \ud83d\ude04 n\u00e4r kommer du o h\u00e4lsar p\u00e5?? d e tr\u00e5kigt h\u00e4r \ud83d\ude34',
  },
  {
    id: 'msg-004',
    offsetMinutes: hm(1),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'asså jag såg den d\u00e4r jackan du visa ig\u00e5r p\u00e5 hm \ud83d\ude0d den va nice',
  },
  {
    id: 'msg-005',
    offsetMinutes: hm(1, 30),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'kolla!! jag byggde ett rymdskepp av lego \ud83d\ude80\ud83d\ude80 det tog hela dagen haha',
  },
  {
    id: 'msg-006',
    offsetMinutes: hm(2),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'K\u00f6pte den d\u00e4r saften Erik gillar \ud83e\uddc3 Kommer du f\u00f6rbi ikv\u00e4ll?',
  },
  {
    id: 'msg-007',
    offsetMinutes: hm(2, 45),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'ska vi k\u00f6ra brunch p\u00e5 s\u00f6ndag btw?? \ud83e\udd50\u2615 samma st\u00e4lle som sist',
  },
  {
    id: 'msg-008',
    offsetMinutes: hm(3, 30),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'jag rita en teckning till dig \ud83c\udfa8\ud83c\udfa8 mamma s\u00e4ger att du kommer snart. \u00e4r d sant?? \ud83e\udd7a',
  },
  {
    id: 'msg-009',
    offsetMinutes: hm(4, 30),
    type: 'missed-call',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Missat samtal fr\u00e5n Mamma',
    isNotification: true,
    notificationTitle: 'Missat samtal',
    notificationBody: 'Mamma',
  },
  {
    id: 'msg-010',
    offsetMinutes: hm(5),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Svara p\u00e5 telefonen!! Erik fr\u00e5gar efter dig hela tiden \ud83d\ude1f',
  },
  {
    id: 'msg-011',
    offsetMinutes: hm(5, 30),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'allvarligt \u00e4r allt ok?? du brukar int va s\u00e5 tyst \ud83e\udd14',
  },
  {
    id: 'msg-012',
    offsetMinutes: hm(6, 30),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'doktorn va h\u00e4r igen \ud83d\ude14 han e sn\u00e4ll men jag gillar int n\u00e5larna. vill bara att du ska va h\u00e4r',
  },
  {
    id: 'msg-013',
    offsetMinutes: hm(7),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'din mamma ringde mig?? hon l\u00e4t stressad af. va h\u00e4nder? \ud83d\ude30',
  },
  {
    id: 'msg-014',
    offsetMinutes: hm(8),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Sjukhuset ringde. Dom beh\u00f6ver prata m dig om Eriks behandling. Ring dom \u260e\ufe0f',
  },
  {
    id: 'msg-015',
    offsetMinutes: hm(9),
    type: 'health-alert',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'P\u00e5minnelse: Blodprovsresultat tillg\u00e4ngliga. Patientjournal uppdaterad.',
    isNotification: true,
    notificationTitle: 'H\u00e4lsa',
    notificationBody: 'Blodprovsresultat tillg\u00e4ngliga',
  },
  {
    id: 'msg-016',
    offsetMinutes: hm(9, 30),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'jag \u00e4r tr\u00f6tt p\u00e5 sjukhuset \ud83d\ude34 n\u00e4r f\u00e5r jag \u00e5ka hem?? mamma s\u00e4ger snart men hon s\u00e4ger alltid d',
  },

  // ============================================================
  // Phase 2: The Stakes (10-14h)
  // Hospital messages arrive. The situation becomes clear.
  // ============================================================
  {
    id: 'msg-017',
    offsetMinutes: hm(10),
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska Universitetssjukhuset: Operationen f\u00f6r Er Lindqvist \u00e4r framflyttad. Donator beh\u00f6vs p\u00e5 plats inom 12 timmar. Kontakta oss OMEDELBART p\u00e5 08-517 700 00.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'BR\u00c5DSKANDE: Operationen framflyttad',
  },
  {
    id: 'msg-018',
    offsetMinutes: hm(10, 30),
    type: 'missed-call',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Missat samtal fr\u00e5n Karolinska (3 f\u00f6rs\u00f6k)',
    isNotification: true,
    notificationTitle: 'Missat samtal',
    notificationBody: 'Karolinska (3 f\u00f6rs\u00f6k)',
  },
  {
    id: 'msg-019',
    offsetMinutes: hm(11),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'SVARA!!!! Sjukhuset s\u00e4ger operationen M\u00c5STE ske idag. Du \u00e4r enda matchningen. F\u00f6rst\u00e5r du va d inneb\u00e4r?? \ud83d\ude31',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'SVARA!!!! Sjukhuset s\u00e4ger...',
  },
  {
    id: 'msg-020',
    offsetMinutes: hm(11, 30),
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Hej \u00e4lskling. Vet att vi int pratar s\u00e5 ofta men mamma ringde mig. Erik beh\u00f6ver dig nu. Sn\u00e4lla ring sjukhuset \u2764\ufe0f',
  },
  {
    id: 'msg-021',
    offsetMinutes: hm(12),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'wait VA?? h\u00f6r fr\u00e5n din mamma att erik beh\u00f6ver transplantation o att DU e enda som matchar?? herregud. VAR \u00c4R DU?! \ud83d\ude28',
  },
  {
    id: 'msg-022',
    offsetMinutes: hm(13),
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska: Patientens tillst\u00e5nd f\u00f6rs\u00e4mras. Transplantationen m\u00e5ste genomf\u00f6ras inom 8 timmar. Vi M\u00c5STE f\u00e5 kontakt med donator. Ring 08-517 700 00.',
  },
  {
    id: 'msg-023',
    offsetMinutes: hm(13, 30),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Erik gr\u00e5ter. Han fattar int varf\u00f6r du int kommer. Jag vet int va jag ska s\u00e4ga till honom \ud83d\ude2d',
  },

  // ============================================================
  // Phase 3: Desperation (14-21h)
  // Panic. Everyone is reaching out. The window is closing.
  // ============================================================
  {
    id: 'msg-024',
    offsetMinutes: hm(14),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'mamma s\u00e4ger att du kanske int kan komma \ud83d\ude22 varf\u00f6r?? \u00e4r du arg p\u00e5 mig?',
  },
  {
    id: 'msg-025',
    offsetMinutes: hm(14, 30),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'SVARA GUMMAN!! Din bror blir s\u00e4mre. Du \u00e4r den enda som kan r\u00e4dda honom. Varf\u00f6r g\u00f6r du s\u00e5h\u00e4r mot oss \ud83d\ude2d\ud83d\ude2d',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'SVARA GUMMAN!! Din bror blir s\u00e4mre...',
  },
  {
    id: 'msg-026',
    offsetMinutes: hm(15),
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska: KRITISKT. Patienten \u00e4r instabil. Utan transplantation inom 6 timmar \u00e4r prognosen mycket d\u00e5lig. Ring 08-517 700 00 OMEDELBART.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'KRITISKT: Patienten \u00e4r instabil',
  },
  {
    id: 'msg-027',
    offsetMinutes: hm(15, 30),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'jag \u00e5ker till sjukhuset nu. alla e d\u00e4r. alla utom du. vad h\u00e4nder med dig liksom \ud83d\ude1e',
  },
  {
    id: 'msg-028',
    offsetMinutes: hm(16),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Doktorerna s\u00e4ger hans kropp b\u00f6rjar svikta. Sn\u00e4lla gumman \ud83d\ude4f Jag ber dig.',
  },
  {
    id: 'msg-029',
    offsetMinutes: hm(17),
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Vet int vad som h\u00e4nder men om du l\u00e4ser detta \u2014 din bror d\u00f6r utan dig. S\u00e4ger d rakt ut. Han. D\u00f6r. Utan. Dig.',
  },
  {
    id: 'msg-030',
    offsetMinutes: hm(17, 30),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Har gr\u00e5tit tills jag int kan mer. N\u00e4r blev du s\u00e5h\u00e4r?? Erik \u00e4r TIO \u00c5R. Han \u00e4r din lillebror \ud83d\udc94',
  },
  {
    id: 'msg-031',
    offsetMinutes: hm(18),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'jag \u00e4r r\u00e4dd \ud83d\ude22 doktorn s\u00e4ger jag \u00e4r sjuk p\u00e5 riktigt. kommer du snart?? sn\u00e4lla \ud83e\udd7a\ud83e\udd7a',
    isNotification: true,
    notificationTitle: 'Erik \ud83d\udc66',
    notificationBody: 'jag \u00e4r r\u00e4dd \ud83d\ude22 kommer du snart??',
  },
  {
    id: 'msg-032',
    offsetMinutes: hm(19),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'sitter m din mamma. hon skakar. erik somna f\u00f6r en stund sen men l\u00e4karna ser oroliga ut. ring ngn av oss. vem som helst \ud83d\ude4f',
  },
  {
    id: 'msg-033',
    offsetMinutes: hm(19, 30),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Dom s\u00e4ger att f\u00f6nstret st\u00e4nger sig. Att hans kropp int orkar mkt l\u00e4ngre. Sitter h\u00e4r o h\u00e5ller hans hand o han viskar ditt namn \ud83d\udc94',
  },
  {
    id: 'msg-034',
    offsetMinutes: hm(20),
    type: 'missed-call',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Missat samtal fr\u00e5n Mamma (7 f\u00f6rs\u00f6k)',
    isNotification: true,
    notificationTitle: 'Missat samtal',
    notificationBody: 'Mamma (7 f\u00f6rs\u00f6k)',
  },
  {
    id: 'msg-035',
    offsetMinutes: hm(20, 30),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Om du \u00e4r d\u00e4r ute o l\u00e4ser detta\u2026 sn\u00e4lla. Jag tigger dig. Kom. D \u00e4r int f\u00f6r sent \u00e4n \ud83d\ude4f\ud83d\ude4f\ud83d\ude4f',
  },

  // ============================================================
  // Phase 4: The End (21-24h)
  // It's over. The aftermath.
  // ============================================================
  {
    id: 'msg-036',
    offsetMinutes: hm(21),
    type: 'sms',
    contactId: 'sjukhuset',
    conversationId: 'sjukhuset',
    content: 'Karolinska: Transplantationsf\u00f6nstret har st\u00e4ngts. Patienten \u00f6verf\u00f6rd till palliativ v\u00e5rd. Vi beklagar djupt.',
    isNotification: true,
    notificationTitle: 'Karolinska',
    notificationBody: 'Transplantationsf\u00f6nstret har st\u00e4ngts',
  },
  {
    id: 'msg-037',
    offsetMinutes: hm(21, 30),
    type: 'sms',
    contactId: 'erik',
    conversationId: 'erik',
    content: 'hoppas du int \u00e4r ledsen. jag \u00e4lskar dig \u00e4nd\u00e5 \u2764\ufe0f mamma s\u00e4ger du s\u00e4kert ville komma men int kunde',
  },
  {
    id: 'msg-038',
    offsetMinutes: hm(22),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'D \u00e4r f\u00f6r sent. Doktorerna s\u00e4ger dom gjort allt dom kan. Han ligger stilla nu. Han orkade int v\u00e4nta l\u00e4ngre.',
    isNotification: true,
    notificationTitle: 'Mamma',
    notificationBody: 'D \u00e4r f\u00f6r sent. Han orkade int...',
  },
  {
    id: 'msg-039',
    offsetMinutes: hm(22, 30),
    type: 'sms',
    contactId: 'sara',
    conversationId: 'sara',
    content: 'vet int va jag ska s\u00e4ga. erik \u00e4r borta. din mamma \u00e4r i chock. ring ngn. ring vem som helst. sn\u00e4lla \ud83d\udc94\ud83d\udc94',
  },
  {
    id: 'msg-040',
    offsetMinutes: hm(23),
    type: 'sms',
    contactId: 'pappa',
    conversationId: 'pappa',
    content: 'Erik gick bort kl 21:14. Vet int om du n\u00e5gonsin l\u00e4ser detta. Men han fr\u00e5gade efter dig in i det sista.',
  },
  {
    id: 'msg-041',
    offsetMinutes: hm(23, 20),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Sitter kvar i hans rum. Teckningen han gjort till dig ligger p\u00e5 bordet. En sol o tv\u00e5 figurer som h\u00e5ller h\u00e4nder. Han skrev "jag och Fia" under \ud83c\udfa8\u2764\ufe0f',
  },
  {
    id: 'msg-042',
    offsetMinutes: hm(23, 40),
    type: 'sms',
    contactId: 'mamma',
    conversationId: 'mamma',
    content: 'Jag f\u00f6rl\u00e5ter dig aldrig f\u00f6r detta.',
  },
  {
    id: 'msg-043',
    offsetMinutes: hm(23, 55),
    type: 'system',
    contactId: 'system',
    conversationId: 'system',
    content: 'Du beh\u00f6ll mobilen. Han f\u00f6rlorade livet.',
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
