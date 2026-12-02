interface CityNotFoundStateProps {
  query: string;
  onReset: () => void;
}

export function CityNotFoundState({ query, onReset }: CityNotFoundStateProps) {
  return (
    <div className="card state-box" role="alert">
      <div className="state-box__code">404</div>
      <p className="state-box__text">
        Місто «{query}» не знайдено. Будь ласка, введіть іншу локацію.
      </p>
      <button type="button" className="btn" onClick={onReset}>
        Скинути до міста за замовчуванням
      </button>
    </div>
  );
}
