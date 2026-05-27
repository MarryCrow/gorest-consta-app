import { ConstaButton } from './Consta';

export const Loader = () => (
  <div className="state-view" role="status" aria-live="polite">
    <div className="loader" />
    <span>Загрузка данных…</span>
  </div>
);

export const ErrorView = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <div className="state-view state-view_error" role="alert">
    <div>
      <strong>Не удалось загрузить данные</strong>
      <p>{message}</p>
    </div>
    {onRetry && <ConstaButton label="Повторить" view="secondary" onClick={onRetry} />}
  </div>
);

export const TokenRequiredView = () => (
  <div className="state-view state-view_info">
    <strong>Введите access token</strong>
    <p>После ввода токена приложение загрузит список пользователей или постов.</p>
  </div>
);
