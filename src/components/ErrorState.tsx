interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="card state-box" role="alert">
      <h2 className="state-box__title">Не вдалося завантажити погоду</h2>
      <p className="state-box__text">{message}</p>
      <button type="button" className="btn" onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  );
}
