import { isRouteErrorResponse, useRouteError } from "react-router";

export function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Невідома помилка";

  return (
    <div className="state-box">
      <h1 className="state-box__title">Щось пішло не так</h1>
      <p className="state-box__text">{message}</p>
      <button
        type="button"
        className="btn"
        onClick={() => window.location.assign(import.meta.env.BASE_URL)}
      >
        На головну
      </button>
    </div>
  );
}
