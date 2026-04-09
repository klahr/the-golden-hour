export interface Note {
  id: string;
  title: string;
  content: string;
  timestamp: string;
  pinned?: boolean;
}

export const notes: Note[] = [
  {
    id: 'note-001',
    title: 'Väg till sjukhuset!!!',
    content: `KAROLINSKA UNIVERSITETSSJUKHUSET
Solna

Från lägenheten (Fridhemsplan):

1. Gå till Fridhemsplan tunnelbana
2. Ta GRÖNA LINJEN mot Hagsätra/Skarpnäck
3. Byt vid Odenplan till PENDELTÅG mot Märsta
4. Gå av vid SOLNA STATION
5. Gå ut höger ur stationen
6. Följ Solnavägen rakt fram (~10 min)
7. Sväng VÄNSTER vid rondellen mot sjukhuset

ELLER ta buss 507 från Odenplan direkt dit!!

Vid sjukhuset:
- Gå in via HUVUDENTRÉN
- Ta hiss till VÅNING 4
- Avd: Barnonkologen avd 34
- Längst bort i korridoren till VÄNSTER
- Fråga efter Dr. Helena Forsberg

VINCENTS RUM: 4127

Jag MÅSTE vara där senast kl {arrivalTime}!! 🏥`,
    timestamp: 'Igår kl 22:14',
    pinned: true,
  },
  {
    id: 'note-002',
    title: 'Saker att ta med',
    content: `- Legitimation (VIKTIG!!)
- Ombyten (dom sa 2 dagar)
- Laddare
- Vincents nya pokemon-kort (överraskning 🎁)
- Boken mamma ville ha tillbaka
- Hörlurar
- Tuggummi mot nerverna lol`,
    timestamp: 'Igår kl 22:30',
  },
  {
    id: 'note-003',
    title: 'Vad doktorn sa om operationen',
    content: `Telefonsamtal med transplantationskoordinator (Maria Ekblom) 2026-01-08:

- Vincent behöver ny njure, hans fungerar inte längre
- Jag är enda matchningen (AB- blodtyp, bara 1% har den)
- Operationen tar ca 4-5 timmar
- Jag kommer sova hela tiden, vaknar sen
- Återhämtning 4-6 veckor
- Risk finns men väldigt liten sa hon
- Vincent kan leva ett normalt liv efteråt ❤️

Uppdatering igår: De flyttar Vincent till Karolinska i Solna,
operation imorgon. Jag träffar Dr. Forsberg på plats.

JAG GÖR DET. Självklart gör jag det.
Han är min lillebror.`,
    timestamp: 'Igår kl 21:45',
  },
];
