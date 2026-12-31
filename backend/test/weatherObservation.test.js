const test = require("node:test");
const assert = require("node:assert/strict");
const { findNearestWeatherObservation } = require("../services/weatherObservation");

const now = Date.parse("2026-12-31T05:40:00.000Z");

test("selects the nearest fresh station and maps few clouds to mainly clear", () => {
  const result = findNearestWeatherObservation([
    {
      icaoId: "VOBL",
      name: "Bengaluru Intl",
      lat: 13.205,
      lon: 77.704,
      obsTime: now / 1000 - 600,
      cover: "FEW",
      temp: 25,
    },
    {
      icaoId: "VOHS",
      name: "Hyderabad Intl",
      lat: 17.233,
      lon: 78.429,
      obsTime: now / 1000 - 300,
      cover: "OVC",
      temp: 27,
    },
  ], { lat: 12.9716, lon: 77.5946 }, now);

  assert.equal(result.stationId, "VOBL");
  assert.equal(result.weatherCode, 1);
  assert.equal(result.temperatureC, 25);
  assert.equal(result.observedAt, "2026-12-31T05:30:00.000Z");
  assert.ok(result.distanceKm < 30);
});

test("ignores stale, distant, and unsupported station observations", () => {
  const result = findNearestWeatherObservation([
    { lat: 13.205, lon: 77.704, obsTime: now / 1000 - 7200, cover: "FEW" },
    { lat: 17.233, lon: 78.429, obsTime: now / 1000 - 300, cover: "OVC" },
    { lat: 13.205, lon: 77.704, obsTime: now / 1000 - 300, cover: "UNKNOWN" },
  ], { lat: 12.9716, lon: 77.5946 }, now);

  assert.equal(result, null);
});
