import type {
  BuyerContact,
  CropPlan,
  DiseaseScenario,
  DistrictInfo,
  FarmerProfile,
  FinanceInputs,
  JournalEntry,
  Language,
  MandiRow,
  RentalItem,
  SchemeItem,
  SoilInputs,
  ViewId,
} from '../types';

import heroImage from '../assets/images/hero_karnataka_farm_1798645853544.jpg';
import diseaseImage from '../assets/images/crop_disease_leaf_1798645851305.jpg';
import soilImage from '../assets/images/soil_testing_hands_1798645852650.jpg';
import mandiImage from '../assets/images/karnataka_mandi_harvest_1798645850857.jpg';
import tractorImage from '../assets/images/tractor_only_machine_1798650020933.jpg';
import tillerImage from '../assets/images/power_tiller_only_1798650020644.jpg';
import sprayerImage from '../assets/images/battery_sprayer_only_1798650021981.jpg';
import harvesterImage from '../assets/images/combine_harvester_only_1798650022336.jpg';
import solarPumpImage from '../assets/images/solar_pump_only_1798650022410.jpg';

export const IMAGES = {
  hero: heroImage,
  disease: diseaseImage,
  soil: soilImage,
  mandi: mandiImage,
  tractor: tractorImage,
  tiller: tillerImage,
  sprayer: sprayerImage,
  harvester: harvesterImage,
  solarPump: solarPumpImage,
} as const;

export const DISTRICTS: DistrictInfo[] = [
  {
    id: 'udupi',
    name: 'Udupi',
    nameKn: 'ಉಡುಪಿ',
    lat: 13.3409,
    lon: 74.7421,
    region: 'Coastal Zone',
    soilType: 'Coastal alluvial & lateritic',
    taluks: ['Udupi', 'Brahmavara', 'Kapu', 'Kundapura', 'Byndoor', 'Karkala', 'Hebri'],
  },
  {
    id: 'mysuru',
    name: 'Mysuru',
    nameKn: 'ಮೈಸೂರು',
    lat: 12.2958,
    lon: 76.6394,
    region: 'Southern Dry Zone',
    soilType: 'Red loam',
    taluks: ['Mysuru', 'Hunsur', 'Nanjangud', 'T.Narasipura', 'K.R.Nagara', 'Piriyapatna', 'Saragur'],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    nameKn: 'ಬೆಂಗಳೂರು',
    lat: 12.9716,
    lon: 77.5946,
    region: 'Eastern Dry Zone',
    soilType: 'Red sandy loam',
    taluks: ['Bengaluru North', 'Bengaluru South', 'Bengaluru East', 'Anekal'],
  },
  {
    id: 'mandya',
    name: 'Mandya',
    nameKn: 'ಮಂಡ್ಯ',
    lat: 12.5223,
    lon: 76.8959,
    region: 'Cauvery Basin',
    soilType: 'Red sandy loam & alluvial',
    taluks: ['Mandya', 'Maddur', 'Malavalli', 'Srirangapatna', 'Pandavapura', 'Nagamangala', 'K.R.Pete'],
  },
  {
    id: 'dakshina-kannada',
    name: 'Dakshina Kannada',
    nameKn: 'ದಕ್ಷಿಣ ಕನ್ನಡ',
    lat: 12.9141,
    lon: 74.856,
    region: 'Coastal Zone',
    soilType: 'Lateritic & coastal alluvial',
    taluks: ['Mangaluru', 'Ullal', 'Mulki', 'Bantwal', 'Beltangady', 'Puttur', 'Sullia', 'Kadaba'],
  },
  {
    id: 'hassan',
    name: 'Hassan',
    nameKn: 'ಹಾಸನ',
    lat: 13.0033,
    lon: 76.1004,
    region: 'Transitional Malnad',
    soilType: 'Lateritic & red clay loam',
    taluks: ['Hassan', 'Arasikere', 'Channarayapatna', 'Holenarasipura', 'Arkalgud', 'Alur', 'Sakleshpura', 'Belur'],
  },
  {
    id: 'belagavi',
    name: 'Belagavi',
    nameKn: 'ಬೆಳಗಾವಿ',
    lat: 15.8497,
    lon: 74.4977,
    region: 'Northern Transition',
    soilType: 'Deep black & medium red',
    taluks: ['Belagavi', 'Chikodi', 'Athani', 'Raybag', 'Gokak', 'Hukkeri', 'Bailhongal', 'Saundatti', 'Ramdurg'],
  },
  {
    id: 'raichur',
    name: 'Raichur',
    nameKn: 'ರಾಯಚೂರು',
    lat: 16.212,
    lon: 77.3439,
    region: 'North-Eastern Dry Zone',
    soilType: 'Deep black cotton soil',
    taluks: ['Raichur', 'Manvi', 'Sindhanur', 'Devadurga', 'Lingsugur', 'Sirwar', 'Maski'],
  },
  {
    id: 'kalaburagi',
    name: 'Kalaburagi',
    nameKn: 'ಕಲಬುರಗಿ',
    lat: 17.3297,
    lon: 76.8343,
    region: 'North-Eastern Dry Zone',
    soilType: 'Shallow to deep black soil',
    taluks: ['Kalaburagi', 'Afzalpur', 'Aland', 'Chincholi', 'Chitapur', 'Jevargi', 'Sedam', 'Shahabad', 'Kalgi', 'Kamalapur'],
  },
];

export const DEFAULT_PROFILE: FarmerProfile = {
  name: 'Ramesh Gowda',
  phone: 'DEMO-0001',
  email: 'farmer@example.invalid',
  districtId: 'udupi',
  taluk: 'Udupi',
  village: 'Brahmavara Demo Village',
  farmSizeAcres: 2.5,
  primaryCropId: 'paddy',
  soilType: 'Red Soil',
};

export const LANGUAGE_OPTIONS: Array<{ id: Language; label: string; native: string; bcp47: string }> = [
  { id: 'en', label: 'English', native: 'English', bcp47: 'en-IN' },
  { id: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ', bcp47: 'kn-IN' },
  { id: 'hi', label: 'Hindi', native: 'हिंदी', bcp47: 'hi-IN' },
  { id: 'te', label: 'Telugu', native: 'తెలుగు', bcp47: 'te-IN' },
  { id: 'ta', label: 'Tamil', native: 'தமிழ்', bcp47: 'ta-IN' },
  { id: 'ml', label: 'Malayalam', native: 'മലയാളം', bcp47: 'ml-IN' },
];

export const CROP_OPTIONS = [
  { id: 'paddy', name: 'Paddy (Sona Masoori)', defaultYield: 24, defaultPrice: 2320 },
  { id: 'ragi', name: 'Ragi (Finger Millet)', defaultYield: 9, defaultPrice: 4290 },
  { id: 'sugarcane', name: 'Sugarcane', defaultYield: 38, defaultPrice: 3150 },
  { id: 'tomato', name: 'Tomato (Hybrid)', defaultYield: 140, defaultPrice: 1250 },
  { id: 'maize', name: 'Maize', defaultYield: 22, defaultPrice: 2225 },
  { id: 'arecanut', name: 'Arecanut', defaultYield: 8, defaultPrice: 48500 },
] as const;

export const INITIAL_CROP_PLANS: Record<string, CropPlan> = {
  paddy: {
    cropId: 'paddy',
    cropName: 'Paddy (Sona Masoori)',
    season: 'Kharif 2026',
    acreage: 4.5,
    tasks: [
      { id: 't1', stage: 'Land Prep', title: 'Primary ploughing & green manure incorporation', dueLabel: 'Week 1', completed: true },
      { id: 't2', stage: 'Land Prep', title: 'Puddling and bund levelling before transplanting', dueLabel: 'Week 2', completed: true },
      { id: 't3', stage: 'Sowing', title: 'Prepare nursery bed with treated seed', dueLabel: 'Week 3', completed: true },
      { id: 't4', stage: 'Sowing', title: 'Transplant 22-day seedlings at 20 × 15 cm spacing', dueLabel: 'Week 5', completed: false },
      { id: 't5', stage: 'Vegetative', title: 'First urea top dressing & hand weeding', dueLabel: 'Week 8', completed: false },
      { id: 't6', stage: 'Flowering', title: 'Maintain shallow standing water (2–3 cm)', dueLabel: 'Week 13', completed: false },
      { id: 't7', stage: 'Harvest', title: 'Drain field 10 days before harvest maturity', dueLabel: 'Week 18', completed: false },
    ],
  },
  ragi: {
    cropId: 'ragi',
    cropName: 'Ragi (Finger Millet)',
    season: 'Kharif 2026',
    acreage: 2.5,
    tasks: [
      { id: 'r1', stage: 'Land Prep', title: 'Deep summer ploughing & FYM application (4 t/acre)', dueLabel: 'Week 1', completed: true },
      { id: 'r2', stage: 'Sowing', title: 'Line sowing with seed drill (30 cm row gap)', dueLabel: 'Week 3', completed: false },
      { id: 'r3', stage: 'Vegetative', title: 'Thinning and inter-cultivation pass', dueLabel: 'Week 6', completed: false },
      { id: 'r4', stage: 'Flowering', title: 'Inspect ear heads for blast symptoms after rain', dueLabel: 'Week 11', completed: false },
      { id: 'r5', stage: 'Harvest', title: 'Harvest ear heads cleanly and dry below 12% moisture', dueLabel: 'Week 16', completed: false },
    ],
  },
  tomato: {
    cropId: 'tomato',
    cropName: 'Tomato (Hybrid)',
    season: 'Rabi / Post-Monsoon',
    acreage: 1.5,
    tasks: [
      { id: 'tm1', stage: 'Land Prep', title: 'Raise beds and lay drip lateral lines', dueLabel: 'Week 1', completed: true },
      { id: 'tm2', stage: 'Sowing', title: 'Transplant hardened seedlings with neem cake basal dose', dueLabel: 'Week 2', completed: false },
      { id: 'tm3', stage: 'Vegetative', title: 'Staking and lower-leaf pruning for airflow', dueLabel: 'Week 5', completed: false },
      { id: 'tm4', stage: 'Flowering', title: 'Monitor undersides of leaves for early blight & leaf miner', dueLabel: 'Week 7', completed: false },
      { id: 'tm5', stage: 'Harvest', title: 'Pick fruits at breaker stage for distant mandi transport', dueLabel: 'Week 11', completed: false },
    ],
  },
};

export const INITIAL_JOURNAL: JournalEntry[] = [
  {
    id: 'j1',
    date: '2026-12-26',
    crop: 'Paddy (Sona Masoori)',
    category: 'Fertilizer',
    amountInr: 4250,
    notes: 'Applied basal DAP and potash across 4.5 acres after final puddling.',
  },
  {
    id: 'j2',
    date: '2026-12-21',
    crop: 'Paddy (Sona Masoori)',
    category: 'Labor',
    amountInr: 6800,
    notes: 'Eight workers completed bund repair and drainage channel clearing.',
  },
  {
    id: 'j3',
    date: '2026-12-15',
    crop: 'Ragi (Finger Millet)',
    category: 'Observation',
    amountInr: 0,
    notes: 'Good soil moisture after light morning drizzle; ready for inter-cultivation next week.',
  },
];

export const MANDI_ROWS: MandiRow[] = [
  { id: 'm1', commodity: 'Paddy (Common)', variety: 'Sona Masoori', market: 'Mandya APMC', district: 'Mandya', minPrice: 2180, modalPrice: 2340, maxPrice: 2460, changePct: 1.8, updatedDate: 'Sample · Dec 2026' },
  { id: 'm2', commodity: 'Ragi', variety: 'Indaf-9', market: 'Hassan APMC', district: 'Hassan', minPrice: 4050, modalPrice: 4290, maxPrice: 4410, changePct: 2.4, updatedDate: 'Sample · Dec 2026' },
  { id: 'm3', commodity: 'Tomato', variety: 'Local Hybrid', market: 'Kolar APMC', district: 'Kolar', minPrice: 920, modalPrice: 1240, maxPrice: 1580, changePct: -4.2, updatedDate: 'Sample · Dec 2026' },
  { id: 'm4', commodity: 'Maize', variety: 'Hybrid Yellow', market: 'Davanagere APMC', district: 'Davanagere', minPrice: 2050, modalPrice: 2210, maxPrice: 2340, changePct: 0.9, updatedDate: 'Sample · Dec 2026' },
  { id: 'm5', commodity: 'Tur Dal', variety: 'Red Gram', market: 'Kalaburagi APMC', district: 'Kalaburagi', minPrice: 8900, modalPrice: 9450, maxPrice: 9820, changePct: 3.1, updatedDate: 'Sample · Dec 2026' },
  { id: 'm6', commodity: 'Onion', variety: 'Bellary Red', market: 'Hubballi APMC', district: 'Dharwad', minPrice: 1650, modalPrice: 1980, maxPrice: 2250, changePct: -1.5, updatedDate: 'Sample · Dec 2026' },
  { id: 'm7', commodity: 'Arecanut', variety: 'Rashi', market: 'Shivamogga APMC', district: 'Shivamogga', minPrice: 45200, modalPrice: 48600, maxPrice: 51200, changePct: 0.6, updatedDate: 'Sample · Dec 2026' },
  { id: 'm8', commodity: 'Cotton', variety: 'DCH-32', market: 'Raichur APMC', district: 'Raichur', minPrice: 6850, modalPrice: 7240, maxPrice: 7510, changePct: 1.2, updatedDate: 'Sample · Dec 2026' },
];

export const SAMPLE_BUYERS: BuyerContact[] = [
  { id: 'b1', name: 'Cauvery Grain Traders', town: 'Mandya', crops: 'Paddy, Ragi, Maize', phoneMasked: '+91 98XXX XX410', type: 'APMC Trader' },
  { id: 'b2', name: 'Hassan Raitha FPO', town: 'Hassan', crops: 'Ragi, Potato, Ginger', phoneMasked: '+91 94XXX XX128', type: 'FPO Cooperative' },
  { id: 'b3', name: 'Malnad Agro Processing', town: 'Shivamogga', crops: 'Arecanut, Pepper', phoneMasked: '+91 97XXX XX802', type: 'Direct Mill' },
  { id: 'b4', name: 'Nandi Fresh Collective', town: 'Bengaluru Rural', crops: 'Tomato, Beans, Onion', phoneMasked: '+91 99XXX XX334', type: 'FPO Cooperative' },
];

export const DISEASE_SCENARIOS: DiseaseScenario[] = [
  {
    id: 'paddy-blast',
    crop: 'Paddy',
    condition: 'Leaf Blast (Sample Reference)',
    severity: 'High',
    symptoms: [
      'Spindle-shaped spots with grey-white centers and dark brown borders on leaves.',
      'Older lesions merge during cool, humid mornings with heavy dew.',
      'If unchecked before panicle emergence, neck rot can reduce grain fill.',
    ],
    immediateSteps: [
      'Pause excess nitrogen top dressing until leaf spread stabilizes.',
      'Avoid overhead wetting in the evening and keep bund airflow clear.',
      'Consult your nearest Raitha Samparka Kendra (RSK) to confirm fungicide choice and dosage.',
    ],
    prevention: [
      'Use blast-tolerant paddy varieties suited to your district.',
      'Treat seeds prior to nursery sowing.',
      'Maintain balanced NPK nutrition rather than heavy urea alone.',
    ],
  },
  {
    id: 'tomato-blight',
    crop: 'Tomato',
    condition: 'Early Blight (Sample Reference)',
    severity: 'Moderate',
    symptoms: [
      'Dark concentric target-ring spots starting on lower older leaves.',
      'Yellow halo surrounding lesions before leaf drop.',
      'Higher risk after alternating rain and warm humid afternoons.',
    ],
    immediateSteps: [
      'Prune heavily affected lower leaves and dispose away from the plot.',
      'Shift irrigation to base drip lines instead of wetting foliage.',
      'Verify targeted spray recommendations with local extension officers.',
    ],
    prevention: [
      'Stake plants early to keep foliage off wet soil.',
      'Rotate away from tomato/brinjal/potato for 2 seasons.',
      'Apply mulch to reduce soil splash onto lower leaves.',
    ],
  },
  {
    id: 'ragi-blast',
    crop: 'Ragi',
    condition: 'Finger & Neck Blast (Sample Reference)',
    severity: 'Moderate',
    symptoms: [
      'Brownish-black lesions near the neck of the ear head.',
      'Partial or chaffy grain formation on affected fingers.',
      'Rapid spread during continuous cloudy weather at flowering.',
    ],
    immediateSteps: [
      'Scout field edges and low-lying damp patches every 2 days.',
      'Separate heavily infected ear heads during harvest to protect seed lots.',
      'Request lab confirmation via UAS/KVK plant clinic if spread accelerates.',
    ],
    prevention: [
      'Follow timely sowing window recommended for the agro-climatic zone.',
      'Keep recommended row spacing (30 cm) for dry airflow.',
      'Prefer certified disease-free seed stock.',
    ],
  },
];

export const DEFAULT_SOIL_INPUTS: SoilInputs = {
  ph: 6.2,
  nitrogen: 215,
  phosphorus: 18,
  potassium: 195,
  organicCarbon: 0.48,
};

export const RENTAL_ITEMS: RentalItem[] = [
  { id: 'eq1', name: '45 HP 4WD Tractor with Rotavator', category: 'Tractor', ownerLabel: 'Custom Hiring Centre · Maddur', location: 'Mandya', ratePerHour: 850, ratePerDay: 5600, availability: 'Available' },
  { id: 'eq2', name: 'Power Tiller (13 HP Diesel)', category: 'Tiller', ownerLabel: 'Raitha Seva Kendra Partner', location: 'Mysuru', ratePerHour: 420, ratePerDay: 2800, availability: 'Available' },
  { id: 'eq3', name: 'Battery Boom Sprayer (16L)', category: 'Sprayer', ownerLabel: 'Village Machinery Bank', location: 'Hassan', ratePerHour: 120, ratePerDay: 650, availability: 'Available' },
  { id: 'eq4', name: 'Paddy Combine Harvester', category: 'Harvester', ownerLabel: 'Cauvery Fleet Services', location: 'Mandya', ratePerHour: 2200, ratePerDay: 14500, availability: 'Booked this week' },
  { id: 'eq5', name: 'Portable Solar Pump & Drip Kit', category: 'Irrigation', ownerLabel: 'Dharwad Agro Rental', location: 'Dharwad', ratePerHour: 260, ratePerDay: 1400, availability: 'Available' },
];

export const SCHEMES: SchemeItem[] = [
  {
    id: 's1',
    title: 'PM-KISAN Samman Nidhi',
    provider: 'Central',
    category: 'Income Support',
    summary: 'Direct income support of ₹6,000 per year in three instalments to eligible landholding farmer families.',
    eligibility: 'Cultivable landholding recorded in state land records; Aadhaar e-KYC completed.',
    documents: ['Aadhaar card', 'RTC / Pahani land record', 'Active bank passbook (NPCI seeded)'],
    officialPortal: 'pmkisan.gov.in',
  },
  {
    id: 's2',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    provider: 'Central',
    category: 'Insurance',
    summary: 'Crop insurance covering yield loss from drought, excess rain, pests, and post-harvest calamities.',
    eligibility: 'Both loanee and non-loanee farmers growing notified crops in Karnataka taluks.',
    documents: ['RTC / land record', 'Sowing certificate', 'Bank account & Aadhaar'],
    officialPortal: 'pmfby.gov.in',
  },
  {
    id: 's3',
    title: 'Raitha Siri Scheme',
    provider: 'Karnataka State',
    category: 'Millets',
    summary: 'Incentive support encouraging cultivation of millets such as ragi, jowar, bajra, and minor millets.',
    eligibility: 'Karnataka farmers registered on FRUITS portal cultivating notified millets.',
    documents: ['FRUITS FID number', 'Land RTC', 'Aadhaar & bank details'],
    officialPortal: 'raitamitra.karnataka.gov.in',
  },
  {
    id: 's4',
    title: 'Krishi Bhagya Scheme',
    provider: 'Karnataka State',
    category: 'Irrigation',
    summary: 'Subsidy assistance for farm ponds (Krishi Honda), polythene lining, and diesel pump sets in rainfed zones.',
    eligibility: 'Rainfed farmers in eligible Karnataka dryland taluks registered with the Agriculture Department.',
    documents: ['FRUITS ID', 'Survey number RTC', 'Bank passbook copy'],
    officialPortal: 'raitamitra.karnataka.gov.in',
  },
  {
    id: 's5',
    title: 'Per Drop More Crop (Micro Irrigation)',
    provider: 'Karnataka State',
    category: 'Irrigation',
    summary: 'Financial subsidy on drip and sprinkler irrigation installations to lower water and electricity use.',
    eligibility: 'Small, marginal, and general category farmers with valid irrigation source.',
    documents: ['FRUITS ID', 'Water source certificate', 'Approved vendor quotation'],
    officialPortal: 'horticulturedir.karnataka.gov.in',
  },
  {
    id: 's6',
    title: 'Soil Health Card Scheme',
    provider: 'Central',
    category: 'Soil & Inputs',
    summary: 'Periodic soil testing for N, P, K, pH, and micronutrients with crop-wise fertilizer recommendations.',
    eligibility: 'Open to all farmers via nearest Raitha Samparka Kendra or soil testing laboratory.',
    documents: ['Farmer name & mobile', 'Survey number details'],
    officialPortal: 'soilhealth.dac.gov.in',
  },
  {
    id: 's7',
    title: 'Kisan Credit Card (KCC)',
    provider: 'Central',
    category: 'Income Support',
    summary: 'Low-interest short-term agricultural credit for seeds, fertilizers, labor, and post-harvest expenses.',
    eligibility: 'Owner cultivators, tenant farmers, oral lessees, and self-help groups engaged in farming.',
    documents: ['Aadhaar & PAN', 'Land RTC / tenancy proof', 'Passport photo & bank details'],
    officialPortal: 'myscheme.gov.in/schemes/kcc',
  },
  {
    id: 's8',
    title: 'Raitha Vidya Nidhi',
    provider: 'Karnataka State',
    category: 'Income Support',
    summary: 'Direct scholarship support for children of Karnataka farmers pursuing high school, diploma, or degree education.',
    eligibility: 'Students whose parents are Karnataka farmers registered with a valid FRUITS Farmer ID.',
    documents: ['FRUITS FID number', 'Student Aadhaar', 'College enrollment & bank passbook'],
    officialPortal: 'ssp.postmatric.karnataka.gov.in',
  },
];

export const DEFAULT_FINANCE: FinanceInputs = {
  cropId: 'paddy',
  acres: 4.5,
  seedCost: 1400,
  fertilizerCost: 4800,
  laborCost: 9200,
  irrigationCost: 1800,
  otherCost: 1500,
  yieldPerAcre: 24,
  expectedPrice: 2340,
};

export interface NavLabels {
  dashboard: string;
  weather: string;
  plan: string;
  journal: string;
  market: string;
  disease: string;
  soil: string;
  support: string;
  rentals: string;
  schemes: string;
  finance: string;
  chat: string;
  settings: string;
}

export const NAV_LABELS: Record<Language, NavLabels> = {
  en: {
    dashboard: 'Overview',
    weather: 'Live Weather',
    plan: 'Farm Plan',
    journal: 'Field Journal',
    market: 'Mandi & Market',
    disease: 'Disease Lab',
    soil: 'Soil Lab',
    support: 'Local Support',
    rentals: 'Rentals',
    schemes: 'Govt Schemes',
    finance: 'Finance Calc',
    chat: 'Mithra Chat',
    settings: 'Settings',
  },
  kn: {
    dashboard: 'ಅವಲೋಕನ',
    weather: 'ಲೈವ್ ಹವಾಮಾನ',
    plan: 'ಬೆಳೆ ಯೋಜನೆ',
    journal: 'ಕೃಷಿ ದಿನಚರಿ',
    market: 'ಮಾರುಕಟ್ಟೆ',
    disease: 'ರೋಗ ಪರೀಕ್ಷೆ',
    soil: 'ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ',
    support: 'ಸ್ಥಳೀಯ ಬೆಂಬಲ',
    rentals: 'ಯಂತ್ರ ಬಾಡಿಗೆ',
    schemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆ',
    finance: 'ಆರ್ಥಿಕ ಲೆಕ್ಕ',
    chat: 'ಮಿತ್ರ ಚಾಟ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್ಸ್',
  },
  hi: {
    dashboard: 'डैशबोर्ड',
    weather: 'लाइव मौसम',
    plan: 'फसल योजना',
    journal: 'खेत डायरी',
    market: 'मंडी बाजार',
    disease: 'रोग लैब',
    soil: 'मिट्टी लैब',
    support: 'स्थानीय सहायता',
    rentals: 'किराया',
    schemes: 'योजनाएं',
    finance: 'वित्त गणना',
    chat: 'मित्रा चैट',
    settings: 'सेटिंग्स',
  },
  te: {
    dashboard: 'డాష్‌బోర్డ్',
    weather: 'లైవ్ వాతావరణం',
    plan: 'పంట ప్రణాళిక',
    journal: 'రైతు డైరీ',
    market: 'మార్కెట్',
    disease: 'వ్యాధి ల్యాబ్',
    soil: 'నేల ల్యాబ్',
    support: 'స్థానిక మద్దతు',
    rentals: 'అద్దెలు',
    schemes: 'పథకాలు',
    finance: 'ఆర్థిక లెక్క',
    chat: 'మిత్ర చాట్',
    settings: 'సెట్టింగులు',
  },
  ta: {
    dashboard: 'டாஷ்போர்டு',
    weather: 'நேரடி வானிலை',
    plan: 'பயிர் திட்டம்',
    journal: 'பண்ணை நாட்குறிப்பு',
    market: 'சந்தை',
    disease: 'நோய் ஆய்வு',
    soil: 'மண் ஆய்வு',
    support: 'உள்ளூர் ஆதரவு',
    rentals: 'வாடகை',
    schemes: 'திட்டங்கள்',
    finance: 'நிதி கணக்கு',
    chat: 'மித்ரா அரட்டை',
    settings: 'அமைப்புகள்',
  },
  ml: {
    dashboard: 'ഡാഷ്ബോർഡ്',
    weather: 'തത്സമയ കാലാവസ്ഥ',
    plan: 'കൃഷി പ്ലാൻ',
    journal: 'കർഷക ഡയറി',
    market: 'മാർക്കറ്റ്',
    disease: 'രോഗ ലാബ്',
    soil: 'മണ്ണ് ലാബ്',
    support: 'പ്രാദേശിക പിന്തുണ',
    rentals: 'വാടകകൾ',
    schemes: 'പദ്ധതികൾ',
    finance: 'ധനകാര്യം',
    chat: 'മിത്ര ചാറ്റ്',
    settings: 'ക്രമീകരണങ്ങൾ',
  },
};

export const WORKSPACE_GROUPS: Array<{ title: string; items: ViewId[] }> = [
  { title: 'Farm Operations', items: ['dashboard', 'weather', 'plan', 'journal'] },
  { title: 'Markets & Advisory', items: ['market', 'disease', 'soil', 'support', 'chat'] },
  { title: 'Resources & Finance', items: ['rentals', 'schemes', 'finance', 'settings'] },
];
