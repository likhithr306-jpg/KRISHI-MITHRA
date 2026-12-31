import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Droplets,
  Gauge,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  SprayCan,
  Sun,
  Thermometer,
  Volume2,
  VolumeX,
  Wind,
  CloudRain,
  Wheat,
  HardHat,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { DISTRICTS, LANGUAGE_OPTIONS } from '../../data/krishiData';
import type { FarmerProfile, Language, WeatherSnapshot } from '../../types';
import {
  applyPreviewMood,
  buildFarmActionCues,
  buildWeatherSpeechText,
  formatClockLabel,
  getSkyGradient,
} from '../../utils/weather';
import { findNearestDistrict } from '../../utils/location';
import { fetchWeatherWithObservation } from '../../services/weather';
import {
  SunArcGraphic,
  WeatherBackdropEffects,
  WeatherHeroGraphic,
  WeatherMiniGlyph,
} from '../WeatherScene';

interface WeatherViewProps {
  language: Language;
  profile: FarmerProfile;
  isDemo: boolean;
  onChangeDistrict: (districtId: string) => void;
}

type SkyPreviewMode = 'live' | 'sunny' | 'rain' | 'storm';

const PREVIEW_MODES: Array<{ id: SkyPreviewMode; label: string }> = [
  { id: 'live', label: 'Live Sky' },
  { id: 'sunny', label: 'Sunny' },
  { id: 'rain', label: 'Rain' },
  { id: 'storm', label: 'Storm' },
];

interface CurrentLocation {
  latitude: number;
  longitude: number;
  name: string;
}

export default function WeatherView({
  language,
  profile,
  isDemo,
  onChangeDistrict,
}: WeatherViewProps) {
  const district =
    DISTRICTS.find((d) => d.id === profile.districtId) ?? DISTRICTS[0];
  const isKn = language === 'kn';

  const [baseWeather, setBaseWeather] = useState<WeatherSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [skyMode, setSkyMode] = useState<SkyPreviewMode>('live');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<CurrentLocation | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState('');
  const weatherRequestRef = useRef(0);

  const loadWeather = useCallback(async () => {
    const requestId = ++weatherRequestRef.current;
    setLoading(true);
    const coordinates = currentLocation
      ? { ...currentLocation }
      : undefined;
    const data = await fetchWeatherWithObservation(district, language, coordinates);
    if (requestId !== weatherRequestRef.current) return;
    setBaseWeather(data);
    setLoading(false);
  }, [currentLocation, district, language]);

  useEffect(() => {
    void loadWeather();
  }, [loadWeather]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const weather = useMemo(() => {
    if (!baseWeather) return null;
    return !isDemo || skyMode === 'live'
      ? baseWeather
      : applyPreviewMood(baseWeather, skyMode);
  }, [baseWeather, isDemo, skyMode]);

  useEffect(() => {
    if (!isDemo) setSkyMode('live');
  }, [isDemo]);

  const cues = useMemo(() => {
    if (!weather) return [];
    return buildFarmActionCues(weather, language);
  }, [weather, language]);

  const weeklyRange = useMemo(() => {
    if (!weather || weather.forecast.length === 0) return { min: 15, max: 35 };
    const min = Math.min(...weather.forecast.map((d) => d.low));
    const max = Math.max(...weather.forecast.map((d) => d.high));
    return { min, max: Math.max(max, min + 1) };
  }, [weather]);

  const bcp47 = LANGUAGE_OPTIONS.find((opt) => opt.id === language)?.bcp47 ?? 'en-IN';

  const useCurrentLocation = () => {
    setLocationNotice('');
    if (!navigator.geolocation) {
      setLocationNotice(isKn
        ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಪತ್ತೆ ಲಭ್ಯವಿಲ್ಲ.'
        : 'Location detection is not available in this browser.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const matchedDistrict = findNearestDistrict(coords.latitude, coords.longitude);
        const nextLocation: CurrentLocation = {
          latitude: coords.latitude,
          longitude: coords.longitude,
          name: matchedDistrict
            ? isKn
              ? `${matchedDistrict.nameKn} · GPS`
              : `${matchedDistrict.name} · GPS`
            : isKn ? 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳ' : 'Current location',
        };
        if (matchedDistrict) {
          onChangeDistrict(matchedDistrict.id);
          setLocationNotice(isKn
            ? `GPS ಮೂಲಕ ಅಂದಾಜು ಜಿಲ್ಲೆ: ${matchedDistrict.nameKn}.`
            : `GPS matched ${matchedDistrict.name} (approximate); district selection updated.`);
        } else {
          setLocationNotice(isKn
            ? 'ಹವಾಮಾನಕ್ಕೆ GPS ಬಳಸಲಾಗುತ್ತಿದೆ; ಬೆಂಬಲಿತ ಜಿಲ್ಲೆ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ. ಆಯ್ದ ಜಿಲ್ಲೆ ಹಾಗೆಯೇ ಉಳಿದಿದೆ.'
            : 'Weather is using GPS, but no supported district matched; the selected district remains unchanged.');
        }
        setCurrentLocation(nextLocation);
        setSkyMode('live');
        setLocating(false);
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? isKn
            ? 'ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಅನುಮತಿಗಳಲ್ಲಿ ಅನುಮತಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
            : 'Location permission was denied. Allow access in your browser settings and try again.'
          : error.code === error.TIMEOUT
            ? isKn
              ? 'ಸ್ಥಳ ಪತ್ತೆಗೆ ಹೆಚ್ಚು ಸಮಯವಾಯಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
              : 'Location detection timed out. Please try again.'
            : isKn
              ? 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಲಾಗಲಿಲ್ಲ.'
              : 'Your current location could not be detected.';
        setLocationNotice(message);
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const toggleSpeak = () => {
    if (!weather || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      buildWeatherSpeechText(
        isKn ? district.nameKn : district.name,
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

  const mood = weather?.mood ?? 'sunny';
  const skyGradient = getSkyGradient(mood);

  return (
    <div className="space-y-7">
      {/* Dynamic Mobile-Style Animated Sky Hero */}
      <section
        className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${skyGradient} text-white p-6 sm:p-8 shadow-lg transition-all duration-700`}
      >
        <WeatherBackdropEffects mood={mood} />

        <div className="relative z-10 flex flex-col gap-6">
          {/* Top Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="weather-district" className="sr-only">
                Select Karnataka District
              </label>
              <select
                id="weather-district"
                value={profile.districtId}
                onChange={(e) => {
                  setCurrentLocation(null);
                  setLocationNotice('');
                  onChangeDistrict(e.target.value);
                }}
                className="h-10 px-3.5 text-sm font-medium rounded-xl border border-white/30 bg-black/25 backdrop-blur-sm text-white"
              >
                {DISTRICTS.map((item) => (
                  <option key={item.id} value={item.id} className="text-[#17211B] bg-white">
                    {isKn ? `${item.nameKn} (${item.name})` : item.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={useCurrentLocation}
                disabled={locating}
                className="h-10 inline-flex items-center gap-2 px-3.5 text-sm font-medium rounded-xl border border-white/30 bg-white/15 hover:bg-white/25 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {locating
                    ? isKn ? 'ಸ್ಥಳ ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ…' : 'Finding location…'
                    : isKn ? 'ನನ್ನ ಸ್ಥಳ ಬಳಸಿ' : 'Use my location'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void loadWeather()}
                aria-label="Refresh live weather"
                className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleSpeak}
              className="h-10 inline-flex items-center gap-2 px-4 text-sm font-semibold rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm transition-colors cursor-pointer"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>
                {isSpeaking
                  ? isKn ? 'ನಿಲ್ಲಿಸಿ' : 'Stop Voice'
                  : isKn ? 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ' : 'Listen Forecast'}
              </span>
            </button>
          </div>
          {locationNotice && (
            <p role="status" className="text-xs text-white/90" aria-live="polite">
              {locationNotice}
            </p>
          )}

          {/* Main Temp + Animated Graphic */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-2">
            <div>
              <p className="text-sm font-medium text-white/90">
                {currentLocation
                  ? currentLocation.name
                  : `${isKn ? district.nameKn : district.name} · ${district.region}`}
              </p>
              <div className="mt-1 flex items-end gap-4">
                <span className="font-display text-6xl sm:text-7xl font-bold tracking-tight tabular-nums leading-none">
                  {weather ? `${weather.temperature}°` : '—'}
                </span>
                <div className="pb-1.5">
                  <p className="text-lg sm:text-xl font-semibold">
                    {weather?.conditionLabel ?? 'Loading...'}
                  </p>
                  {weather && (
                    <p className="text-xs sm:text-sm text-white/85 tabular-nums">
                      Feels {weather.feelsLike}°C · High {weather.forecast[0]?.high ?? '—'}° / Low{' '}
                      {weather.forecast[0]?.low ?? '—'}°
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-3 text-xs text-white/80">
                {isDemo && skyMode !== 'live'
                  ? 'Preview sky mode — switch back to Live Sky for real district weather'
                  : weather?.currentObservation
                    ? `Observed at ${weather.currentObservation.station} · ${weather.currentObservation.distanceKm} km · ${formatClockLabel(weather.currentObservation.observedAt)} · Forecast: Open-Meteo`
                    : weather?.source === 'live'
                      ? `Open-Meteo model estimate · Updated ${weather.updatedAt}`
                      : 'Offline estimate · Check connection for live readings'}
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-end">
              <WeatherHeroGraphic mood={mood} />
            </div>
          </div>

          {/* Interactive Sky Preview Switcher */}
          {isDemo && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/15">
              <span className="inline-flex items-center gap-1 text-xs text-white/80 mr-1">
                <Sparkles className="w-3.5 h-3.5" />
                Sky view:
              </span>
              {PREVIEW_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSkyMode(mode.id)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    skyMode === mode.id
                      ? 'bg-white text-[#1A2F42] shadow-sm'
                      : 'bg-white/12 text-white hover:bg-white/22'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Big Visual Farm Decision Cards (Rural & Semi-Literate Friendly!) */}
      {cues.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              {isKn ? 'ಇಂದಿನ ಕೃಷಿ ಸಲಹೆ (ಒಂದೇ ನೋಟದಲ್ಲಿ)' : 'Today’s Field Advice at a Glance'}
            </h2>
            <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
              {isKn ? 'ಹಸಿರು: ಉತ್ತಮ · ಹಳದಿ: ಎಚ್ಚರಿಕೆ · ಕೆಂಪು: ಬೇಡ' : 'Green: Good · Amber: Caution · Red: Hold'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {cues.map((cue) => {
              const Icon =
                cue.id === 'spray'
                  ? SprayCan
                  : cue.id === 'irrigate'
                    ? Droplets
                    : cue.id === 'dry'
                      ? Wheat
                      : HardHat;
              const StatusIcon = cue.status === 'good' ? ShieldCheck : ShieldAlert;
              const cardTheme =
                cue.status === 'good'
                  ? 'border-[#B9DFC2] bg-[#ECF8EF] dark:border-[#24432D] dark:bg-[#14261B] text-[#154A27] dark:text-[#8BE0AE]'
                  : cue.status === 'avoid'
                    ? 'border-[#F2C3C3] bg-[#FFF0F0] dark:border-[#4D2525] dark:bg-[#291515] text-[#961F1F] dark:text-[#F49393]'
                    : 'border-[#F2DA9C] bg-[#FFF8E6] dark:border-[#4D3D19] dark:bg-[#261E10] text-[#855400] dark:text-[#F0CB4E]';

              return (
                <div
                  key={cue.id}
                  className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-transform hover:-translate-y-0.5 ${cardTheme}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-white/75 dark:bg-black/25 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <StatusIcon className="w-5 h-5 shrink-0" />
                  </div>
                  <div>
                    <p className="text-xs font-medium opacity-85">{cue.title}</p>
                    <p className="mt-0.5 font-display text-lg font-bold leading-tight">
                      {cue.verdict}
                    </p>
                    <p className="mt-1 text-xs opacity-85">{cue.reason}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Hourly Forecast Strip (Scrollable Mobile App Feel) */}
      {weather && weather.hourly.length > 0 && (
        <section className="rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              {isKn ? 'ಮುಂದಿನ 12 ಗಂಟೆಗಳ ಹವಾಮಾನ' : 'Next 12 Hours'}
            </h2>
            <span className="text-xs text-[#55635A] dark:text-[#9AA89E]">
              Temp &amp; rain chance
            </span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-2">
            {weather.hourly.map((slot, idx) => (
              <div
                key={`${slot.timeLabel}-${idx}`}
                className={`min-w-[78px] rounded-xl border p-3 flex flex-col items-center gap-2 shrink-0 transition-transform hover:-translate-y-0.5 ${
                  idx === 0
                    ? 'border-[#1B5E3A] bg-[#EAF5EC] dark:border-[#49B178] dark:bg-[#172C20]'
                    : 'border-[#E6EBE5] dark:border-[#232F28] bg-[#FAFBF9] dark:bg-[#17201B]'
                }`}
              >
                <span className="text-[11px] font-semibold text-[#55635A] dark:text-[#9AA89E] tabular-nums">
                  {slot.timeLabel}
                </span>
                <WeatherMiniGlyph mood={slot.mood} className="w-8 h-8" />
                <span className="font-mono text-sm font-semibold tabular-nums text-[#17211B] dark:text-[#ECF1EE]">
                  {slot.temp}°
                </span>
                <div className="w-full space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-[#DCE6F0] dark:bg-[#233240] overflow-hidden">
                    <div
                      className="h-full bg-[#2B86C5] dark:bg-[#66B8F2] transition-all"
                      style={{ width: `${Math.max(slot.rainChance, 4)}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-center font-mono tabular-nums text-[#1E5288] dark:text-[#7CC0F2]">
                    {slot.rainChance}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7-Day Range Bar + Sunrise Arc & Atmospheric Gauges */}
      {weather && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              {isKn ? '7 ದಿನಗಳ ಮುನ್ಸೂಚನೆ' : '7-Day Temperature Range'}
            </h2>
            <div className="divide-y divide-[#EEF1EC] dark:divide-[#1F2A24]">
              {weather.forecast.map((day) => {
                const span = weeklyRange.max - weeklyRange.min;
                const leftPct = ((day.low - weeklyRange.min) / span) * 100;
                const widthPct = Math.max(12, ((day.high - day.low) / span) * 100);
                return (
                  <div
                    key={day.day}
                    className="py-3 grid grid-cols-[62px_36px_44px_1fr_36px_38px] items-center gap-2 sm:gap-3 text-sm"
                  >
                    <span className="font-medium text-[#17211B] dark:text-[#ECF1EE]">
                      {day.day}
                    </span>
                    <WeatherMiniGlyph mood={day.mood} className="w-7 h-7 mx-auto" />
                    <span className="text-xs font-mono tabular-nums text-[#1E5288] dark:text-[#7CC0F2] text-right">
                      {day.rainChance}%
                    </span>
                    <div className="h-2.5 rounded-full bg-[#ECEFE9] dark:bg-[#222D27] relative overflow-hidden">
                      <div
                        className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#4DA6E8] via-[#F4C44E] to-[#E86D2C]"
                        style={{
                          left: `${leftPct}%`,
                          width: `${Math.min(100 - leftPct, widthPct)}%`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#55635A] dark:text-[#9AA89E] text-right">
                      {day.low}°
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#17211B] dark:text-[#ECF1EE] text-right">
                      {day.high}°
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="lg:col-span-5 space-y-5">
            {/* Sunrise-Sunset Arc Card */}
            <section className="rounded-2xl border border-[#F0D99B] dark:border-[#493D22] bg-gradient-to-br from-[#FFF9E8] to-[#FCEFD2] dark:from-[#261E10] dark:to-[#1C160C] p-5 text-[#4D3405] dark:text-[#FCE29B]">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-sm font-semibold">
                  {isKn ? 'ಸೂರ್ಯೋದಯ ಮತ್ತು ಸೂರ್ಯಾಸ್ತ' : 'Daylight Arc'}
                </h2>
                <Sun className="w-4 h-4 text-[#D98200] dark:text-[#F0CB4E]" />
              </div>
              <SunArcGraphic
                sunrise={weather.sunrise}
                sunset={weather.sunset}
                isDay={weather.isDay}
              />
            </section>

            {/* Visual Meter Tiles */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-[#C6DCF5] dark:border-[#23394D] bg-[#EBF3FC] dark:bg-[#131F2A] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#1E5288] dark:text-[#7BB4EA]">
                  <Droplets className="w-4 h-4" />
                  <span>{isKn ? 'ತೇವಾಂಶ' : 'Humidity'}</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#123357] dark:text-[#DCEEFF]">
                  {weather.humidity}%
                </p>
                <div className="h-2 rounded-full bg-white/70 dark:bg-black/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#2B86C5]"
                    style={{ width: `${Math.min(100, weather.humidity)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#C1E2C9] dark:border-[#22402C] bg-[#EAF5EC] dark:bg-[#132219] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#1B5E3A] dark:text-[#6AD199]">
                  <Wind className="w-4 h-4" />
                  <span>{isKn ? 'ಗಾಳಿ' : 'Wind'}</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#124228] dark:text-[#D5F5E3]">
                  {weather.windSpeed} <span className="text-xs font-normal">km/h</span>
                </p>
                <div className="h-2 rounded-full bg-white/70 dark:bg-black/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#1B5E3A] dark:bg-[#49B178]"
                    style={{ width: `${Math.min(100, (weather.windSpeed / 40) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCCDF0] dark:border-[#392B4A] bg-[#F4EEFA] dark:bg-[#1E1728] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#5B3A82] dark:text-[#BEA0E6]">
                  <Gauge className="w-4 h-4" />
                  <span>{isKn ? 'UV ಸೂಚ್ಯಂಕ' : 'UV Index'}</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#3A2257] dark:text-[#EFE8FA]">
                  {weather.uvIndex}
                </p>
                <div className="h-2 rounded-full bg-white/70 dark:bg-black/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2E9E5B] via-[#F2B729] to-[#D94B2B]"
                    style={{ width: `${Math.min(100, (weather.uvIndex / 11) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#C7DCEF] dark:border-[#213B56] bg-[#EDF5FC] dark:bg-[#142333] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#1E4F7A] dark:text-[#7CC0F2]">
                  {weather.precipitation > 0 ? <CloudRain className="w-4 h-4" /> : <Thermometer className="w-4 h-4" />}
                  <span>{isKn ? 'ಈಗಿನ ಮಳೆ' : 'Rain Now'}</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#153959] dark:text-[#DCEEFF]">
                  {weather.precipitation} <span className="text-xs font-normal">mm</span>
                </p>
                <p className="text-[11px] text-[#35638A] dark:text-[#96C7EE]">
                  {weather.precipitation > 0.2 ? 'Active precipitation' : 'Dry right now'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
