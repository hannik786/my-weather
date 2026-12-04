import { useUnits } from "../hooks/useUnits";
import type { CurrentWeatherDTO } from "../types";
import {
  capitalize,
  formatCityDate,
  formatCityTime,
  formatDayDuration,
  formatTempUnit,
  iconUrl,
} from "../utils/weatherFormatters";

interface CurrentWeatherCardProps {
  data: CurrentWeatherDTO;
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const { temp: unit } = useUnits();
  const condition = data.weather[0];

  return (
    <section className="card current" aria-label="Поточна погода">
      <h2 className="card__title">Поточна погода</h2>
      <div className="current__place">
        <h3 className="current__city">
          {data.name}, {data.sys.country}
        </h3>
        <p className="current__date">
          {capitalize(
            formatCityDate(data.dt, data.timezone, {
              weekday: "long",
              day: "numeric",
              month: "long",
            }),
          )}
        </p>
      </div>

      <div className="current__main">
        {condition && (
          <img
            className="current__icon"
            src={iconUrl(condition.icon)}
            alt={condition.description}
            width={96}
            height={96}
          />
        )}
        <div className="current__temp">{formatTempUnit(data.main.temp, unit)}</div>
        <div>
          <p className="current__desc">{capitalize(condition?.description ?? "")}</p>
          <p className="current__feels">
            Відчувається як {formatTempUnit(data.main.feels_like, unit)}
          </p>
        </div>
      </div>

      <div className="current__sun">
        <div className="sun-item">
          <span className="sun-item__label">Схід сонця</span>
          <strong className="sun-item__value">
            {formatCityTime(data.sys.sunrise, data.timezone)}
          </strong>
        </div>
        <div className="sun-item">
          <span className="sun-item__label">Захід сонця</span>
          <strong className="sun-item__value">
            {formatCityTime(data.sys.sunset, data.timezone)}
          </strong>
        </div>
        <div className="sun-item">
          <span className="sun-item__label">Тривалість дня</span>
          <strong className="sun-item__value">
            {formatDayDuration(data.sys.sunrise, data.sys.sunset)}
          </strong>
        </div>
      </div>
    </section>
  );
}
