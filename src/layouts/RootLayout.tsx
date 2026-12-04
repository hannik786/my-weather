import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { SearchCityForm } from "../components/SearchCityForm";
import { UnitsToggle } from "../components/UnitsToggle";
import { useCurrentWeather } from "../hooks/useWeather";
import { weatherTheme } from "../utils/weatherFormatters";

function linkClass({ isActive }: { isActive: boolean }): string {
  return isActive ? "nav__link nav__link--active" : "nav__link";
}

export function RootLayout() {
  const { search } = useLocation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { data } = useCurrentWeather();
  const condition = data?.weather[0];
  const theme = condition ? weatherTheme(condition.main, condition.icon) : "default";

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-header__top">
          <div className="app-header__brand">
            <span className="app-header__icon-wrapper">
              <span className="app-header__icon">🌦️</span>
            </span>
            <h1 className="app-header__title">MY WEATHER</h1>
          </div>
          <div className="app-header__search">
            <SearchCityForm resolvedCity={data?.name} />
          </div>
        </div>
        <div className="app-header__bar">
          <nav className="nav">
            <NavLink to={{ pathname: "/", search }} end className={linkClass}>
              Сьогодні
            </NavLink>
            <NavLink to={{ pathname: "/forecast", search }} className={linkClass}>
              Прогноз на 5 днів
            </NavLink>
          </nav>
          <button
            type="button"
            className="settings-toggle"
            aria-label="Одиниці виміру"
            aria-expanded={settingsOpen}
            aria-controls="units-panel"
            onClick={() => setSettingsOpen((prev) => !prev)}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 6h10M20 6h0M4 12h4M14 12h6M4 18h12M20 18h0" />
              <circle cx="17" cy="6" r="2" />
              <circle cx="11" cy="12" r="2" />
              <circle cx="18" cy="18" r="2" />
            </svg>
          </button>
          <div
            id="units-panel"
            className={settingsOpen ? "units-panel units-panel--open" : "units-panel"}
          >
            <UnitsToggle />
          </div>
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
