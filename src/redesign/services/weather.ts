import type { DistrictInfo, Language, WeatherObservation, WeatherSnapshot } from '../types';
import { apiRequest } from './api';
import { applyWeatherObservation, fetchLiveWeather } from '../utils/weather';

export async function fetchWeatherWithObservation(
  district: DistrictInfo,
  language: Language,
  coordinates?: { latitude: number; longitude: number; name: string }
): Promise<WeatherSnapshot> {
  const weather = await fetchLiveWeather(district, language, coordinates);
  if (weather.source !== 'live') return weather;

  const latitude = coordinates?.latitude ?? district.lat;
  const longitude = coordinates?.longitude ?? district.lon;
  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
  });

  try {
    const observation = await apiRequest<WeatherObservation>(
      `/features/weather/observation?${params.toString()}`
    );
    return applyWeatherObservation(weather, observation, language);
  } catch (error) {
    console.warn(
      'Nearby station observation unavailable; displaying the Open-Meteo model estimate.',
      error
    );
    return weather;
  }
}
