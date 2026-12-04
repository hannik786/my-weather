import axios from "axios";
import type {
  CurrentWeatherDTO,
  ForecastResponseDTO,
  GeoResultDTO,
  WeatherTarget,
} from "../types";

export const weatherClient = axios.create({
  baseURL:
    import.meta.env.VITE_OWM_BASE_URL ?? "https://api.openweathermap.org/data/2.5",
  timeout: 8000,
  params: {
    appid: import.meta.env.VITE_OWM_API_KEY,
    units: "metric",
    lang: "ua",
  },
});

const targetParams = (target: WeatherTarget) =>
  target.kind === "city"
    ? { q: target.city }
    : { lat: target.lat, lon: target.lon };

export async function getCurrentWeather(
  target: WeatherTarget,
): Promise<CurrentWeatherDTO> {
  const { data } = await weatherClient.get<CurrentWeatherDTO>("/weather", {
    params: targetParams(target),
  });
  return data;
}

export async function getForecast(
  target: WeatherTarget,
): Promise<ForecastResponseDTO> {
  const { data } = await weatherClient.get<ForecastResponseDTO>("/forecast", {
    params: targetParams(target),
  });
  return data;
}

export const geoClient = axios.create({
  baseURL: "https://api.openweathermap.org/geo/1.0",
  timeout: 8000,
  params: {
    appid: import.meta.env.VITE_OWM_API_KEY,
  },
});

export async function searchGeoCities(query: string): Promise<GeoResultDTO[]> {
  const { data } = await geoClient.get<GeoResultDTO[]>("/direct", {
    params: { q: query, limit: 6 },
  });
  return data;
}

export function isNotFoundError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404;
}
