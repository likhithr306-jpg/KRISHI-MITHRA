const MAX_OBSERVATION_AGE_SECONDS = 60 * 60;
const MAX_STATION_DISTANCE_KM = 100;
const WEATHER_CODES_BY_COVER = {
  CLR: 0,
  SKC: 0,
  NCD: 0,
  NSC: 0,
  FEW: 1,
  SCT: 2,
  BKN: 3,
  OVC: 3,
  VV: 3,
};

const distanceKm = (lat1, lon1, lat2, lon2) => {
  const toRadians = (degrees) => degrees * Math.PI / 180;
  const latitudeDelta = toRadians(lat2 - lat1);
  const longitudeDelta = toRadians(lon2 - lon1);
  const haversine = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2))
      * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
};

function findNearestWeatherObservation(observations, coordinates, now = Date.now()) {
  if (!Array.isArray(observations)) return null;

  let nearest = null;
  for (const observation of observations) {
    if (!observation || typeof observation !== "object") continue;

    const lat = Number(observation.lat);
    const lon = Number(observation.lon);
    const observationTime = Number(observation.obsTime);
    const weatherCode = WEATHER_CODES_BY_COVER[String(observation.cover || "").toUpperCase()];
    const ageSeconds = now / 1000 - observationTime;
    if (!Number.isFinite(lat) || !Number.isFinite(lon)
      || !Number.isFinite(observationTime)
      || ageSeconds < -300
      || ageSeconds > MAX_OBSERVATION_AGE_SECONDS
      || weatherCode === undefined) {
      continue;
    }

    const distance = distanceKm(coordinates.lat, coordinates.lon, lat, lon);
    if (distance > MAX_STATION_DISTANCE_KM) continue;
    if (!nearest || distance < nearest.distanceKm) {
      nearest = {
        weatherCode,
        station: observation.name || observation.icaoId,
        stationId: observation.icaoId,
        distanceKm: Math.round(distance),
        observedAt: new Date(observationTime * 1000).toISOString(),
        temperatureC: Number.isFinite(observation.temp) ? observation.temp : null,
      };
    }
  }

  return nearest;
}

module.exports = { findNearestWeatherObservation };
