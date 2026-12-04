import { useUnits } from "../hooks/useUnits";
import type { DayGroup } from "../types";
import {
  capitalize,
  formatCityDate,
  formatTemp,
  iconUrl,
} from "../utils/weatherFormatters";

interface DailyForecastCardsProps {
  days: DayGroup[];
  selectedKey: string;
  timezone: number;
  onSelect: (key: string) => void;
}

export function DailyForecastCards({
  days,
  selectedKey,
  timezone,
  onSelect,
}: DailyForecastCardsProps) {
  const { temp: unit } = useUnits();

  return (
    <section className="days" aria-label="Прогноз на 5 днів">
      {days.map((day) => (
        <button
          key={day.key}
          type="button"
          className={`day-card ${
            day.key === selectedKey ? "day-card--selected" : ""
          }`}
          aria-pressed={day.key === selectedKey}
          onClick={() => onSelect(day.key)}
        >
          <strong className="day-card__weekday">
            {capitalize(formatCityDate(day.dt, timezone, { weekday: "long" }))}
          </strong>
          <span className="day-card__date">
            {formatCityDate(day.dt, timezone, { day: "numeric", month: "short" })}
          </span>
          <img className="day-card__icon" src={iconUrl(day.icon)} alt="" />
          <strong className="day-card__temp">
            {formatTemp(day.max, unit)} / {formatTemp(day.min, unit)}
          </strong>
          <span className="day-card__desc">{capitalize(day.description)}</span>
        </button>
      ))}
    </section>
  );
}
