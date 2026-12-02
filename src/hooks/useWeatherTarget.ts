import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { DEFAULT_CITY } from "../data/cities";
import type { CoordsDTO, WeatherTarget } from "../types";

function requestPosition(): Promise<CoordsDTO | null> {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({ lat: position.coords.latitude, lon: position.coords.longitude }),
      () => resolve(null),
      { timeout: 8000 },
    );
  });
}

export function useWeatherTarget(): {
  target: WeatherTarget | null;
  cityParam: string | null;
} {
  const [searchParams] = useSearchParams();
  const cityParam = searchParams.get("city")?.trim() || null;

  const geo = useQuery({
    queryKey: ["geolocation"],
    queryFn: requestPosition,
    enabled: cityParam === null,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
  });

  if (cityParam !== null) {
    return { target: { kind: "city", city: cityParam }, cityParam };
  }
  if (geo.isPending) {
    return { target: null, cityParam };
  }
  if (geo.data) {
    return {
      target: { kind: "coords", lat: geo.data.lat, lon: geo.data.lon },
      cityParam,
    };
  }
  return { target: { kind: "city", city: DEFAULT_CITY }, cityParam };
}
