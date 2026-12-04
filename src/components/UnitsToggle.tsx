import { useUnits } from "../hooks/useUnits";

function buttonClass(active: boolean): string {
  return active ? "units__btn units__btn--active" : "units__btn";
}

export function UnitsToggle() {
  const { temp, wind, setTemp, setWind } = useUnits();

  return (
    <div className="units">
      <div className="units__group" role="group" aria-label="Одиниці температури">
        <button
          type="button"
          className={buttonClass(temp === "c")}
          aria-pressed={temp === "c"}
          onClick={() => setTemp("c")}
        >
          °C
        </button>
        <button
          type="button"
          className={buttonClass(temp === "f")}
          aria-pressed={temp === "f"}
          onClick={() => setTemp("f")}
        >
          °F
        </button>
      </div>
      <div className="units__group" role="group" aria-label="Одиниці вітру">
        <button
          type="button"
          className={buttonClass(wind === "kmh")}
          aria-pressed={wind === "kmh"}
          onClick={() => setWind("kmh")}
        >
          км/год
        </button>
        <button
          type="button"
          className={buttonClass(wind === "ms")}
          aria-pressed={wind === "ms"}
          onClick={() => setWind("ms")}
        >
          м/с
        </button>
      </div>
    </div>
  );
}
