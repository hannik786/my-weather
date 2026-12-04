import { useUnits } from "../hooks/useUnits";
import type { ForecastItemDTO } from "../types";
import {
  capitalize,
  formatCityTime,
  formatTemp,
  formatWind,
  iconUrl,
} from "../utils/weatherFormatters";

interface HourlyForecastListProps {
  title: string;
  items: ForecastItemDTO[];
  timezone: number;
}

export function HourlyForecastList({
  title,
  items,
  timezone,
}: HourlyForecastListProps) {
  const { temp: unit, wind: windUnit } = useUnits();

  return (
    <section className="card hourly-card" aria-label={title}>
      <h2 className="card__title">{title}</h2>
      {items.length === 0 ? (
        <p className="state-box__text">Немає даних прогнозу на цей день.</p>
      ) : (
        <ul className="hourly">
          <li className="hourly__row hourly__row--head">
            <span>Час</span>
            <span />
            <span>Прогноз</span>
            <span>Темп.</span>
            <span>Відчув.</span>
            <span className="hourly__wind">Вітер</span>
          </li>
          {items.map((item) => {
            const condition = item.weather[0];
            return (
              <li key={item.dt} className="hourly__row">
                <strong>{formatCityTime(item.dt, timezone)}</strong>
                {condition ? (
                  <img
                    className="hourly__icon"
                    src={iconUrl(condition.icon)}
                    alt=""
                  />
                ) : (
                  <span />
                )}
                <span>{capitalize(condition?.description ?? "")}</span>
                <span>{formatTemp(item.main.temp, unit)}</span>
                <span className="hourly__feels">
                  {formatTemp(item.main.feels_like, unit)}
                </span>
                <span className="hourly__wind">
                  {formatWind(item.wind.speed, item.wind.deg, windUnit)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
