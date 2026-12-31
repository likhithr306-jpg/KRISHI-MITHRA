export type ViewId =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'weather'
  | 'plan'
  | 'journal'
  | 'market'
  | 'disease'
  | 'soil'
  | 'support'
  | 'rentals'
  | 'schemes'
  | 'finance'
  | 'chat'
  | 'settings';

export type Language = 'en' | 'kn' | 'hi' | 'te' | 'ta' | 'ml';

export type ThemeMode = 'light' | 'dark' | 'sunset';

export type WeatherMood = 'sunny' | 'cloudy' | 'rain' | 'storm' | 'mist' | 'night';

export interface DistrictInfo {
  id: string;
  name: string;
  nameKn: string;
  lat: number;
  lon: number;
  region: string;
  soilType: string;
  taluks: string[];
}

export interface HourlyForecastItem {
  timeLabel: string;
  temp: number;
  rainChance: number;
  weatherCode: number;
  mood: WeatherMood;
}

export interface WeatherObservation {
  weatherCode: number;
  station: string;
  stationId: string;
  distanceKm: number;
  observedAt: string;
  temperatureC: number | null;
  source: string;
}

export interface WeatherSnapshot {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
  mood: WeatherMood;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  conditionLabel: string;
  updatedAt: string;
  source: 'live' | 'fallback';
  currentObservation?: WeatherObservation;
  hourly: HourlyForecastItem[];
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    rainChance: number;
    weatherCode: number;
    mood: WeatherMood;
  }>;
}

export interface FarmTask {
  id: string;
  stage: 'Land Prep' | 'Sowing' | 'Vegetative' | 'Flowering' | 'Harvest';
  title: string;
  dueLabel: string;
  completed: boolean;
}

export interface CropPlan {
  cropId: string;
  cropName: string;
  season: string;
  acreage: number;
  tasks: FarmTask[];
}

export interface JournalEntry {
  id: string;
  date: string;
  crop: string;
  category:
    | 'Irrigation'
    | 'Fertilizer'
    | 'Labor'
    | 'Pest Control'
    | 'Harvest'
    | 'Observation'
    | 'Expense'
    | 'Income'
    | 'Task'
    | 'Note';
  amountInr: number;
  notes: string;
}

export interface MandiRow {
  id: string;
  commodity: string;
  variety: string;
  market: string;
  district: string;
  minPrice: number;
  modalPrice: number;
  maxPrice: number;
  changePct?: number;
  updatedDate: string;
}

export interface BuyerContact {
  id: string;
  name: string;
  town: string;
  crops: string;
  phoneMasked: string;
  type: 'APMC Trader' | 'FPO Cooperative' | 'Direct Mill';
}

export interface DiseaseScenario {
  id: string;
  crop: string;
  condition: string;
  severity: 'Low' | 'Moderate' | 'High';
  symptoms: string[];
  immediateSteps: string[];
  prevention: string[];
}

export interface SoilInputs {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicCarbon: number;
}

export interface RentalItem {
  id: string;
  name: string;
  category: 'Tractor' | 'Tiller' | 'Sprayer' | 'Harvester' | 'Irrigation';
  ownerLabel: string;
  location: string;
  ratePerHour: number;
  ratePerDay: number;
  availability: 'Available' | 'Booked this week';
}

export interface RentalDraftRequest {
  id: string;
  itemId: string;
  itemName: string;
  date: string;
  hours: number;
  estimatedInr: number;
  note: string;
}

export interface SchemeItem {
  id: string;
  title: string;
  provider: 'Central' | 'Karnataka State';
  category: 'Income Support' | 'Insurance' | 'Irrigation' | 'Soil & Inputs' | 'Millets';
  summary: string;
  eligibility: string;
  documents: string[];
  officialPortal: string;
}

export interface FinanceInputs {
  cropId: string;
  acres: number;
  seedCost: number;
  fertilizerCost: number;
  laborCost: number;
  irrigationCost: number;
  otherCost: number;
  yieldPerAcre: number;
  expectedPrice: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface FarmerProfile {
  name: string;
  phone: string;
  email: string;
  districtId: string;
  taluk: string;
  village: string;
  farmSizeAcres: number;
  primaryCropId: string;
  soilType: string;
}
