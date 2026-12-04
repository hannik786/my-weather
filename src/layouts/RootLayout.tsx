import { useEffect } from "react";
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
          <UnitsToggle />
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
