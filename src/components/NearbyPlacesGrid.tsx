import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { getCurrentWeather } from "../api/weatherApi";
import { REGIONAL_CITIES } from "../data/cities";
import { useUnits } from "../hooks/useUnits";
import type { CoordsDTO } from "../types";
import { formatTemp, iconUrl, nearestCities } from "../utils/weatherFormatters";

interface NearbyPlacesGridProps {
  coord: CoordsDTO;
}

export function NearbyPlacesGrid({ coord }: NearbyPlacesGridProps) {
  const [, setSearchParams] = useSearchParams();
  const { temp: unit } = useUnits();
  const cities = useMemo(
    () => nearestCities(REGIONAL_CITIES, coord.lat, coord.lon, 4),
    [coord.lat, coord.lon],
  );

  const results = useQueries({
    queries: cities.map((city) => ({
      queryKey: ["weather", "nearby", city.name],
      queryFn: () => getCurrentWeather({ kind: "city", city: city.name }),
    })),
  });

  return (
    <section className="card nearby-card" aria-label="Найближчі міста">
      <h2 className="card__title">Найближчі міста</h2>
      <div className="nearby">
        {cities.map((city, index) => {
          const result = results[index];
          const condition = result?.data?.weather[0];
          return (
            <button
              key={city.name}
              type="button"
              className="nearby__card"
              onClick={() => setSearchParams({ city: city.name })}
            >
              <span className="nearby__name">{city.name}</span>
              {result?.isPending && <span className="nearby__temp">...</span>}
              {result?.isError && <span className="nearby__temp">—</span>}
              {result?.data && (
                <span className="nearby__info">
                  {condition && (
                    <img
                      className="nearby__icon"
                      src={iconUrl(condition.icon)}
                      alt={condition.description}
                    />
                  )}
                  <strong className="nearby__temp">
                    {formatTemp(result.data.main.temp, unit)}
                  </strong>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
