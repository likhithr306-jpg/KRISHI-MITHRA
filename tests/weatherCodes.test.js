import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyWeatherObservation,
  codeToMood,
  weatherCodeLabel,
} from '../src/redesign/utils/weather.ts';

test('weather code labels distinguish clear, partly cloudy, and overcast conditions', () => {
  assert.equal(weatherCodeLabel(0), 'Clear sky');
  assert.equal(weatherCodeLabel(1), 'Mainly clear');
  assert.equal(weatherCodeLabel(2), 'Partly cloudy');
  assert.equal(weatherCodeLabel(3), 'Overcast');
  assert.equal(weatherCodeLabel(3, 'kn'), 'ಮೋಡ ಕವಿದ ಆಕಾಶ');
});

test('mainly clear and overcast codes use the appropriate daytime sky mood', () => {
  assert.equal(codeToMood(1, true), 'sunny');
  assert.equal(codeToMood(3, true), 'cloudy');
});

test('nearby observations update current conditions without changing the forecast estimate', () => {
  const model = {
    temperature: 26,
    feelsLike: 27,
    humidity: 60,
    windSpeed: 12,
    precipitation: 0,
    weatherCode: 3,
    isDay: true,
    mood: 'cloudy',
    uvIndex: 6,
    sunrise: '06:00 AM',
    sunset: '06:00 PM',
    conditionLabel: 'Overcast',
    updatedAt: '11:25 AM',
    source: 'live',
    hourly: [],
    forecast: [{ day: 'Today', high: 30, low: 20, rainChance: 10, weatherCode: 3, mood: 'cloudy' }],
  };
  const observation = {
    weatherCode: 1,
    station: 'Bengaluru Intl',
    stationId: 'VOBL',
    distanceKm: 27,
    observedAt: '2026-12-31T05:30:00.000Z',
    temperatureC: 25,
    source: 'Aviation Weather Center METAR',
  };

  const result = applyWeatherObservation(model, observation, 'en');

  assert.equal(result.conditionLabel, 'Mainly clear');
  assert.equal(result.mood, 'sunny');
  assert.equal(result.temperature, 25);
  assert.equal(result.forecast[0].weatherCode, 3);
  assert.equal(result.currentObservation?.stationId, 'VOBL');
});
