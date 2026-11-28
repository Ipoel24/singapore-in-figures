// Singapore in Figures — every figure below was checked against the official
// release named beside it on 28 Nov 2026. Figures are shown with their source
// and vintage on the pages that use them; nothing here is estimated by us.

export const META = {
  country: "Singapore",
  updated: "28 Nov 2026",
  currency: "S$",
};

// --- Home strip: the four main figures (ONS pattern) ---
export const KEY_FIGURES = [
  { label: "Population", value: "6.04m", delta: "+2.0% on June 2023", note: "Total, June 2024", source: "National Population and Talent Division, Population in Brief 2024" },
  { label: "Nominal GDP", value: "S$731.4bn", delta: "+4.4% real growth", note: "2024, at current market prices", source: "Ministry of Trade and Industry, Economic Survey of Singapore 2024" },
  { label: "Inflation (CPI)", value: "+2.4%", delta: "from +4.8% in 2023", note: "CPI all items, 2024 average", source: "Department of Statistics, CPI December 2024" },
  { label: "Unemployment", value: "2.0%", delta: "from 1.9% in 2023", note: "Overall, 2024 annual average", source: "Ministry of Manpower, Labour Force Survey" },
];

// --- Latest official releases ---
export const RELEASES = [
  { title: "Population in Brief 2024", publisher: "National Population and Talent Division", date: "Sep 2024", what: "Total population 6.04 million in June 2024, first time above six million." },
  { title: "Economic Survey of Singapore 2024", publisher: "Ministry of Trade and Industry", date: "Feb 2025", what: "Real GDP grew 4.4% in 2024; nominal GDP S$731.4 billion." },
  { title: "Consumer Price Index, December 2024", publisher: "Department of Statistics", date: "Jan 2025", what: "CPI rose 2.4% in 2024; 1.6% year on year in December 2024." },
  { title: "Review of 2024 Trade Performance", publisher: "Enterprise Singapore", date: "Feb 2025", what: "Total merchandise trade S$1.3 trillion, up 6.6%; services trade S$998 billion." },
  { title: "Labour Market 2024", publisher: "Ministry of Manpower", date: "Mar 2025", what: "Overall unemployment 2.0%; employment 4,047,200 at end-2024." },
  { title: "HDB Resale Price Index, 4Q 2024", publisher: "Housing and Development Board", date: "Jan 2025", what: "Resale prices rose 9.7% in 2024; the index reached 197.9 in 4Q 2024." },
  { title: "Education and Literacy, latest data", publisher: "Department of Statistics", date: "2025", what: "64.4% of residents aged 25 and over held post-secondary qualifications in 2024." },
];

// --- Population: total, end-June counts, Department of Statistics ---
export const POPULATION_SERIES = [
  { year: 2014, total: 5469724, residents: 3870739, nonres: 1598985 },
  { year: 2015, total: 5535002, residents: 3902690, nonres: 1632312 },
  { year: 2016, total: 5607283, residents: 3933559, nonres: 1673724 },
  { year: 2017, total: 5612253, residents: 3965796, nonres: 1646457 },
  { year: 2018, total: 5638676, residents: 3994283, nonres: 1644393 },
  { year: 2019, total: 5703569, residents: 4026209, nonres: 1677360 },
  { year: 2020, total: 5685807, residents: 4044210, nonres: 1641597 },
  { year: 2021, total: 5453566, residents: 3986842, nonres: 1466724 },
  { year: 2022, total: 5637022, residents: 4073239, nonres: 1563783 },
  { year: 2023, total: 5917648, residents: 4149253, nonres: 1768395 },
  { year: 2024, total: 6036860, residents: 4180868, nonres: 1855992 },
  { year: 2025, total: 6111175, residents: 4204515, nonres: 1906660 },
];

// --- Population composition, June 2024 (NPTD / DOS) ---
export const COMPOSITION_2024 = [
  { group: "Citizens", count: 3635900, change: "+0.7%" },
  { group: "Permanent residents", count: 544900, change: "+1.2%" },
  { group: "Non-residents", count: 1855992, change: "+5.0%" },
];

// --- Resident age structure, 2024 (DOS, via Ministry of Health Population Profile) ---
export const AGE_BANDS_2024 = [
  { band: "Under 15", share: 14.0 },
  { band: "15 to 64", share: 68.0 },
  { band: "65 and over", share: 18.0 },
];
export const AGEING_2024 = {
  residents65plus: 753900,
  medianAgeCitizens: 42.8,
  tfrResident: 0.97,
};

// --- Resident ethnic shares, 2024 (DOS) ---
export const ETHNIC_2024 = [
  { group: "Chinese", share: 74.0 },
  { group: "Malay", share: 13.5 },
  { group: "Indian", share: 9.0 },
  { group: "Others", share: 3.5 },
];

// --- Population pyramid, 2024, thousands (UN World Population Prospects 2024).
// The UN mid-year estimate (5.83m) counts differently from the DOS register
// count (6.04m); the page says so next to the chart. ---
export const PYRAMID_2024 = {
  total: 5832387,
  source: "United Nations, World Population Prospects 2024",
  bands: [
    { band: "0–4", male: 118.7, female: 113.8 },
    { band: "5–9", male: 115.6, female: 111.1 },
    { band: "10–14", male: 114.5, female: 107.9 },
    { band: "15–19", male: 180.3, female: 158.6 },
    { band: "20–24", male: 295.0, female: 241.4 },
    { band: "25–29", male: 332.1, female: 270.2 },
    { band: "30–34", male: 312.4, female: 267.5 },
    { band: "35–39", male: 257.7, female: 232.9 },
    { band: "40–44", male: 220.1, female: 208.1 },
    { band: "45–49", male: 193.0, female: 185.6 },
    { band: "50–54", male: 180.7, female: 175.5 },
    { band: "55–59", male: 165.9, female: 161.0 },
    { band: "60–64", male: 160.4, female: 155.9 },
    { band: "65–69", male: 137.2, female: 141.6 },
    { band: "70–74", male: 102.9, female: 113.1 },
    { band: "75–79", male: 65.0, female: 77.6 },
    { band: "80–84", male: 34.4, female: 47.5 },
    { band: "85+", male: 27.6, female: 49.8 },
  ],
};

// --- Economy: real GDP growth, % (MTI) ---
export const GDP_GROWTH = [
  { year: 2020, growth: -3.9 },
  { year: 2021, growth: 9.7 },
  { year: 2022, growth: 3.8 },
  { year: 2023, growth: 1.8 },
  { year: 2024, growth: 4.4 },
];
export const GDP_LEVELS_2024 = [
  { label: "Nominal GDP", value: "S$731.4bn", source: "MTI, Economic Survey 2024" },
  { label: "GDP per capita", value: "US$90,674", source: "World Bank, World Development Indicators 2024" },
  { label: "GNI", value: "S$613bn", source: "MTI, Economic Survey 2024" },
  { label: "GNI per capita", value: "S$101,464", source: "MTI, Economic Survey 2024" },
];

// --- Trade, 2024, S$ million (EnterpriseSG / MTI) ---
export const TRADE_2024 = [
  { item: "Total merchandise trade", value: 1285864, change: "+6.6%" },
  { item: "Merchandise exports", value: 674505, change: "+5.7%" },
  { item: "Merchandise imports", value: 611359, change: "+7.8%" },
  { item: "Total services trade", value: 997750, change: "+8.6%" },
  { item: "Services exports", value: 528568, change: "+9.9%" },
  { item: "Services imports", value: 469182, change: "+7.1%" },
];

// --- Prices: CPI all items, annual % change (DOS) ---
export const CPI_ANNUAL = [
  { year: 2020, change: -0.2 },
  { year: 2021, change: 2.3 },
  { year: 2022, change: 6.1 },
  { year: 2023, change: 4.8 },
  { year: 2024, change: 2.4 },
];
// CPI index, 2019 = 100, built from the annual changes above.
export const CPI_INDEX = { 2019: 100.0, 2020: 99.8, 2021: 102.1, 2022: 108.3, 2023: 113.5, 2024: 116.2 };
export const CORE_CPI_2024 = { average: 2.7, decemberYoY: 1.8, source: "Monetary Authority of Singapore" };

// --- Labour: unemployment, annual averages % (MOM, Labour Force Survey) ---
export const UNEMPLOYMENT = {
  overall: [
    { year: 2020, rate: 3.0 }, { year: 2021, rate: 2.8 }, { year: 2022, rate: 2.1 },
    { year: 2023, rate: 1.9 }, { year: 2024, rate: 2.0 },
  ],
  resident: [
    { year: 2020, rate: 4.1 }, { year: 2021, rate: 3.6 }, { year: 2022, rate: 2.9 },
    { year: 2023, rate: 2.7 }, { year: 2024, rate: 2.7 },
  ],
  citizen: [
    { year: 2020, rate: 4.2 }, { year: 2021, rate: 3.9 }, { year: 2022, rate: 3.1 },
    { year: 2023, rate: 2.9 }, { year: 2024, rate: 2.9 },
  ],
};
export const LABOUR_LEVELS = [
  { label: "Employment", value: "4,047,200", note: "Persons employed, end-2024 (end-2023: 3,986,400)", source: "MTI, Economic Survey 2024" },
  { label: "Unemployed residents", value: "67,000", note: "Annual average, 2024 (2023: 65,600)", source: "MOM, Labour Force Survey" },
  { label: "Median gross monthly income", value: "S$5,500", note: "Full-time employed residents, incl. employer CPF; +5.8% nominal, +3.4% real in 2024", source: "MTI, Economic Survey 2024" },
];

// --- Regions: resident population, June 2025 estimates (DOS, via citypopulation.de).
// Areas are the URA planning-region areas in km2 (they sum to 735.2, the
// country's total); density is computed from them. ---
export const REGIONS_2025 = [
  { name: "Central", pop: 975310, area: 132.7, areas: 22, centre: "Central Area" },
  { name: "North-East", pop: 974610, area: 121.3, areas: 7, centre: "Punggol" },
  { name: "West", pop: 944480, area: 218.4, areas: 12, centre: "Jurong East" },
  { name: "East", pop: 710730, area: 128.3, areas: 6, centre: "Tampines" },
  { name: "North", pop: 599400, area: 134.5, areas: 8, centre: "Woodlands" },
];

// --- Largest planning areas, resident population June 2025 (DOS) ---
export const PLANNING_AREAS_2025 = [
  { name: "Tampines", region: "East", pop: 290090 },
  { name: "Bedok", region: "East", pop: 274360 },
  { name: "Woodlands", region: "North", pop: 254440 },
  { name: "Jurong West", region: "West", pop: 253840 },
  { name: "Yishun", region: "North", pop: 228730 },
  { name: "Bukit Batok", region: "West", pop: 165830 },
  { name: "Ang Mo Kio", region: "North-East", pop: 158720 },
  { name: "Bukit Merah", region: "Central", pop: 146200 },
  { name: "Bukit Panjang", region: "West", pop: 136360 },
  { name: "Bishan", region: "Central", pop: 87530 },
  { name: "Bukit Timah", region: "Central", pop: 85900 },
];

// --- Housing: HDB resale market, 2024 (HDB quarterly releases, via ERA).
// Q3 transactions are the final HDB count (8,142); the 8,035 figure in some
// reports is the earlier flash estimate. ---
export const HOUSING_RPI_2024 = [
  { quarter: "2Q 2024", rpi: 187.6, tx: 7352 },
  { quarter: "3Q 2024", rpi: 192.9, tx: 8142 },
  { quarter: "4Q 2024", rpi: 197.9, tx: 6424 },
];
export const HOUSING_TX_ANNUAL = [
  { year: 2021, tx: 31017 },
  { year: 2023, tx: 26735 },
  { year: 2024, tx: 28986 },
];
export const HOUSING_FACTS = [
  { label: "Resale price growth, 2024", value: "+9.7%", note: "HDB Resale Price Index; 2023 was +4.9%", source: "HDB, 4Q 2024" },
  { label: "Resale transactions, 2024", value: "28,986", note: "+9.4% on 2023; highest since 2021", source: "HDB, 4Q 2024" },
  { label: "Million-dollar flats, 2024", value: "1,035", note: "3.6% of transactions; 469 in 2023", source: "HDB, 4Q 2024" },
  { label: "Transactions below S$750,000", value: "76.1%", note: "Share of 2024 resale transactions", source: "HDB, 4Q 2024" },
  { label: "Home ownership", value: "About 90%", note: "Of residents own their home, one of the highest rates in the world", source: "HDB" },
  { label: "New flats launched, 2024", value: "21,225", note: "19,637 Build-to-Order and 1,588 Sale of Balance Flats", source: "HDB" },
];

// --- Education: official SingStat series (DOS) and Population Trends 2025. ---
export const EDUCATION_MYS = [
  { year: 2013, v: 10.5 },
  { year: 2014, v: 10.6 },
  { year: 2020, v: 11.3 },
  { year: 2024, v: 11.8 },
];
export const EDUCATION_GRADUATES_2024 = [
  { level: "University", n: 22367, change: "+3.4%" },
  { level: "Polytechnic", n: 21176, change: "-6.3%" },
];
// A decade apart: mean years of schooling and the share of 25- to 34-year-old
// residents with university qualifications, 2014 vs 2024.
export const EDUCATION_COMPARE = {
  2014: { mys: 10.6, uni2534: 51.7 },
  2024: { mys: 11.8, uni2534: 60.4 },
};
export const EDUCATION_FACTS = [
  { label: "Literacy rate", value: "97.1%", note: "Residents aged 15 and over", source: "Census of Population 2020" },
  { label: "Post-secondary qualifications", value: "64.4%", note: "Residents aged 25 and over, 2024", source: "SingStat, Education and Literacy" },
  { label: "Mean years of schooling, males", value: "12.2 years", note: "Residents aged 25 and over, 2024", source: "SingStat, Population Trends 2025" },
  { label: "Mean years of schooling, females", value: "11.5 years", note: "Residents aged 25 and over, 2024", source: "SingStat, Population Trends 2025" },
];

// --- Datasets on this site: name, source, vintage. Counted on the home page. ---
export const DATASETS = [
  { name: "Total population, 2014–2025", source: "Department of Statistics", vintage: "June 2025" },
  { name: "Population by resident status", source: "NPTD / DOS", vintage: "June 2024" },
  { name: "Resident age structure", source: "DOS", vintage: "2024" },
  { name: "Population pyramid by sex", source: "UN World Population Prospects", vintage: "2024" },
  { name: "Resident ethnic composition", source: "DOS", vintage: "2024" },
  { name: "Median age of citizens", source: "DOS", vintage: "2024" },
  { name: "Resident total fertility rate", source: "DOS", vintage: "2024" },
  { name: "Real GDP growth", source: "MTI", vintage: "2020–2024" },
  { name: "Nominal GDP", source: "MTI", vintage: "2024" },
  { name: "GDP per capita", source: "World Bank", vintage: "2024" },
  { name: "Gross national income", source: "MTI", vintage: "2024" },
  { name: "Merchandise trade", source: "EnterpriseSG", vintage: "2024" },
  { name: "Services trade", source: "EnterpriseSG", vintage: "2024" },
  { name: "CPI, all items", source: "DOS", vintage: "2020–2024" },
  { name: "CPI index, 2019 = 100", source: "DOS annual changes", vintage: "2019–2024" },
  { name: "Core CPI", source: "Monetary Authority of Singapore", vintage: "2024" },
  { name: "Unemployment, overall", source: "MOM", vintage: "2020–2024" },
  { name: "Unemployment, resident", source: "MOM", vintage: "2020–2024" },
  { name: "Unemployment, citizen", source: "MOM", vintage: "2020–2024" },
  { name: "Employment level", source: "MTI", vintage: "2023–2024" },
  { name: "Median gross monthly income", source: "MTI", vintage: "2024" },
  { name: "Unemployed residents", source: "MOM", vintage: "2024" },
  { name: "Population by region", source: "DOS", vintage: "June 2025" },
  { name: "Population by planning area", source: "DOS", vintage: "June 2025" },
  { name: "HDB resale price index", source: "HDB", vintage: "2Q–4Q 2024" },
  { name: "HDB resale transactions", source: "HDB", vintage: "2021–2024" },
  { name: "New flats launched", source: "HDB", vintage: "2024" },
  { name: "Home ownership rate", source: "HDB", vintage: "2024" },
  { name: "Mean years of schooling", source: "SingStat", vintage: "2013–2024" },
  { name: "Highest qualification attained", source: "SingStat", vintage: "2014–2024" },
  { name: "University and polytechnic graduates", source: "SingStat", vintage: "2024" },
  { name: "Literacy rate", source: "Census of Population", vintage: "2020" },
];
