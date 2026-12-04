export interface WeatherConditionDTO {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CoordsDTO {
  lat: number;
  lon: number;
}

export interface CurrentWeatherDTO {
  id: number;
  name: string;
  dt: number;
  timezone: number;
  coord: CoordsDTO;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  weather: WeatherConditionDTO[];
}

export interface ForecastItemDTO {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    feels_like: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  weather: WeatherConditionDTO[];
}

export interface ForecastResponseDTO {
  city: {
    id: number;
    name: string;
    country: string;
    timezone: number;
    coord: CoordsDTO;
  };
  list: ForecastItemDTO[];
}

export type WeatherTarget =
  | { kind: "city"; city: string }
  | { kind: "coords"; lat: number; lon: number };

export interface DayGroup {
  key: string;
  dt: number;
  items: ForecastItemDTO[];
  min: number;
  max: number;
  icon: string;
  description: string;
}

export type TempUnit = "c" | "f";

export type WindUnit = "kmh" | "ms";

export interface Units {
  temp: TempUnit;
  wind: WindUnit;
}

export interface NearbyCity {
  name: string;
  uk: string;
  lat: number;
  lon: number;
}

export interface GeoResultDTO {
  name: string;
  local_names?: Record<string, string>;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

export interface CitySuggestion {
  key: string;
  label: string;
  sub: string;
  query: string;
}
