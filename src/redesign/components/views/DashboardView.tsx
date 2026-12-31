import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  CloudRain,
  Droplets,
  RefreshCw,
  Settings,
  Thermometer,
  TriangleAlert,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { DISTRICTS, IMAGES, LANGUAGE_OPTIONS, MANDI_ROWS, NAV_LABELS } from '../../data/krishiData';
import type {
  CropPlan,
  FarmerProfile,
  JournalEntry,
  Language,
  MandiRow,
  ViewId,
  WeatherSnapshot,
} from '../../types';
import {
  buildWeatherSpeechText,
  getSkyGradient,
} from '../../utils/weather';
import { fetchWeatherWithObservation } from '../../services/weather';
import SafeImage from '../SafeImage';
import { CropGrowthGraphic } from '../AgriScenes';
import FeatureAvatar from '../FeatureAvatar';
import {
  WeatherBackdropEffects,
  WeatherHeroGraphic,
  WeatherMiniGlyph,
} from '../WeatherScene';

interface DashboardViewProps {
  language: Language;
  profile: FarmerProfile;
  onChangeDistrict: (districtId: string) => void;
  activePlan: CropPlan;
  journal: JournalEntry[];
  onNavigate: (view: ViewId) => void;
  onStartNewPlan: () => void;
  marketRows?: MandiRow[];
  marketSource?: string;
}

export default function DashboardView({
  language,
  profile,
  onChangeDistrict,
  activePlan,
  journal,
  onNavigate,
  onStartNewPlan,
  marketRows = MANDI_ROWS,
  marketSource = 'Sample prices · Live market feed connects via DATA_GOV_API_KEY',
}: DashboardViewProps) {
  const district =
    DISTRICTS.find((d) => d.id === profile.districtId) ?? DISTRICTS[0];
  const labels = NAV_LABELS[language];
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const firstMarketRow = marketRows[0];
  const marketAlert = firstMarketRow
    ? `${marketSource}: ${firstMarketRow.commodity} modal ₹${firstMarketRow.modalPrice.toLocaleString('en-IN')} per quintal at ${firstMarketRow.market}, ${firstMarketRow.district}.`
    : 'No mandi prices are available right now. Check Market for updates.';
  const schemeAlert = 'Verify PM-KISAN, KCC, and insurance dates on their official portals.';
  const tickerMessage = `${marketAlert} ${schemeAlert}`;

  const loadWeather = useCallback(async () => {
    setLoadingWeather(true);
    const data = await fetchWeatherWithObservation(district, language);
    setWeather(data);
    setLoadingWeather(false);
  }, [district, language]);

  useEffect(() => {
    void loadWeather();
  }, [loadWeather]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const bcp47 = LANGUAGE_OPTIONS.find((opt) => opt.id === language)?.bcp47 ?? 'en-IN';

  const toggleSpeakWeather = () => {
    if (!weather || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      buildWeatherSpeechText(
        language === 'kn' ? district.nameKn : district.name,
        weather,
        language
      )
    );
    utterance.lang = bcp47;
    utterance.rate = 0.92;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const completedTasks = activePlan.tasks.filter((t) => t.completed).length;
  const progressPct = Math.round(
    (completedTasks / Math.max(activePlan.tasks.length, 1)) * 100
  );
  const nextTask = activePlan.tasks.find((t) => !t.completed);
  const totalLoggedSpend = journal.reduce((sum, entry) => sum + entry.amountInr, 0);

  const ecosystemShortcuts: Array<{
    view: ViewId;
    label: string;
    hint: string;
  }> = [
    { view: 'plan', label: language === 'kn' ? 'ಸಕ್ರಿಯ ಬೆಳೆ ಯೋಜನೆ' : 'Active Plan', hint: `${activePlan.cropName.split(' (')[0]} · ${progressPct}% complete` },
    { view: 'weather', label: labels.weather, hint: 'Live sky & rural rain cues' },
    { view: 'disease', label: labels.disease, hint: 'Leaf photo symptom guide' },
    { view: 'support', label: labels.support, hint: 'RSK office & helpline info' },
    { view: 'soil', label: labels.soil, hint: 'Soil NPK & pH health bars' },
    { view: 'market', label: labels.market, hint: 'APMC modal & range prices' },
    { view: 'rentals', label: labels.rentals, hint: 'Tractors, tillers & pumps' },
    { view: 'schemes', label: labels.schemes, hint: 'PM-KISAN, KCC & insurance' },
    { view: 'journal', label: labels.journal, hint: 'Daily tasks & farm spend' },
    { view: 'finance', label: labels.finance, hint: 'Cost vs profit balance' },
  ];

  return (
    <div className="space-y-7">
      {/* Lively Warm Soil-to-Leaf Welcome Banner (Zero Overlap!) */}
      <section className="relative rounded-2xl overflow-hidden bg-[#261810] text-white border border-[#3B261A]">
        <SafeImage
          src={IMAGES.hero}
          alt="Karnataka paddy fields"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          fallbackLabel={district.name}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#261810]/95 via-[#261810]/80 to-[#1B5E3A]/65"
          aria-hidden="true"
        />
        <div className="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#F0CB4E]">
              {language === 'kn' ? district.nameKn : district.name} · {district.region} ·{' '}
              {activePlan.season}
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {language === 'kn'
                ? `ನಮಸ್ಕಾರ, ${profile.name}`
                : `Welcome back, ${profile.name}`}
            </h1>
            <p className="mt-1.5 text-sm text-white/80">
              {activePlan.cropName} · <span className="tabular-nums">{progressPct}%</span> plan progress ·{' '}
              {weather?.conditionLabel ?? 'Fetching weather...'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="district-select" className="sr-only">
              Select Karnataka District
            </label>
            <select
              id="district-select"
              value={profile.districtId}
              onChange={(e) => onChangeDistrict(e.target.value)}
              className="h-10 px-3 text-sm rounded-lg border border-white/25 bg-[#1B120D]/80 text-white"
            >
              {DISTRICTS.map((item) => (
                <option key={item.id} value={item.id} className="text-[#17211B] bg-white">
                  {language === 'kn' ? `${item.nameKn} (${item.name})` : item.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => void loadWeather()}
              aria-label="Refresh weather"
              className="h-10 w-10 flex items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingWeather ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              aria-label="Open profile and settings"
              className="h-10 w-10 flex items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => onNavigate('market')}
        aria-label={`Market and scheme updates. ${tickerMessage} Open market.`}
        className="group flex w-full items-center gap-3 overflow-hidden rounded-xl border border-red-300 dark:border-red-900/70 bg-red-50 dark:bg-[#271313] px-3 py-3 text-left transition-colors hover:bg-red-100 dark:hover:bg-[#321818]"
      >
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#C53030] px-2.5 py-1.5 text-[10px] font-bold tracking-wide text-white">
          <TriangleAlert className="h-3.5 w-3.5" />
          MARKET &amp; SCHEME UPDATES
        </span>
        <span className="min-w-0 flex-1 overflow-hidden text-xs font-semibold text-red-800 dark:text-red-200" aria-hidden="true">
          <span className="farm-alert-ticker-track">
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="farm-alert-ticker-group"
                aria-hidden={copy === 1}
              >
                <span>{marketAlert}</span>
                <span aria-hidden="true">•</span>
                <span>{schemeAlert}</span>
                <span aria-hidden="true">•</span>
              </span>
            ))}
          </span>
        </span>
        <span className="shrink-0 text-xs font-bold text-red-700 dark:text-red-300">
          View →
        </span>
      </button>

      {/* Balanced Colorful 4-column Summary KPIs (Clickable!) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="p-5 text-left rounded-xl border border-[#C7DFCB] dark:border-[#24432D] bg-[#EAF5EC] dark:bg-[#15281C] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <p className="text-xs font-medium text-[#2A5E3B] dark:text-[#7CD6A0]">Active crop</p>
          <p className="mt-1.5 font-display text-xl font-bold text-[#143D23] dark:text-[#ECF5EE] truncate">
            {activePlan.cropName.split(' (')[0]}
          </p>
          <p className="mt-1 text-xs text-[#2A5E3B] dark:text-[#8AD9A9] tabular-nums">
            {activePlan.acreage} acres · Open plan
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('weather')}
          className="p-5 text-left rounded-xl border border-[#C7DCEF] dark:border-[#213B56] bg-[#EBF3FC] dark:bg-[#142333] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <p className="text-xs font-medium text-[#1E4F7A] dark:text-[#7CC0F2]">
            Weather ({weather?.source === 'live' ? 'Live' : 'Fallback'})
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#153959] dark:text-[#DCEEFF]">
            {loadingWeather || !weather ? '—' : `${weather.temperature}°C`}
          </p>
          <p className="mt-1 text-xs text-[#285A87] dark:text-[#96C7EE] truncate">
            {district.name} · Open full sky
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="p-5 text-left rounded-xl border border-[#EDD79A] dark:border-[#53421A] bg-[#FFF5D9] dark:bg-[#2A220F] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <p className="text-xs font-medium text-[#8C5B00] dark:text-[#F0CB4E]">Plan progress</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#5C3B00] dark:text-[#FFF0BD]">
            {progressPct}%
          </p>
          <p className="mt-1 text-xs text-[#8C5B00] dark:text-[#E5C14D] tabular-nums">
            {completedTasks} of {activePlan.tasks.length} tasks done
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('journal')}
          className="p-5 text-left rounded-xl border border-[#DFD1EC] dark:border-[#3D2C52] bg-[#F4EEFA] dark:bg-[#22192E] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <p className="text-xs font-medium text-[#5A3E8F] dark:text-[#C5AEF2]">Journal spend</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#38235D] dark:text-[#EFE8FA]">
            ₹{totalLoggedSpend.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-[#5A3E8F] dark:text-[#C5AEF2] tabular-nums">
            {journal.length} entries saved
          </p>
        </button>
      </div>

      {/* Continue Active Plan & Start New Farming Plan Bar (from original UI!) */}
      <div className="grid sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={() => onNavigate('plan')}
          className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-gradient-to-r from-[#1B5E3A] to-[#2B7B4D] text-white hover:brightness-105 shadow-sm transition-all cursor-pointer text-left"
        >
          <div className="min-w-0">
            <p className="text-xs text-[#BCEFD0] font-medium">
              {language === 'kn' ? 'ಸಕ್ರಿಯ ಯೋಜನೆ ಮುಂದುವರಿಸಿ' : 'Ongoing plan'} · {progressPct}% done
            </p>
            <p className="text-base font-bold truncate">
              {language === 'kn' ? 'ಮುಂದುವರಿಸಿ: ' : 'Continue '}
              {activePlan.cropName.split(' (')[0]}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>

        <button
          type="button"
          onClick={onStartNewPlan}
          className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-gradient-to-r from-[#E8C547] to-[#F2B830] text-[#261810] hover:brightness-105 shadow-sm transition-all cursor-pointer text-left"
        >
          <div className="min-w-0">
            <p className="text-xs text-[#5E3E00] font-semibold">
              Vegetables · Fruits · Cereals · Flowers
            </p>
            <p className="text-base font-bold truncate">
              {language === 'kn' ? 'ಹೊಸ ಕೃಷಿ ಯೋಜನೆ ಪ್ರಾರಂಭಿಸಿ' : 'Start New Farming Plan'}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>
      </div>

      {/* Balanced 10-card Farming Ecosystem Grid (Mithra is now a floating interactive avatar!) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
            Farming Ecosystem
          </h2>
          <span className="text-xs text-[#55635A] dark:text-[#9AA89E]">
            Tap Mithra avatar in the corner for instant help
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ecosystemShortcuts.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="group text-left rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-4 hover:border-[#1B5E3A] dark:hover:border-[#49B178] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 cursor-pointer"
            >
              <FeatureAvatar view={item.view} />
              <div className="min-w-0 flex-1">
                <p className="text-base font-bold text-[#17211B] dark:text-[#ECF1EE] truncate group-hover:text-[#1B5E3A] dark:group-hover:text-[#66D195] transition-colors">
                  {item.label}
                </p>
                <p className="text-xs text-[#55635A] dark:text-[#9AA89E] truncate mt-0.5">
                  {item.hint}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#9AA89E] group-hover:text-[#1B5E3A] dark:group-hover:text-[#66D195] group-hover:translate-x-1 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Animated Mobile-Style Weather + Next Task Split */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <section
          className={`lg:col-span-7 relative rounded-2xl overflow-hidden bg-gradient-to-br ${getSkyGradient(
            weather?.mood ?? 'sunny'
          )} text-white p-6 flex flex-col justify-between gap-5 shadow-md`}
        >
          <WeatherBackdropEffects mood={weather?.mood ?? 'sunny'} />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-white/85">
                {weather?.source === 'live'
                  ? weather.currentObservation
                    ? `METAR observation · ${weather.currentObservation.station} · ${weather.currentObservation.distanceKm} km`
                    : `Open-Meteo model estimate · ${district.name}`
                  : `Offline estimate · ${district.name}`}
              </p>
              <div className="mt-1 flex items-end gap-3">
                <span className="font-display text-5xl font-bold tracking-tight tabular-nums leading-none">
                  {weather ? `${weather.temperature}°` : '—'}
                </span>
                <div className="pb-1">
                  <p className="text-base font-semibold leading-tight">
                    {weather?.conditionLabel ?? 'Loading...'}
                  </p>
                  {weather && (
                    <p className="text-xs text-white/80 tabular-nums">
                      Feels {weather.feelsLike}° · Wind {weather.windSpeed} km/h
                    </p>
                  )}
                </div>
              </div>
            </div>
            <WeatherHeroGraphic mood={weather?.mood ?? 'sunny'} compact />
          </div>

          {weather && (
            <div className="relative z-10 space-y-4">
              <div className="grid grid-cols-4 gap-2 rounded-xl bg-black/15 backdrop-blur-sm border border-white/15 px-3 py-2.5 text-xs">
                <div className="flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-[#FDE08D] shrink-0" />
                  <span className="font-mono tabular-nums">{weather.feelsLike}°C</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-[#9BE0FF] shrink-0" />
                  <span className="font-mono tabular-nums">{weather.humidity}%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5 text-white/85 shrink-0" />
                  <span className="font-mono tabular-nums">{weather.windSpeed} km/h</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CloudRain className="w-3.5 h-3.5 text-[#9BE0FF] shrink-0" />
                  <span className="font-mono tabular-nums">{weather.precipitation} mm</span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {weather.forecast.slice(0, 5).map((day) => (
                  <div
                    key={day.day}
                    className="text-center py-2.5 px-1 rounded-xl bg-white/12 backdrop-blur-sm border border-white/15"
                  >
                    <p className="text-[11px] font-medium text-white/90">{day.day}</p>
                    <div className="my-1 flex justify-center">
                      <WeatherMiniGlyph mood={day.mood} className="w-6 h-6" />
                    </div>
                    <p className="font-mono text-xs font-semibold tabular-nums">
                      {day.high}°/{day.low}°
                    </p>
                    <p className="text-[10px] font-mono tabular-nums text-[#C4ECFF]">
                      {day.rainChance}%
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={toggleSpeakWeather}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/20 hover:bg-white/30 border border-white/25 transition-colors cursor-pointer"
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>
                    {isSpeaking
                      ? language === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop'
                      : language === 'kn' ? 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ' : 'Listen'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('weather')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-white text-[#143752] hover:bg-white/90 transition-colors cursor-pointer"
                >
                  <span>{language === 'kn' ? 'ಪೂರ್ಣ ಹವಾಮಾನ ನೋಡಿ' : 'Full Weather & Farm Advice'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 border border-[#DCE2DA] dark:border-[#24302A] rounded-2xl bg-gradient-to-br from-[#FBFDF9] to-[#EEF6EF] dark:from-[#131C17] dark:to-[#16241C] p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#9A6500] dark:text-[#F0CB4E]">
                  Next priority task · {nextTask ? nextTask.stage : 'Complete'}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                  {nextTask ? nextTask.title : 'All planned tasks completed'}
                </h3>
                <p className="mt-2 text-xs text-[#55635A] dark:text-[#9AA89E]">
                  {nextTask ? `Scheduled for ${nextTask.dueLabel} · ${district.soilType}` : 'Add more tasks inside Farm Plan'}
                </p>
              </div>
              <CropGrowthGraphic progressPct={progressPct} />
            </div>

            <div className="mt-5 h-2.5 w-full rounded-full bg-[#DCE9DE] dark:bg-[#233029] overflow-hidden">
              <div
                className="h-full bg-[#1B5E3A] dark:bg-[#49B178] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#55635A] dark:text-[#9AA89E] tabular-nums">
              {completedTasks} of {activePlan.tasks.length} steps complete ({progressPct}%)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('plan')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors cursor-pointer"
            >
              <span>Continue Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('journal')}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] hover:bg-[#EEF1EC] dark:hover:bg-[#1A241E] transition-colors cursor-pointer"
            >
              Log field entry
            </button>
          </div>
        </section>
      </div>

      {/* Mandi Highlights */}
      <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DCE2DA] dark:border-[#24302A] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Market highlights (₹ / quintal)
            </h2>
            <p className="text-xs text-[#B45309] dark:text-[#E59C47]">
              {marketSource}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('market')}
            className="text-xs font-semibold text-[#1B5E3A] dark:text-[#57C287] hover:underline cursor-pointer"
          >
            View all markets →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E7ECE6] dark:border-[#222D27] text-xs text-[#55635A] dark:text-[#9AA89E]">
                <th className="text-left font-medium px-6 py-3">Commodity</th>
                <th className="text-left font-medium px-4 py-3">Market</th>
                <th className="text-right font-medium px-4 py-3">Modal (₹)</th>
                <th className="text-right font-medium px-6 py-3">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1EC] dark:divide-[#1F2A24]">
              {marketRows.slice(0, 4).map((row) => (
                <tr key={row.id} className="hover:bg-[#F9FAF8] dark:hover:bg-[#17201B]">
                  <td className="px-6 py-3 font-medium text-[#17211B] dark:text-[#ECF1EE]">
                    {row.commodity}
                  </td>
                  <td className="px-4 py-3 text-[#55635A] dark:text-[#9AA89E]">
                    {row.market}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums">
                    ₹{row.modalPrice.toLocaleString('en-IN')}
                  </td>
                  <td
                    className={`px-6 py-3 text-right font-mono tabular-nums ${
                      row.changePct === undefined
                        ? 'text-[#55635A] dark:text-[#9AA89E]'
                        : row.changePct >= 0
                        ? 'text-[#1B5E3A] dark:text-[#57C287]'
                        : 'text-[#B91C1C] dark:text-[#F07171]'
                    }`}
                  >
                    {row.changePct === undefined
                      ? '—'
                      : `${row.changePct >= 0 ? '+' : ''}${row.changePct.toFixed(1)}%`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
