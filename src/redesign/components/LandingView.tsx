import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  CalendarCheck,
  FlaskConical,
  Landmark,
  Leaf,
  MessageSquare,
  Tractor,
  TrendingUp,
} from 'lucide-react';
import { IMAGES } from '../data/krishiData';
import type { Language, ViewId } from '../types';
import FeatureAvatar from './FeatureAvatar';
import SafeImage from './SafeImage';

interface LandingViewProps {
  language: Language;
  onNavigate: (view: ViewId) => void;
}

const ECOSYSTEM_LINKS: Array<{
  view: ViewId;
  title: string;
  desc: string;
  icon: typeof Leaf;
  tint: string;
}> = [
  {
    view: 'plan',
    title: 'Crop Roadmap',
    desc: 'Four clear stages from land setup to final mandi sale.',
    icon: CalendarCheck,
    tint: 'bg-[#E8F3EA] text-[#1B5E3A] dark:bg-[#1B3326] dark:text-[#7AD4A1]',
  },
  {
    view: 'market',
    title: 'Mandi & Market',
    desc: 'Compare APMC rates in ₹/quintal with transparent source labels.',
    icon: TrendingUp,
    tint: 'bg-[#FDF4DC] text-[#9A6500] dark:bg-[#3A2E14] dark:text-[#F0CB4E]',
  },
  {
    view: 'disease',
    title: 'Disease Lab',
    desc: 'Upload leaf photos and browse structured symptom guides.',
    icon: Leaf,
    tint: 'bg-[#FCEBE7] text-[#A63222] dark:bg-[#3A201B] dark:text-[#F29284]',
  },
  {
    view: 'soil',
    title: 'Soil Lab',
    desc: 'Interactive pH, NPK, and organic carbon amendment advice.',
    icon: FlaskConical,
    tint: 'bg-[#EFECE4] text-[#5C4429] dark:bg-[#2F271E] dark:text-[#DEC3A2]',
  },
  {
    view: 'chat',
    title: 'Mithra Chat',
    desc: 'Ask farming questions by text or voice; live answers require a configured AI provider.',
    icon: MessageSquare,
    tint: 'bg-[#E6F1F8] text-[#1E4F7A] dark:bg-[#182B3D] dark:text-[#7CC0F2]',
  },
  {
    view: 'support',
    title: 'Local Support',
    desc: 'Quick taluk-level RSK office hours and map directions.',
    icon: Building2,
    tint: 'bg-[#EAEFF7] text-[#2F4670] dark:bg-[#1D283A] dark:text-[#98B4EA]',
  },
  {
    view: 'rentals',
    title: 'Equipment Rentals',
    desc: 'Tractors, power tillers, sprayers, and draft cost estimates.',
    icon: Tractor,
    tint: 'bg-[#FDF0E3] text-[#9C4E12] dark:bg-[#382313] dark:text-[#F2AA72]',
  },
  {
    view: 'schemes',
    title: 'Govt Schemes',
    desc: 'PM-KISAN, KCC, Raitha Siri, PMFBY, and Vidya Nidhi directory.',
    icon: Landmark,
    tint: 'bg-[#E8F3EA] text-[#1B5E3A] dark:bg-[#1B3326] dark:text-[#7AD4A1]',
  },
  {
    view: 'journal',
    title: 'Field Journal',
    desc: 'Keep field activity, expense, and income records in your account or local demo.',
    icon: BookOpen,
    tint: 'bg-[#F3ECE6] text-[#6E341D] dark:bg-[#322019] dark:text-[#E5A78D]',
  },
];

export default function LandingView({ language, onNavigate }: LandingViewProps) {
  const isKn = language === 'kn';

  return (
    <div className="min-h-screen bg-[#FAF6EE] dark:bg-[#0E1411] text-[#261810] dark:text-[#ECF1EE] flex flex-col">
      {/* Dark Soil Hero Header Shell — iconic Krishi Mithra warmth with crisp 3-zone contract */}
      <div className="relative bg-[#261810] text-white overflow-hidden">
        <SafeImage
          src={IMAGES.hero}
          alt="Terraced green paddy fields in Karnataka during golden hour morning light"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          fallbackLabel="Karnataka Paddy Terraces"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#261810]/95 via-[#261810]/78 to-[#1B5E3A]/60"
          aria-hidden="true"
        />

        <header className="relative z-20 border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="text-[#F0CB4E]">Krishi</span>
              <span className="text-[#B8DFC0] ml-1 font-medium">Mithra</span>
            </button>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="hover:text-[#F0CB4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isKn ? 'ಅವಲೋಕನ' : 'Dashboard'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('weather')}
                className="hover:text-[#F0CB4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isKn ? 'ಹವಾಮಾನ' : 'Weather'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('market')}
                className="hover:text-[#F0CB4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isKn ? 'ಮಾರುಕಟ್ಟೆ' : 'Mandi Prices'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('disease')}
                className="hover:text-[#F0CB4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isKn ? 'ರೋಗ ಪರೀಕ್ಷೆ' : 'Disease Lab'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('schemes')}
                className="hover:text-[#F0CB4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isKn ? 'ಯೋಜನೆಗಳು' : 'Schemes'}
              </button>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('auth')}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#E8C547] text-[#261810] hover:bg-[#F2D362] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isKn ? 'ಲಾಗಿನ್ / ಡೆಮೊ' : 'Login / Demo'}
              </button>
            </div>
          </div>
        </header>

        <section className="relative z-10 max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#F0CB4E] mb-4">
                {isKn
                  ? 'ಕರ್ನಾಟಕದ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ವೇದಿಕೆ · 9 ಜಿಲ್ಲೆಗಳು'
                  : 'Karnataka’s Smart Agriculture Companion · 9 Districts'}
              </p>
              <h1 className="text-[clamp(2.5rem,4.6vw,4.1rem)] font-bold leading-[1.06] tracking-tight text-white max-w-xl">
                {isKn ? 'ಬೀಜದಿಂದ ಮಾರುಕಟ್ಟೆಯವರೆಗೆ' : 'Krishi Mithra'}
                <span className="block text-[#F0CB4E] mt-1">
                  {isKn ? 'ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಜೊತೆಯಾಗಿ.' : 'From Seed to Sale.'}
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85 max-w-[54ch]">
                {isKn
                  ? 'ಲೈವ್ ಹವಾಮಾನ, ಬೆಳೆ ಹಂತದ ಯೋಜನೆ, ಮಣ್ಣಿನ ಮಾರ್ಗದರ್ಶನ, ಮಾರುಕಟ್ಟೆ ದರ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಒಂದೇ ಸುಲಭವಾದ ವೇದಿಕೆಯಲ್ಲಿ ಪಡೆಯಿರಿ.'
                  : 'One warm, fast digital workspace uniting live district weather, step-by-step crop roadmaps, soil guidance, expense journals, machinery rentals, and clear mandi insights.'}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#E8C547] text-[#261810] hover:bg-[#F2D362] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isKn ? 'ಡೆಮೊ ಪ್ರಯತ್ನಿಸಿ' : 'Try Demo'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('auth')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg bg-[#2F7D52] text-white hover:bg-[#3A9161] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isKn ? 'ಪ್ರಾರಂಭಿಸಿ' : 'Get Started'}
                </button>
                <a
                  href="#ecosystem"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg bg-white/12 text-white border border-white/25 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                >
                  {isKn ? 'ಎಲ್ಲಾ ಸೇವೆಗಳು' : 'Explore Features'}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:flex flex-col">
              <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl relative">
                <SafeImage
                  src={IMAGES.mandi}
                  alt="Harvested paddy, ragi, and tomatoes in jute sacks at a Karnataka market"
                  className="w-full h-full object-cover"
                  fallbackLabel="Karnataka Harvest"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                  <p className="text-sm font-semibold text-[#F0CB4E]">
                    Paddy · Ragi · Tomato · Arecanut
                  </p>
                  <p className="text-xs text-white/85 mt-1">
                    Tailored for Coastal, Malnad, Cauvery Basin &amp; North Karnataka zones
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Unclipped 4-column summary strip */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-3xl font-semibold tabular-nums text-[#F0CB4E]">4</p>
              <p className="mt-1 text-sm text-white/80">Seed-to-sale stages</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold tabular-nums text-[#F0CB4E]">9</p>
              <p className="mt-1 text-sm text-white/80">Karnataka districts &amp; taluks</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold tabular-nums text-[#F0CB4E]">6</p>
              <p className="mt-1 text-sm text-white/80">Regional languages ready</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold tabular-nums text-[#B8DFC0]">Live</p>
              <p className="mt-1 text-sm text-white/80">Open-Meteo weather updates</p>
            </div>
          </div>
        </section>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {/* Balanced 3x3 Farming Ecosystem Jump Grid */}
        <section id="ecosystem" className="max-w-[1200px] mx-auto px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#261810] dark:text-[#ECF1EE]">
                {isKn ? 'ಕೃಷಿ ಸೇವೆಗಳ ಸಂಪೂರ್ಣ ವೇದಿಕೆ' : 'Everything inside Krishi Mithra'}
              </h2>
              <p className="mt-2 text-sm text-[#5C4E44] dark:text-[#9AA89E]">
                Jump directly into any workflow — clean layouts built for phones and desktop alike.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('finance')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E3A] dark:text-[#66D195] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <Calculator className="w-4 h-4" />
              <span>Open Profit Calculator →</span>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ECOSYSTEM_LINKS.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className="group text-left rounded-2xl border border-[#E5DDD0] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-5 hover:border-[#1B5E3A] dark:hover:border-[#49B178] hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer flex items-start gap-4"
              >
                <FeatureAvatar view={item.view} />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#261810] dark:text-[#ECF1EE] group-hover:text-[#1B5E3A] dark:group-hover:text-[#66D195] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C4E44] dark:text-[#9AA89E]">
                    {item.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Grounded Editorial Strip with Real Equipment Photo */}
        <section className="max-w-[1200px] mx-auto px-6 pb-20">
          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#24302A] bg-white dark:bg-[#131A16] overflow-hidden grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[240px]">
              <SafeImage
                src={IMAGES.tractor}
                alt="Red utility tractor with rotavator beside Karnataka green paddy fields"
                className="w-full h-full object-cover"
                fallbackLabel="Tractor & Farm Machinery"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#9A6500] dark:text-[#F0CB4E]">
                Built honestly for real farm planning
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#261810] dark:text-[#ECF1EE]">
                Real weather, clear sample labels, zero confusion.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C4E44] dark:text-[#A9B7AE] max-w-[58ch]">
                Weather and configured mandi prices are labeled by source. Buyer listings, equipment, and disease guides remain clearly marked as sample or reference content.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('rentals')}
                  className="px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors cursor-pointer"
                >
                  Browse Rental Machinery
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('schemes')}
                  className="px-4 py-2.5 text-sm font-medium rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] hover:bg-[#F5EFE6] dark:hover:bg-[#1A241E] transition-colors cursor-pointer"
                >
                  View Govt Schemes
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5DDD0] dark:border-[#24302A] bg-[#F4EEE4] dark:bg-[#0B100D]">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C4E44] dark:text-[#9AA89E]">
          <p>Krishi Mithra · Guest data stays in this browser; signed-in journal and farm progress sync to your account.</p>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => onNavigate('dashboard')} className="hover:text-[#261810] dark:hover:text-[#ECF1EE] cursor-pointer">
              Dashboard
            </button>
            <button type="button" onClick={() => onNavigate('support')} className="hover:text-[#261810] dark:hover:text-[#ECF1EE] cursor-pointer">
              Local Support
            </button>
            <button type="button" onClick={() => onNavigate('settings')} className="hover:text-[#261810] dark:hover:text-[#ECF1EE] cursor-pointer">
              Settings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
