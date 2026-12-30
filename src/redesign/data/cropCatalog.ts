import type { CropPlan, FarmTask } from '../types';

export type CropCategoryId = 'vegetables' | 'cereals' | 'fruits' | 'flowers';

export interface CropTemplate {
  id: string;
  name: string;
  category: CropCategoryId;
  duration: string;
  season: string;
  profitPotential: 'High' | 'Very High' | 'Steady';
  waterNeed: 'Low' | 'Moderate' | 'High';
  defaultAcres: number;
  summary: string;
}

export const CROP_CATEGORIES: Array<{
  id: CropCategoryId;
  label: string;
  labelKn: string;
  desc: string;
  gradient: string;
  accent: string;
}> = [
  {
    id: 'vegetables',
    label: 'Vegetables',
    labelKn: 'ತರಕಾರಿಗಳು',
    desc: 'Tomato, Onion, Brinjal, Chilli, Cabbage, Potato',
    gradient: 'from-[#FCE8E6] to-[#FBD2CD] dark:from-[#381F1D] dark:to-[#2B1715]',
    accent: 'text-[#A62820] dark:text-[#F4938C]',
  },
  {
    id: 'cereals',
    label: 'Cereals & Millets',
    labelKn: 'ಧಾನ್ಯಗಳು ಮತ್ತು ಸಿರಿಧಾನ್ಯ',
    desc: 'Paddy, Ragi, Maize, Jowar, Bajra',
    gradient: 'from-[#FFF5D6] to-[#F7E1A4] dark:from-[#362B14] dark:to-[#28200E]',
    accent: 'text-[#8C5B00] dark:text-[#F4CE5E]',
  },
  {
    id: 'fruits',
    label: 'Fruits',
    labelKn: 'ಹಣ್ಣುಗಳು',
    desc: 'Banana, Mango, Papaya, Pomegranate, Watermelon',
    gradient: 'from-[#E6F6EA] to-[#C8EBD2] dark:from-[#162C1E] dark:to-[#112217]',
    accent: 'text-[#1B5E3A] dark:text-[#7AD4A1]',
  },
  {
    id: 'flowers',
    label: 'Flowers & Cash Crops',
    labelKn: 'ಹೂಗಳು ಮತ್ತು ವಾಣಿಜ್ಯ ಬೆಳೆ',
    desc: 'Marigold, Jasmine, Sugarcane, Arecanut, Cotton',
    gradient: 'from-[#F3ECFC] to-[#DFCEF7] dark:from-[#261D36] dark:to-[#1C1529]',
    accent: 'text-[#5A3E8F] dark:text-[#CAAEF7]',
  },
];

export const CROP_CATALOG: CropTemplate[] = [
  // Vegetables
  { id: 'tomato', name: 'Tomato (Hybrid)', category: 'vegetables', duration: '95–115 Days', season: 'Rabi / Kharif', profitPotential: 'High', waterNeed: 'Moderate', defaultAcres: 1.5, summary: 'Strong mandi demand with staggered fruit harvests and drip irrigation efficiency.' },
  { id: 'onion', name: 'Onion (Bellary Red)', category: 'vegetables', duration: '110–130 Days', season: 'Rabi / Post-Monsoon', profitPotential: 'High', waterNeed: 'Moderate', defaultAcres: 2, summary: 'Well-suited to dry red and black loams with good curing and storage returns.' },
  { id: 'chilli', name: 'Green Chilli', category: 'vegetables', duration: '120–150 Days', season: 'Kharif / Summer', profitPotential: 'Very High', waterNeed: 'Moderate', defaultAcres: 1, summary: 'Multiple pickings give steady weekly cash flow across fresh markets.' },
  { id: 'brinjal', name: 'Brinjal (Eggplant)', category: 'vegetables', duration: '100–130 Days', season: 'All Seasons', profitPotential: 'Steady', waterNeed: 'Moderate', defaultAcres: 1, summary: 'Hardy crop with reliable local APMC buyers and regular bi-weekly harvests.' },
  { id: 'cabbage', name: 'Cabbage', category: 'vegetables', duration: '75–90 Days', season: 'Cool / Rabi', profitPotential: 'Steady', waterNeed: 'High', defaultAcres: 1.5, summary: 'Fast-turnaround vegetable crop best suited to cool Karnataka nights.' },
  { id: 'potato', name: 'Potato', category: 'vegetables', duration: '90–110 Days', season: 'Kharif / Rabi', profitPotential: 'High', waterNeed: 'Moderate', defaultAcres: 2, summary: 'Classic Hassan & Kolar belt crop with strong processing and table demand.' },

  // Cereals & Millets
  { id: 'paddy', name: 'Paddy (Sona Masoori)', category: 'cereals', duration: '130–145 Days', season: 'Kharif 2026', profitPotential: 'Steady', waterNeed: 'High', defaultAcres: 3, summary: 'Staple grain crop with reliable MSP procurement and straw fodder value.' },
  { id: 'ragi', name: 'Ragi (Finger Millet)', category: 'cereals', duration: '115–135 Days', season: 'Kharif 2026', profitPotential: 'High', waterNeed: 'Low', defaultAcres: 2.5, summary: 'Drought-resilient Karnataka millet backed by Raitha Siri support.' },
  { id: 'maize', name: 'Maize (Hybrid Yellow)', category: 'cereals', duration: '100–115 Days', season: 'Kharif / Rabi', profitPotential: 'Steady', waterNeed: 'Moderate', defaultAcres: 3, summary: 'Versatile feed and grain crop with easy mechanization and steady mill buyers.' },
  { id: 'jowar', name: 'Jowar (Sorghum)', category: 'cereals', duration: '105–120 Days', season: 'Rabi / Dryland', profitPotential: 'Steady', waterNeed: 'Low', defaultAcres: 2.5, summary: 'Low-water grain ideal for North Karnataka dryland soils and fodder.' },
  { id: 'bajra', name: 'Bajra (Pearl Millet)', category: 'cereals', duration: '85–100 Days', season: 'Kharif / Dryland', profitPotential: 'Steady', waterNeed: 'Low', defaultAcres: 2, summary: 'Quick-maturing millet resilient to heat and light rainfall spells.' },

  // Fruits
  { id: 'banana', name: 'Banana (Grand Naine / Yelakki)', category: 'fruits', duration: '11–12 Months', season: 'Year-round', profitPotential: 'Very High', waterNeed: 'High', defaultAcres: 1.5, summary: 'High-value fruit crop with tissue-culture uniformity and strong festival pricing.' },
  { id: 'mango', name: 'Mango (Alphonso / Mallika)', category: 'fruits', duration: 'Perennial Orchard', season: 'Summer Harvest', profitPotential: 'Very High', waterNeed: 'Low', defaultAcres: 2, summary: 'Long-term orchard investment with premium domestic and export buyers.' },
  { id: 'papaya', name: 'Papaya (Red Lady)', category: 'fruits', duration: '8–10 Months', season: 'Year-round', profitPotential: 'High', waterNeed: 'Moderate', defaultAcres: 1, summary: 'Fast-bearing fruit crop producing continuous harvests once established.' },
  { id: 'pomegranate', name: 'Pomegranate (Bhagwa)', category: 'fruits', duration: 'Perennial / 6 Mo Cycle', season: 'Regulated Bahar', profitPotential: 'Very High', waterNeed: 'Low', defaultAcres: 2, summary: 'Top dryland horticulture earner using drip irrigation and pruning.' },
  { id: 'watermelon', name: 'Watermelon', category: 'fruits', duration: '75–90 Days', season: 'Summer', profitPotential: 'High', waterNeed: 'Moderate', defaultAcres: 1.5, summary: 'Short-duration summer cash crop with brisk highway and mandi sales.' },

  // Flowers & Cash Crops
  { id: 'marigold', name: 'Marigold (Orange/Yellow)', category: 'flowers', duration: '70–90 Days', season: 'Festival / Year-round', profitPotential: 'High', waterNeed: 'Moderate', defaultAcres: 1, summary: 'Vibrant flower crop with strong festival pricing and natural pest-repellent benefits.' },
  { id: 'jasmine', name: 'Jasmine (Mysuru / Udupi Mallige)', category: 'flowers', duration: 'Perennial Bushes', season: 'Peak Summer/Monsoon', profitPotential: 'Very High', waterNeed: 'Moderate', defaultAcres: 0.5, summary: 'Daily harvest income prized across Karnataka local flower markets.' },
  { id: 'sugarcane', name: 'Sugarcane', category: 'flowers', duration: '11–14 Months', season: 'Annual', profitPotential: 'High', waterNeed: 'High', defaultAcres: 3, summary: 'Established Cauvery & Belagavi cash crop supplied directly to sugar mills.' },
  { id: 'arecanut', name: 'Arecanut', category: 'flowers', duration: 'Perennial Plantation', season: 'Annual Harvest', profitPotential: 'Very High', waterNeed: 'High', defaultAcres: 2, summary: 'Coastal and Malnad plantation powerhouse suited for intercropping pepper/banana.' },
  { id: 'cotton', name: 'Cotton (DCH-32)', category: 'flowers', duration: '150–175 Days', season: 'Kharif', profitPotential: 'High', waterNeed: 'Low', defaultAcres: 3, summary: 'Deep black-soil fiber crop across Raichur, Kalaburagi, and Belagavi belts.' },
];

export type StartingStage = 'Land Prep' | 'Sowing' | 'Vegetative' | 'Harvest';

const STAGE_ORDER: Array<FarmTask['stage']> = [
  'Land Prep',
  'Sowing',
  'Vegetative',
  'Flowering',
  'Harvest',
];

export function createCropPlanFromTemplate(
  template: CropTemplate,
  startingStage: StartingStage,
  acres: number
): CropPlan {
  const startIndex = STAGE_ORDER.indexOf(startingStage);
  const doneBefore = (stage: FarmTask['stage']) => STAGE_ORDER.indexOf(stage) < startIndex;
  const short = template.name.split(' (')[0];

  const tasks: FarmTask[] = [
    { id: `${template.id}-1`, stage: 'Land Prep', title: `Deep ploughing & FYM compost for ${short}`, dueLabel: 'Week 1', completed: doneBefore('Land Prep') },
    { id: `${template.id}-2`, stage: 'Land Prep', title: 'Bed/bund preparation and soil moisture check', dueLabel: 'Week 2', completed: doneBefore('Land Prep') },
    { id: `${template.id}-3`, stage: 'Sowing', title: `Select certified ${short} seed/seedlings & treat before sowing`, dueLabel: 'Week 3', completed: doneBefore('Sowing') },
    { id: `${template.id}-4`, stage: 'Vegetative', title: 'First top dressing, weeding & spacing check', dueLabel: 'Week 6', completed: doneBefore('Vegetative') },
    { id: `${template.id}-5`, stage: 'Flowering', title: 'Monitor pests/disease after humid spells & balance irrigation', dueLabel: 'Mid-season', completed: doneBefore('Flowering') },
    { id: `${template.id}-6`, stage: 'Harvest', title: `Harvest ${short} at peak maturity & prepare for mandi sale`, dueLabel: template.duration, completed: false },
  ];

  return {
    cropId: template.id,
    cropName: template.name,
    season: template.season,
    acreage: Math.max(0.5, acres),
    tasks,
  };
}
