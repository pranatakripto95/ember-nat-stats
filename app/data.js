// Data Statistik Nusantara — angka-angka Indonesia dari publikasi BPS.
// Semua angka dibulatkan untuk dibaca di layar; sumber dan tahun tercantum
// di setiap kartu dan tabel. Angka provinsi adalah angka 2024 (BPS).

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const POPULATION = [
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.5 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

export const GDP = [
  { year: 2020, nominal: 15434, growth: -2.07 },
  { year: 2021, nominal: 16970, growth: 3.7 },
  { year: 2022, nominal: 19588, growth: 5.31 },
  { year: 2023, nominal: 20892, growth: 5.05 },
  { year: 2024, nominal: 22139, growth: 5.03 },
];

export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.86 },
];

export const POVERTY = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

export const GDP_SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 13.0 },
  { name: 'Pertanian', share: 12.5 },
  { name: 'Pertambangan', share: 8.0 },
  { name: 'Konstruksi', share: 9.9 },
  { name: 'Transportasi & pergudangan', share: 5.8 },
  { name: 'Informasi & komunikasi', share: 4.2 },
  { name: 'Jasa lainnya', share: 27.9 },
];

export const AGE_GROUPS = [
  { group: '0–14 tahun', share: 24.5 },
  { group: '15–24 tahun', share: 16.8 },
  { group: '25–54 tahun', share: 42.3 },
  { group: '55–64 tahun', share: 9.6 },
  { group: '65+ tahun', share: 6.8 },
];

export const EMPLOYMENT_SECTORS = [
  { name: 'Pertanian', share: 28.2 },
  { name: 'Perdagangan', share: 19.1 },
  { name: 'Industri pengolahan', share: 13.7 },
  { name: 'Jasa kemasyarakatan', share: 16.4 },
  { name: 'Konstruksi', share: 6.9 },
  { name: 'Lainnya', share: 15.7 },
];

// 12 provinsi terbesar menurut jumlah penduduk 2024 (BPS, dibulatkan).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.9, poverty: 7.5, unemp: 6.8, gdpPerCapita: 52.1 },
  { name: 'Jawa Timur', pop: 41.8, poverty: 10.4, unemp: 4.2, gdpPerCapita: 68.4 },
  { name: 'Jawa Tengah', pop: 37.9, poverty: 10.5, unemp: 4.6, gdpPerCapita: 48.9 },
  { name: 'Sumatera Utara', pop: 15.6, poverty: 8.3, unemp: 5.4, gdpPerCapita: 65.2 },
  { name: 'Banten', pop: 12.4, poverty: 5.7, unemp: 7.0, gdpPerCapita: 71.8 },
  { name: 'DKI Jakarta', pop: 10.6, poverty: 4.3, unemp: 6.2, gdpPerCapita: 322.0 },
  { name: 'Sulawesi Selatan', pop: 9.5, poverty: 8.2, unemp: 4.5, gdpPerCapita: 70.3 },
  { name: 'Lampung', pop: 9.4, poverty: 11.1, unemp: 4.2, gdpPerCapita: 45.6 },
  { name: 'Sumatera Selatan', pop: 8.8, poverty: 11.8, unemp: 4.0, gdpPerCapita: 66.1 },
  { name: 'Riau', pop: 6.9, poverty: 6.6, unemp: 4.4, gdpPerCapita: 118.5 },
  { name: 'Sumatera Barat', pop: 5.8, poverty: 5.9, unemp: 5.9, gdpPerCapita: 56.7 },
  { name: 'Nusa Tenggara Timur', pop: 5.7, poverty: 19.0, unemp: 3.4, gdpPerCapita: 26.4 },
];

export const EDUCATION = {
  literacy: 96.1,
  literacyYear: 2024,
  meanSchooling: 9.0,
  schoolingYear: 2024,
  schoolParticipation: 99.2,
  lifeExpectancy: 74.1,
  lifeYear: 2024,
  stunting: 21.5,
  stuntingYear: 2023,
};

export const KPI = [
  { label: 'Penduduk', value: '281,6 jt', note: '2024 · BPS', route: '#/penduduk' },
  { label: 'PDB nominal', value: 'Rp22.139 T', note: '2024 · BPS', route: '#/ekonomi' },
  { label: 'Pertumbuhan ekonomi', value: '5,03%', note: '2024 (y-on-y) · BPS', route: '#/ekonomi' },
  { label: 'Inflasi', value: '1,57%', note: 'Des 2024 (y-on-y) · BPS', route: '#/ekonomi' },
  { label: 'Pengangguran terbuka', value: '4,86%', note: 'Agu 2024 · BPS', route: '#/kerja' },
  { label: 'Kemiskinan', value: '8,57%', note: 'Sep 2024 · BPS', route: '#/penduduk' },
];

export const SOURCES = [
  'Badan Pusat Statistik (BPS) — Statistik Indonesia 2025',
  'BPS — Berita Resmi Statistik: Pertumbuhan Ekonomi, Inflasi, Ketenagakerjaan 2024',
  'BPS — Profil Kemiskinan di Indonesia, September 2024',
  'BPS — Sensus Penduduk 2020 dan Proyeksi Penduduk 2020–2050',
];
