import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { isNotFoundError } from "../api/weatherApi";
import { CityNotFoundState } from "../components/CityNotFoundState";
import { DailyForecastCards } from "../components/DailyForecastCards";
import { ErrorState } from "../components/ErrorState";
import { HourlyForecastList } from "../components/HourlyForecastList";
import { Skeleton } from "../components/Skeleton";
import { TemperatureChart } from "../components/TemperatureChart";
import { DEFAULT_CITY } from "../data/cities";
import { useForecast } from "../hooks/useWeather";
import { formatCityDate, groupForecastByDay } from "../utils/weatherFormatters";

export function ForecastPage() {
  const [, setSearchParams] = useSearchParams();
  const forecast = useForecast();
  const [selected, setSelected] = useState<string | null>(null);

  const days = useMemo(
    () =>
      forecast.data
        ? groupForecastByDay(forecast.data.list, forecast.data.city.timezone).slice(0, 5)
        : [],
    [forecast.data],
  );

  if (forecast.isError) {
    if (isNotFoundError(forecast.error)) {
      return (
        <CityNotFoundState
          query={forecast.cityParam ?? DEFAULT_CITY}
          onReset={() => setSearchParams({ city: DEFAULT_CITY })}
        />
      );
    }
    return (
      <ErrorState
        message={forecast.error.message}
        onRetry={() => void forecast.refetch()}
      />
    );
  }

  if (forecast.isPending || !forecast.data) {
    return <Skeleton count={2} />;
  }

  const timezone = forecast.data.city.timezone;
  const activeDay = days.find((day) => day.key === selected) ?? days[0];

  if (!activeDay) {
    return (
      <ErrorState message="Прогноз порожній" onRetry={() => void forecast.refetch()} />
    );
  }

  const dayLabel = formatCityDate(activeDay.dt, timezone, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <>
      <DailyForecastCards
        days={days}
        selectedKey={activeDay.key}
        timezone={timezone}
        onSelect={setSelected}
      />
      <TemperatureChart
        title={`Графік температури — ${dayLabel}`}
        items={activeDay.items}
        timezone={timezone}
      />
      <HourlyForecastList
        title={`Погодинний прогноз — ${dayLabel}`}
        items={activeDay.items}
        timezone={timezone}
      />
    </>
  );
}
