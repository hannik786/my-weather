import { useId } from "react";
import { useElementWidth } from "../hooks/useElementWidth";
import { useUnits } from "../hooks/useUnits";
import type { ForecastItemDTO } from "../types";
import {
  convertTemp,
  formatCityTime,
  formatTemp,
} from "../utils/weatherFormatters";

interface TemperatureChartProps {
  title: string;
  items: ForecastItemDTO[];
  timezone: number;
}

const HEIGHT = 210;
const PAD_X = 30;
const PAD_TOP = 34;
const PAD_BOTTOM = 34;

export function TemperatureChart({ title, items, timezone }: TemperatureChartProps) {
  const { ref, width } = useElementWidth<HTMLDivElement>();
  const { temp: unit } = useUnits();
  const gradientId = useId().replace(/:/g, "");

  if (items.length === 0) return null;

  const values = items.map((item) => convertTemp(item.main.temp, unit));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const innerWidth = Math.max(width - PAD_X * 2, 1);
  const step = items.length > 1 ? innerWidth / (items.length - 1) : 0;
  const baseline = HEIGHT - PAD_BOTTOM;

  const points = values.map((value, index) => ({
    x: PAD_X + (items.length > 1 ? index * step : innerWidth / 2),
    y: PAD_TOP + (1 - (value - min) / span) * (baseline - PAD_TOP),
  }));

  const line = points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const prev = points[index - 1];
    const mid = (prev.x + point.x) / 2;
    return `${path} C ${mid} ${prev.y}, ${mid} ${point.y}, ${point.x} ${point.y}`;
  }, "");

  const area = `${line} L ${points[points.length - 1].x} ${baseline} L ${points[0].x} ${baseline} Z`;
  const showEvery = step > 0 && step < 46 ? 2 : 1;

  return (
    <section className="card chart-card" aria-label={title}>
      <h2 className="card__title">{title}</h2>
      <div ref={ref} className="chart">
        {width > 0 && (
          <svg width={width} height={HEIGHT} role="img" aria-label={title}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line
              className="chart__base"
              x1={PAD_X}
              x2={Math.max(width - PAD_X, PAD_X)}
              y1={baseline}
              y2={baseline}
            />
            {points.length > 1 && <path d={area} fill={`url(#${gradientId})`} />}
            {points.length > 1 && <path d={line} className="chart__line" />}
            {points.map((point, index) => (
              <g key={items[index].dt}>
                <circle className="chart__dot" cx={point.x} cy={point.y} r={4} />
                <text
                  className="chart__temp"
                  x={point.x}
                  y={point.y - 12}
                  textAnchor="middle"
                >
                  {formatTemp(items[index].main.temp, unit)}
                </text>
                {index % showEvery === 0 && (
                  <text
                    className="chart__time"
                    x={point.x}
                    y={HEIGHT - 10}
                    textAnchor="middle"
                  >
                    {formatCityTime(items[index].dt, timezone)}
                  </text>
                )}
              </g>
            ))}
          </svg>
        )}
      </div>
    </section>
  );
}
