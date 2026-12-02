import { useQuery } from "@tanstack/react-query";
import { getCurrentWeather, getForecast } from "../api/weatherApi";
import { useWeatherTarget } from "./useWeatherTarget";
import type { WeatherTarget } from "../types";

function targetKey(target: WeatherTarget | null): (string | number)[] {
  if (target === null) return [];
  return target.kind === "city"
    ? ["city", target.city.toLowerCase()]
    : ["coords", Number(target.lat.toFixed(2)), Number(target.lon.toFixed(2))];
}

export function useCurrentWeather() {
  const { target, cityParam } = useWeatherTarget();
  const query = useQuery({
    queryKey: ["weather", "current", ...targetKey(target)],
    queryFn: () => getCurrentWeather(target as WeatherTarget),
    enabled: target !== null,
  });
  return { ...query, target, cityParam };
}

export function useForecast() {
  const { target, cityParam } = useWeatherTarget();
  const query = useQuery({
    queryKey: ["weather", "forecast", ...targetKey(target)],
    queryFn: () => getForecast(target as WeatherTarget),
    enabled: target !== null,
  });
  return { ...query, target, cityParam };
}
