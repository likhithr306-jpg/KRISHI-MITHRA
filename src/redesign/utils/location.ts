import { DISTRICTS } from '../data/krishiData';
import type { DistrictInfo } from '../types';

export function findNearestDistrict(latitude: number, longitude: number): DistrictInfo | null {
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90
    || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    return null;
  }

  const toRadians = (degrees: number) => degrees * Math.PI / 180;
  const nearest = DISTRICTS.reduce<{
    district: DistrictInfo;
    distanceKm: number;
  }>((closest, district) => {
    const lat1 = toRadians(latitude);
    const lat2 = toRadians(district.lat);
    const latitudeDelta = lat2 - lat1;
    const longitudeDelta = toRadians(district.lon - longitude);
    const haversine = Math.sin(latitudeDelta / 2) ** 2
      + Math.cos(lat1) * Math.cos(lat2) * Math.sin(longitudeDelta / 2) ** 2;
    const distanceKm = 6371 * 2 * Math.atan2(
      Math.sqrt(haversine),
      Math.sqrt(1 - haversine)
    );
    return distanceKm < closest.distanceKm ? { district, distanceKm } : closest;
  }, { district: DISTRICTS[0], distanceKm: Infinity });

  return nearest.distanceKm <= 100 ? nearest.district : null;
}
