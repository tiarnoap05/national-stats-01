// Nusantara Data — the figures behind the site.
// Every number below is a published figure; the source and year travel with it
// and are shown on the page next to the number. Nothing here is invented.

export const META = {
  country: "Indonesia",
  updated: "27 November 2026",
  currency: "Indonesian rupiah (IDR)",
  capital: "Jakarta",
  landAreaKm2: 1892555,
  landAreaSource: "World Bank, World Development Indicators",
  provinces: 38,
  islandGroups: 7,
};

export const SOURCES = {
  bps: "Badan Pusat Statistik (BPS) — Statistics Indonesia",
  bpsHdi: "BPS, Human Development Index 2025 (release No. 104/11/Th. XXVIII, 5 Nov 2025)",
  bpsPop: "BPS population projection; Profil Kesehatan Indonesia 2025",
  dukcapil: "Directorate General of Civil Registration (Dukcapil), Ministry of Home Affairs",
  imf: "International Monetary Fund, World Economic Outlook",
  wb: "World Bank, World Development Indicators",
  bi: "Bank Indonesia",
  apjii: "Indonesian Internet Service Providers Association (APJII), 2024 survey",
  wikidata: "Wikidata provincial populations, 2024 (BPS figures)",
  geonames: "GeoNames city populations",
};

// Headline indicators shown on the Overview page.
export const HEADLINES = [
  { key: "population", label: "Population", value: "284.4M", sub: "2025 projection", source: SOURCES.bpsPop },
  { key: "gdp", label: "GDP (nominal)", value: "$1.45T", sub: "2025", source: SOURCES.imf },
  { key: "growth", label: "GDP growth", value: "5.11%", sub: "2025, real", source: SOURCES.bps },
  { key: "inflation", label: "Inflation (CPI)", value: "2.92%", sub: "2025 average", source: SOURCES.bps },
  { key: "unemployment", label: "Unemployment", value: "4.8%", sub: "2025", source: SOURCES.bps },
  { key: "poverty", label: "Poverty rate", value: "8.2%", sub: "2025", source: SOURCES.bps },
  { key: "hdi", label: "Human Development Index", value: "75.90", sub: "2025, scale 0–100", source: SOURCES.bpsHdi },
  { key: "life", label: "Life expectancy", value: "74.5 yrs", sub: "at birth, 2025", source: SOURCES.bpsHdi },
];

// Population, millions, 2021-2026. 2026 is an estimate.
export const POPULATION_SERIES = [
  { year: 2021, value: 274 },
  { year: 2022, value: 275 },
  { year: 2023, value: 277 },
  { year: 2024, value: 282 },
  { year: 2025, value: 284 },
  { year: 2026, value: 288 },
];

// Real GDP growth, % year on year (BPS).
export const GROWTH_SERIES = [
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Quarterly real GDP growth in 2025, % year on year (BPS).
export const GROWTH_QUARTERLY_2025 = [
  { label: "Q1 2025", value: 4.87 },
  { label: "Q2 2025", value: 5.12 },
  { label: "Q3 2025", value: 5.04 },
];

// Annual average CPI inflation, % (BPS).
export const INFLATION_SERIES = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];

// Unemployment rate, % of labour force (BPS / Indonesia Investments).
export const UNEMPLOYMENT_SERIES = [
  { year: 2021, value: 6.5 },
  { year: 2022, value: 5.9 },
  { year: 2023, value: 5.3 },
  { year: 2024, value: 4.9 },
  { year: 2025, value: 4.8 },
];

// Human Development Index, 0-100 (BPS).
export const HDI_SERIES = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.90 },
];

// Life expectancy at birth, years (BPS).
export const LIFE_SERIES = [
  { year: 2020, value: 73.37 },
  { year: 2021, value: 73.46 },
  { year: 2022, value: 73.70 },
  { year: 2023, value: 73.93 },
  { year: 2024, value: 74.15 },
  { year: 2025, value: 74.47 },
];

// Mean years of schooling, population 25+ (BPS).
export const SCHOOLING_SERIES = [
  { year: 2020, value: 8.48 },
  { year: 2021, value: 8.54 },
  { year: 2022, value: 8.69 },
  { year: 2023, value: 8.77 },
  { year: 2024, value: 8.85 },
  { year: 2025, value: 9.07 },
];

// Expected years of schooling, age 7 (BPS).
export const EXPECTED_SCHOOLING_SERIES = [
  { year: 2020, value: 12.98 },
  { year: 2021, value: 13.08 },
  { year: 2022, value: 13.10 },
  { year: 2023, value: 13.15 },
  { year: 2024, value: 13.21 },
  { year: 2025, value: 13.30 },
];

// Largest cities, 2024 (GeoNames).
export const CITIES = [
  { name: "Jakarta", province: "DKI Jakarta", population: 8540121 },
  { name: "Surabaya", province: "East Java", population: 3018022 },
  { name: "Bekasi", province: "West Java", population: 2648272 },
  { name: "Semarang", province: "Central Java", population: 1694740 },
];

// Provinces, 2024 population (Wikidata, BPS figures). Share is of the 2024
// national total and is computed in the page, not stored here.
export const PROVINCES = [
  { name: "West Java", code: "ID-JB", group: "Java", population: 50345200 },
  { name: "East Java", code: "ID-JI", group: "Java", population: 41814500 },
  { name: "Central Java", code: "ID-JT", group: "Java", population: 37892300 },
  { name: "North Sumatra", code: "ID-SU", group: "Sumatra", population: 15588500 },
  { name: "Banten", code: "ID-BT", group: "Java", population: 11834087 },
  { name: "Jakarta", code: "ID-JK", group: "Java", population: 11135191 },
  { name: "South Sulawesi", code: "ID-SN", group: "Sulawesi", population: 9463400 },
  { name: "Lampung", code: "ID-LA", group: "Sumatra", population: 9419600 },
  { name: "South Sumatra", code: "ID-SS", group: "Sumatra", population: 8837300 },
  { name: "Riau", code: "ID-RI", group: "Sumatra", population: 6728100 },
  { name: "West Sumatra", code: "ID-SB", group: "Sumatra", population: 5836200 },
  { name: "West Kalimantan", code: "ID-KB", group: "Kalimantan", population: 5695500 },
  { name: "East Nusa Tenggara", code: "ID-NT", group: "Nusa Tenggara", population: 5656000 },
  { name: "West Nusa Tenggara", code: "ID-NB", group: "Nusa Tenggara", population: 5646000 },
  { name: "Aceh", code: "ID-AC", group: "Sumatra", population: 5554800 },
  { name: "Papua", code: "ID-PA", group: "Papua", population: 4542600 },
  { name: "Bali", code: "ID-BA", group: "Nusa Tenggara", population: 4433300 },
  { name: "South Kalimantan", code: "ID-KS", group: "Kalimantan", population: 4273400 },
  { name: "East Kalimantan", code: "ID-KI", group: "Kalimantan", population: 4045900 },
  { name: "Yogyakarta", code: "ID-YO", group: "Java", population: 3759500 },
  { name: "Jambi", code: "ID-JA", group: "Sumatra", population: 3724300 },
  { name: "Central Sulawesi", code: "ID-ST", group: "Sulawesi", population: 3121800 },
  { name: "Central Kalimantan", code: "ID-KT", group: "Kalimantan", population: 2809700 },
  { name: "South Papua", code: "ID-PS", group: "Papua", population: 549651 },
];

// Island groups, mid-2025 population (BPS / Provinces of Indonesia).
export const ISLAND_GROUPS = [
  { name: "Java", population: 158079100 },
  { name: "Sumatra", population: 62259500 },
  { name: "Sulawesi", population: 21044800 },
  { name: "Kalimantan", population: 17951300 },
  { name: "Nusa Tenggara", population: 15935000 },
  { name: "Papua", population: 5824500 },
  { name: "Maluku", population: 3344200 },
];

export const EXTRA_FACTS = {
  medianAge: { value: "31 years", source: "World Bank / UN World Population Prospects" },
  density: { value: "149 people/km²", year: 2023, source: SOURCES.wb },
  youthUnemployment: { value: "13.0%", year: 2025, source: "ILOSTAT" },
  labourForce: { value: "68.0%", year: 2025, source: SOURCES.wb },
  govDebt: { value: "38.6% of GDP", year: 2025, source: SOURCES.imf },
  policyRate: { value: "5.75%", year: "Sep 2026", source: SOURCES.bi },
  gdpPpp: { value: "$5.05 trillion", year: 2025, source: SOURCES.imf },
  gdpPerCapita: { value: "$5,060", year: 2025, source: SOURCES.imf },
  gdpPerCapitaPpp: { value: "$17,660", year: 2025, source: SOURCES.imf },
  primaryEnrollment: { value: "97.89%", year: 2024, source: SOURCES.bps },
  universityEnrollment: { value: "44.9%", year: 2023, source: SOURCES.wb },
  internet: { value: "79.5%", year: 2024, source: SOURCES.apjii },
  illiteracy: { value: "3.7%", year: 2024, source: SOURCES.bps },
  hdiJakarta: { value: "84.15", year: 2024, source: SOURCES.bps },
  hdiHighlandPapua: { value: "54.91", year: 2024, source: SOURCES.bps },
  expenditure: { value: "Rp 12,802,000 / year", year: 2025, source: SOURCES.bpsHdi },
  registeredPopulation: { value: "290.1 million", year: "June 2026", source: SOURCES.dukcapil },
};
