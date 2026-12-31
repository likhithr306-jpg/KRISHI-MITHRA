import type {
  DistrictInfo,
  HourlyForecastItem,
  Language,
  WeatherMood,
  WeatherObservation,
  WeatherSnapshot,
} from '../types';

export function weatherCodeLabel(code: number, language: Language = 'en'): string {
  if (language === 'kn') {
    if (code === 0) return 'ಸ್ಪಷ್ಟ ಆಕಾಶ';
    if (code === 1) return 'ಮುಖ್ಯವಾಗಿ ಸ್ಪಷ್ಟ';
    if (code === 2) return 'ಭಾಗಶಃ ಮೋಡ';
    if (code === 3) return 'ಮೋಡ ಕವಿದ ಆಕಾಶ';
    if (code <= 48) return 'ಮುಂಜಾನೆ ಮಂಜು';
    if (code <= 67) return 'ಸಣ್ಣ ಮಳೆ';
    if (code <= 82) return 'ಮಳೆ ಸಿಂಚನ';
    if (code <= 99) return 'ಗುಡುಗು ಸಹಿತ ಮಳೆ';
    return 'ಬದಲಾಗುವ ಹವಾಮಾನ';
  }
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code <= 48) return 'Morning mist';
  if (code <= 67) return 'Light to moderate rain';
  if (code <= 82) return 'Rain showers';
  if (code <= 99) return 'Thunderstorm risk';
  return 'Variable conditions';
}

export function codeToMood(code: number, isDay = true): WeatherMood {
  if (code >= 95) return 'storm';
  if ((code >= 51 && code <= 82) || (code >= 85 && code <= 86)) return 'rain';
  if (code >= 45 && code <= 48) return 'mist';
  if (!isDay && code <= 3) return 'night';
  if (code >= 2 && code <= 3) return 'cloudy';
  return isDay ? 'sunny' : 'night';
}

export function applyWeatherObservation(
  weather: WeatherSnapshot,
  observation: WeatherObservation,
  language: Language
): WeatherSnapshot {
  return {
    ...weather,
    temperature: observation.temperatureC ?? weather.temperature,
    weatherCode: observation.weatherCode,
    mood: codeToMood(observation.weatherCode, weather.isDay),
    conditionLabel: weatherCodeLabel(observation.weatherCode, language),
    currentObservation: observation,
  };
}

export function formatHourLabel(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleTimeString('en-IN', { hour: 'numeric', hour12: true }).toUpperCase();
}

export function formatClockLabel(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
}

export function getSkyGradient(mood: WeatherMood): string {
  switch (mood) {
    case 'sunny':
      return 'from-[#0D62A8] via-[#1C84C6] to-[#F2B341]';
    case 'cloudy':
      return 'from-[#2A4A6B] via-[#456D8C] to-[#7B9BB0]';
    case 'rain':
      return 'from-[#162C42] via-[#224461] to-[#325E7D]';
    case 'storm':
      return 'from-[#121B28] via-[#1F2C40] to-[#363D5E]';
    case 'mist':
      return 'from-[#3A4F59] via-[#5A737C] to-[#8EA5AB]';
    case 'night':
      return 'from-[#0C1428] via-[#162447] to-[#273B66]';
  }
}

export function fallbackWeather(districtName: string): WeatherSnapshot {
  const nowHour = new Date().getHours();
  const hourly: HourlyForecastItem[] = Array.from({ length: 12 }, (_, idx) => {
    const hr = (nowHour + idx) % 24;
    const isDay = hr >= 6 && hr < 19;
    const tempWave = Math.round(23 + Math.sin(((hr - 7) / 24) * Math.PI * 2) * 5.5);
    const rainChance = idx === 4 || idx === 5 ? 35 : idx === 6 ? 25 : 10;
    const weatherCode = rainChance >= 30 ? 61 : idx % 3 === 0 ? 2 : 0;
    return {
      timeLabel: idx === 0 ? 'NOW' : `${hr % 12 || 12} ${hr < 12 ? 'AM' : 'PM'}`,
      temp: tempWave,
      rainChance,
      weatherCode,
      mood: codeToMood(weatherCode, isDay),
    };
  });

  return {
    temperature: 27,
    feelsLike: 29,
    humidity: 64,
    windSpeed: 12,
    precipitation: 0,
    weatherCode: 1,
    isDay: nowHour >= 6 && nowHour < 19,
    mood: codeToMood(1, nowHour >= 6 && nowHour < 19),
    uvIndex: 6,
    sunrise: '06:42 AM',
    sunset: '06:11 PM',
    conditionLabel: `Fallback estimate · ${districtName}`,
    updatedAt: 'Offline sample',
    source: 'fallback',
    hourly,
    forecast: [
      { day: 'Today', high: 30, low: 19, rainChance: 15, weatherCode: 1, mood: 'cloudy' },
      { day: 'Thu', high: 31, low: 20, rainChance: 10, weatherCode: 0, mood: 'sunny' },
      { day: 'Fri', high: 28, low: 19, rainChance: 55, weatherCode: 61, mood: 'rain' },
      { day: 'Sat', high: 27, low: 18, rainChance: 70, weatherCode: 80, mood: 'rain' },
      { day: 'Sun', high: 29, low: 19, rainChance: 20, weatherCode: 2, mood: 'cloudy' },
      { day: 'Mon', high: 30, low: 20, rainChance: 5, weatherCode: 0, mood: 'sunny' },
      { day: 'Tue', high: 31, low: 20, rainChance: 10, weatherCode: 0, mood: 'sunny' },
    ],
  };
}

export function applyPreviewMood(base: WeatherSnapshot, mood: WeatherMood): WeatherSnapshot {
  if (mood === 'sunny') {
    return {
      ...base,
      mood: 'sunny',
      weatherCode: 0,
      isDay: true,
      temperature: 31,
      feelsLike: 33,
      humidity: 46,
      windSpeed: 9,
      precipitation: 0,
      uvIndex: 8,
      conditionLabel: 'Bright sunny sky (Preview)',
    };
  }
  if (mood === 'rain') {
    return {
      ...base,
      mood: 'rain',
      weatherCode: 63,
      isDay: true,
      temperature: 23,
      feelsLike: 24,
      humidity: 88,
      windSpeed: 19,
      precipitation: 4.8,
      uvIndex: 2,
      conditionLabel: 'Steady rain showers (Preview)',
    };
  }
  if (mood === 'storm') {
    return {
      ...base,
      mood: 'storm',
      weatherCode: 95,
      isDay: true,
      temperature: 22,
      feelsLike: 23,
      humidity: 92,
      windSpeed: 31,
      precipitation: 11.2,
      uvIndex: 1,
      conditionLabel: 'Thunderstorm alert (Preview)',
    };
  }
  if (mood === 'night') {
    return {
      ...base,
      mood: 'night',
      weatherCode: 0,
      isDay: false,
      temperature: 20,
      feelsLike: 20,
      humidity: 72,
      windSpeed: 7,
      precipitation: 0,
      uvIndex: 0,
      conditionLabel: 'Calm clear night (Preview)',
    };
  }
  return base;
}

export async function fetchLiveWeather(
  district: DistrictInfo,
  language: Language = 'en',
  coordinates?: { latitude: number; longitude: number; name: string }
): Promise<WeatherSnapshot> {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${coordinates?.latitude ?? district.lat}&longitude=${coordinates?.longitude ?? district.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m` +
      `&hourly=temperature_2m,precipitation_probability,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max` +
      `&timezone=Asia%2FKolkata&forecast_days=7`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Weather fetch failed');
    }
    const data = await response.json();
    const isDay = Number(data.current?.is_day ?? 1) === 1;
    const currentCode = Number(data.current?.weather_code ?? 1);
    const dayFormatter = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });

    const nowMs = Date.now();
    const hourlyTimes: string[] = data.hourly?.time ?? [];
    let startIdx = hourlyTimes.findIndex((iso) => new Date(iso).getTime() >= nowMs - 30 * 60 * 1000);
    if (startIdx < 0) startIdx = 0;

    const hourly: HourlyForecastItem[] = hourlyTimes.slice(startIdx, startIdx + 12).map((iso, i) => {
      const idx = startIdx + i;
      const code = Number(data.hourly?.weather_code?.[idx] ?? currentCode);
      const hr = new Date(iso).getHours();
      const hourIsDay = hr >= 6 && hr < 19;
      return {
        timeLabel: i === 0 ? 'NOW' : formatHourLabel(iso),
        temp: Math.round(data.hourly?.temperature_2m?.[idx] ?? data.current?.temperature_2m ?? 26),
        rainChance: Math.round(data.hourly?.precipitation_probability?.[idx] ?? 0),
        weatherCode: code,
        mood: codeToMood(code, hourIsDay),
      };
    });

    const forecast = (data.daily?.time ?? []).slice(0, 7).map((iso: string, idx: number) => {
      const code = Number(data.daily?.weather_code?.[idx] ?? 1);
      return {
        day: idx === 0 ? 'Today' : dayFormatter.format(new Date(`${iso}T12:00:00`)),
        high: Math.round(data.daily?.temperature_2m_max?.[idx] ?? 0),
        low: Math.round(data.daily?.temperature_2m_min?.[idx] ?? 0),
        rainChance: Math.round(data.daily?.precipitation_probability_max?.[idx] ?? 0),
        weatherCode: code,
        mood: codeToMood(code, true),
      };
    });

    return {
      temperature: Math.round(data.current?.temperature_2m ?? 0),
      feelsLike: Math.round(data.current?.apparent_temperature ?? 0),
      humidity: Math.round(data.current?.relative_humidity_2m ?? 0),
      windSpeed: Math.round(data.current?.wind_speed_10m ?? 0),
      precipitation: Number((data.current?.precipitation ?? 0).toFixed(1)),
      weatherCode: currentCode,
      isDay,
      mood: codeToMood(currentCode, isDay),
      uvIndex: Math.round(data.daily?.uv_index_max?.[0] ?? 5),
      sunrise: data.daily?.sunrise?.[0] ? formatClockLabel(data.daily.sunrise[0]) : '06:40 AM',
      sunset: data.daily?.sunset?.[0] ? formatClockLabel(data.daily.sunset[0]) : '06:10 PM',
      conditionLabel: weatherCodeLabel(currentCode, language),
      updatedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      source: 'live',
      hourly,
      forecast,
    };
  } catch {
    return fallbackWeather(coordinates?.name ?? district.name);
  }
}

export interface FarmActionCue {
  id: 'spray' | 'irrigate' | 'dry' | 'field';
  title: string;
  verdict: string;
  reason: string;
  status: 'good' | 'caution' | 'avoid';
}

export function buildFarmActionCues(weather: WeatherSnapshot, language: Language): FarmActionCue[] {
  const isKn = language === 'kn';
  const todayRain = weather.forecast[0]?.rainChance ?? 0;
  const wetNow = weather.precipitation > 0.2 || todayRain >= 50 || weather.mood === 'rain' || weather.mood === 'storm';
  const windy = weather.windSpeed >= 18;
  const hot = weather.temperature >= 33;

  return [
    {
      id: 'spray',
      title: isKn ? 'ಔಷಧಿ ಸಿಂಪಡಣೆ' : 'Spraying',
      verdict:
        wetNow || weather.mood === 'storm'
          ? isKn ? 'ಬೇಡ — ಮಳೆ' : 'Avoid today'
          : windy
            ? isKn ? 'ಎಚ್ಚರಿಕೆ — ಗಾಳಿ' : 'Wait for calm'
            : isKn ? 'ಸೂಕ್ತ ಸಮಯ' : 'Safe now',
      reason: wetNow
        ? isKn ? 'ಮಳೆಯಿಂದ ಔಷಧಿ ತೊಳೆದು ಹೋಗಬಹುದು' : 'Rain can wash away spray'
        : windy
          ? isKn ? `ಗಾಳಿ ವೇಗ ${weather.windSpeed} km/h ಇದೆ` : `Wind is ${weather.windSpeed} km/h`
          : isKn ? 'ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ಸಿಂಪಡಿಸಿ' : 'Best in morning or dusk',
      status: wetNow ? 'avoid' : windy ? 'caution' : 'good',
    },
    {
      id: 'irrigate',
      title: isKn ? 'ನೀರಾವರಿ' : 'Irrigation',
      verdict: wetNow
        ? isKn ? 'ನೀರು ನಿಲ್ಲಿಸಿ' : 'Skip watering'
        : todayRain >= 30
          ? isKn ? 'ಸ್ವಲ್ಪ ನೀರು' : 'Light water'
          : isKn ? 'ನೀರು ಕೊಡಿ' : 'Water today',
      reason: wetNow
        ? isKn ? `ಮಳೆ ಸಾಧ್ಯತೆ ${todayRain}%` : `${todayRain}% rain expected`
        : isKn ? 'ಬೇರುಗಳ ಬಳಿ ತೇವಾಂಶ ಕಾಯ್ದುಕೊಳ್ಳಿ' : 'Keep root zone moist',
      status: wetNow ? 'caution' : 'good',
    },
    {
      id: 'dry',
      title: isKn ? 'ಕೊಯ್ಲು / ಒಣಗಿಸುವಿಕೆ' : 'Sun Drying',
      verdict: wetNow
        ? isKn ? 'ಧಾನ್ಯ ಮುಚ್ಚಿ' : 'Cover grain'
        : weather.humidity > 80
          ? isKn ? 'ಹೆಚ್ಚು ತೇವಾಂಶ' : 'Humid air'
          : isKn ? 'ಒಣಗಿಸಲು ಉತ್ತಮ' : 'Good to dry',
      reason: wetNow
        ? isKn ? 'ಧಾನ್ಯಕ್ಕೆ ತೇವ ತಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ' : 'Keep harvested sacks covered'
        : isKn ? `ತೇವಾಂಶ ${weather.humidity}%` : `Humidity is ${weather.humidity}%`,
      status: wetNow ? 'avoid' : weather.humidity > 80 ? 'caution' : 'good',
    },
    {
      id: 'field',
      title: isKn ? 'ಹೊಲದ ಕೆಲಸ' : 'Field Work',
      verdict:
        weather.mood === 'storm'
          ? isKn ? 'ಮನೆಯೊಳಗೆ ಇರಿ' : 'Stay indoors'
          : hot
            ? isKn ? 'ಮಧ್ಯಾಹ್ನ ವಿಶ್ರಾಂತಿ' : 'Rest midday'
            : isKn ? 'ಕೆಲಸಕ್ಕೆ ಉತ್ತಮ' : 'Comfortable',
      reason:
        weather.mood === 'storm'
          ? isKn ? 'ಗುಡುಗು-ಮಿಂಚಿನ ಎಚ್ಚರಿಕೆ' : 'Lightning risk outside'
          : hot
            ? isKn ? 'ಬೆಳಿಗ್ಗೆ ಬೇಗ ಕೆಲಸ ಮಾಡಿ' : 'Work early & drink water'
            : isKn ? `ಅನುಭವ ${weather.feelsLike}°C` : `Feels like ${weather.feelsLike}°C`,
      status: weather.mood === 'storm' ? 'avoid' : hot ? 'caution' : 'good',
    },
  ];
}

export function buildWeatherSpeechText(
  districtName: string,
  weather: WeatherSnapshot,
  language: Language
): string {
  const rain = weather.forecast[0]?.rainChance ?? 0;
  if (language === 'kn') {
    return `${districtName} ಜಿಲ್ಲೆಯಲ್ಲಿ ಈಗ ತಾಪಮಾನ ${weather.temperature} ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್ ಇದೆ. ಹವಾಮಾನ: ${weather.conditionLabel}. ತೇವಾಂಶ ${weather.humidity} ಶೇಕಡಾ, ಗಾಳಿ ವೇಗ ಗಂಟೆಗೆ ${weather.windSpeed} ಕಿಲೋಮೀಟರ್, ಮತ್ತು ಮಳೆ ಸಾಧ್ಯತೆ ${rain} ಶೇಕಡಾ ಇದೆ.`;
  }
  if (language === 'hi') {
    return `${districtName} में अभी तापमान ${weather.temperature} डिग्री है। मौसम ${weather.conditionLabel}, नमी ${weather.humidity} प्रतिशत, हवा ${weather.windSpeed} किलोमीटर प्रति घंटा और बारिश की संभावना ${rain} प्रतिशत है।`;
  }
  return `In ${districtName}, it is currently ${weather.temperature} degrees Celsius with ${weather.conditionLabel}. Humidity is ${weather.humidity} percent, wind speed is ${weather.windSpeed} kilometers per hour, and today's rain chance is ${rain} percent.`;
}
