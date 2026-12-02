import { NavLink, Outlet, useLocation } from "react-router";
import { SearchCityForm } from "../components/SearchCityForm";
import { useCurrentWeather } from "../hooks/useWeather";

function linkClass({ isActive }: { isActive: boolean }): string {
  return isActive ? "nav__link nav__link--active" : "nav__link";
}

export function RootLayout() {
  const { search } = useLocation();
  const { data } = useCurrentWeather();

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
          <nav className="nav">
            <NavLink to={{ pathname: "/", search }} end className={linkClass}>
              Сьогодні
            </NavLink>
            <NavLink to={{ pathname: "/forecast", search }} className={linkClass}>
              Прогноз на 5 днів
            </NavLink>
          </nav>
        </div>
        <SearchCityForm resolvedCity={data?.name} />
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
