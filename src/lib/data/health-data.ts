export interface HealthRecord {
  category: string;
  label: string;
  value: string;
  critical?: boolean;
}

export interface PatientInfo {
  name: string;
  age: number;
  bloodType: string;
  condition: string;
  hospital: string;
  ward: string;
  doctor: string;
}

export const patientInfo: PatientInfo = {
  name: 'Vincent Lindqvist',
  age: 10,
  bloodType: 'AB-',
  condition: 'Akut njursvikt - vantar pa transplantation',
  hospital: 'Karolinska Universitetssjukhuset',
  ward: 'Barnonkologen, avd. 34',
  doctor: 'Dr. Helena Forsberg',
};

export const healthRecords: HealthRecord[] = [
  { category: 'Blodtyp', label: 'Blodtyp', value: 'AB- (extremt sallsynt)', critical: true },
  { category: 'Donation', label: 'Donatormatchning', value: 'Bekraftad - enda matchning', critical: true },
  { category: 'Donation', label: 'Typ', value: 'Njurtransplantation' },
  { category: 'Donation', label: 'Status', value: 'BRADSANDE - vantar pa donator', critical: true },
  { category: 'Patient', label: 'Tillstand', value: 'Kritiskt - organen borjar svikta', critical: true },
  { category: 'Patient', label: 'Tid kvar', value: 'Uppskattad: <1 timme utan transplantation', critical: true },
  { category: 'Patient', label: 'GFR (njurfunktion)', value: '8 ml/min (normalt: >90)', critical: true },
  { category: 'Patient', label: 'Kalium', value: '6.8 mmol/L (farligt hogt)', critical: true },
  { category: 'Historia', label: 'Diagnosdatum', value: '2025-11-14' },
  { category: 'Historia', label: 'Dialys sedan', value: '2025-12-01' },
  { category: 'Kontakt', label: 'Koordinator', value: 'Maria Ekblom, 08-517 700 42' },
  { category: 'Notering', label: 'Anteckning', value: 'Enda kompatibla donatorn \u00e4r Fia Lindqvist, patientens \u00e4ldre syster. Ingen annan matchning funnen i Scandiatransplant.', critical: true },
];
