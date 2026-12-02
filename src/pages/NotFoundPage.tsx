import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="card state-box">
      <div className="state-box__code">404</div>
      <h2 className="state-box__title">Сторінку не знайдено</h2>
      <p className="state-box__text">Такої сторінки не існує.</p>
      <Link to="/" className="btn btn--link">
        На головну
      </Link>
    </div>
  );
}
