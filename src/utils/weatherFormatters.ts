import type {
  DayGroup,
  ForecastItemDTO,
  NearbyCity,
  TempUnit,
  WindUnit,
} from "../types";

const pad = (value: number): string => String(value).padStart(2, "0");

const shifted = (unixSeconds: number, timezoneOffset: number): Date =>
  new Date((unixSeconds + timezoneOffset) * 1000);

export function formatCityTime(
  unixSeconds: number,
  timezoneOffset: number,
): string {
  const date = shifted(unixSeconds, timezoneOffset);
  return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
}

export function formatCityDate(
  unixSeconds: number,
  timezoneOffset: number,
  options: Intl.DateTimeFormatOptions,
): string {
  return shifted(unixSeconds, timezoneOffset).toLocaleDateString("uk-UA", {
    ...options,
    timeZone: "UTC",
  });
}

export function dayKey(unixSeconds: number, timezoneOffset: number): string {
  return shifted(unixSeconds, timezoneOffset).toISOString().slice(0, 10);
}

export function formatDayDuration(sunrise: number, sunset: number): string {
  const totalMinutes = Math.max(0, Math.round((sunset - sunrise) / 60));
  return `${pad(Math.floor(totalMinutes / 60))}:${pad(totalMinutes % 60)} год`;
}

const COMPASS = ["Пн", "Пн-Сх", "Сх", "Пд-Сх", "Пд", "Пд-Зх", "Зх", "Пн-Зх"];

export function degToCompass(deg: number): string {
  return COMPASS[Math.round(deg / 45) % 8];
}

export function formatWind(
  speedMs: number,
  deg: number,
  unit: WindUnit = "kmh",
): string {
  const value =
    unit === "ms" ? Math.round(speedMs * 10) / 10 : Math.round(speedMs * 3.6);
  const label = unit === "ms" ? "м/с" : "км/год";
  return `${value} ${label} ${degToCompass(deg)}`;
}

export function convertTemp(value: number, unit: TempUnit = "c"): number {
  return unit === "f" ? (value * 9) / 5 + 32 : value;
}

export function formatTemp(value: number, unit: TempUnit = "c"): string {
  return `${Math.round(convertTemp(value, unit))}°`;
}

export function formatTempUnit(value: number, unit: TempUnit = "c"): string {
  return `${formatTemp(value, unit)}${unit === "f" ? "F" : "C"}`;
}

export function iconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

const DESCRIPTION_OVERRIDES: Record<string, string> = {
  димка: "легкий дим",
};

export function capitalize(text: string): string {
  const value = DESCRIPTION_OVERRIDES[text.toLowerCase()] ?? text;
  return value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value;
}

export function groupForecastByDay(
  list: ForecastItemDTO[],
  timezone: number,
): DayGroup[] {
  const map = new Map<string, ForecastItemDTO[]>();
  for (const item of list) {
    const key = dayKey(item.dt, timezone);
    const bucket = map.get(key);
    if (bucket) {
      bucket.push(item);
    } else {
      map.set(key, [item]);
    }
  }
  return Array.from(map.entries()).map(([key, items]) => {
    const temps = items.map((item) => item.main.temp);
    const noon = items.reduce((best, item) => {
      const hour = shifted(item.dt, timezone).getUTCHours();
      const bestHour = shifted(best.dt, timezone).getUTCHours();
      return Math.abs(hour - 13) < Math.abs(bestHour - 13) ? item : best;
    }, items[0]);
    return {
      key,
      dt: items[0].dt,
      items,
      min: Math.min(...temps),
      max: Math.max(...temps),
      icon: noon.weather[0]?.icon ?? "01d",
      description: noon.weather[0]?.description ?? "",
    };
  });
}

const toRad = (value: number): number => (value * Math.PI) / 180;

export function distanceKm(
  aLat: number,
  aLon: number,
  bLat: number,
  bLon: number,
): number {
  const dLat = toRad(bLat - aLat);
  const dLon = toRad(bLon - aLon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export function nearestCities(
  cities: NearbyCity[],
  lat: number,
  lon: number,
  count: number,
): NearbyCity[] {
  return cities
    .map((city) => ({ city, distance: distanceKm(lat, lon, city.lat, city.lon) }))
    .filter((entry) => entry.distance > 15)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count)
    .map((entry) => entry.city);
}

export function weatherTheme(main: string, icon: string): string {
  const night = icon.endsWith("n");
  const key = main.toLowerCase();
  if (key === "thunderstorm") return "storm";
  if (key === "rain" || key === "drizzle") return "rain";
  if (key === "snow") return "snow";
  if (key === "clear") return night ? "night" : "clear";
  if (key === "clouds") return night ? "night" : "clouds";
  return night ? "night" : "mist";
}
