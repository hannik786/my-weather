import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { isNotFoundError } from "../api/weatherApi";
import { CityNotFoundState } from "../components/CityNotFoundState";
import { CurrentWeatherCard } from "../components/CurrentWeatherCard";
import { ErrorState } from "../components/ErrorState";
import { HourlyForecastList } from "../components/HourlyForecastList";
import { NearbyPlacesGrid } from "../components/NearbyPlacesGrid";
import { TemperatureChart } from "../components/TemperatureChart";
import { Skeleton } from "../components/Skeleton";
import { DEFAULT_CITY } from "../data/cities";
import { useCurrentWeather, useForecast } from "../hooks/useWeather";
import { dayKey, groupForecastByDay } from "../utils/weatherFormatters";

export function TodayPage() {
  const [, setSearchParams] = useSearchParams();
  const current = useCurrentWeather();
  const forecast = useForecast();

  const todayItems = useMemo(() => {
    if (!current.data || !forecast.data) return [];
    const timezone = forecast.data.city.timezone;
    const today = dayKey(current.data.dt, timezone);
    const groups = groupForecastByDay(forecast.data.list, timezone);
    const group = groups.find((entry) => entry.key === today) ?? groups[0];
    return group ? group.items : [];
  }, [current.data, forecast.data]);

  if (current.isError) {
    if (isNotFoundError(current.error)) {
      return (
        <CityNotFoundState
          query={current.cityParam ?? DEFAULT_CITY}
          onReset={() => setSearchParams({ city: DEFAULT_CITY })}
        />
      );
    }
    return (
      <ErrorState
        message={current.error.message}
        onRetry={() => void current.refetch()}
      />
    );
  }

  if (current.isPending || !current.data) {
    return <Skeleton count={3} />;
  }

  return (
    <>
      <CurrentWeatherCard data={current.data} />
      {forecast.isPending ? (
        <Skeleton />
      ) : forecast.isError ? (
        <ErrorState
          message={forecast.error.message}
          onRetry={() => void forecast.refetch()}
        />
      ) : (
        <>
          <TemperatureChart
            title="Температура на 24 години"
            items={forecast.data.list.slice(0, 9)}
            timezone={forecast.data.city.timezone}
          />
          <HourlyForecastList
            title="Погодинний прогноз"
            items={todayItems}
            timezone={forecast.data.city.timezone}
          />
        </>
      )}
      <NearbyPlacesGrid coord={current.data.coord} />
    </>
  );
}
