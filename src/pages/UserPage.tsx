import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchUserById } from '../api/gorest';
import { DetailRow } from '../components/DetailRow';
import { ErrorView, Loader, TokenRequiredView } from '../components/StateView';
import { StatusBadge } from '../components/StatusBadge';
import { ConstaButton } from '../components/Consta';
import { useAuth } from '../context/AuthContext';
import type { GoRestUser } from '../types';
import { splitFullName } from '../utils/name';

export const UserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [user, setUser] = useState<GoRestUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const userId = Number(id);

  useEffect(() => {
    if (!token.trim() || !Number.isFinite(userId)) {
      return;
    }

    let isActual = true;

    const loadUser = async () => {
      setIsLoading(true);
      setError('');

      try {
        const response = await fetchUserById(userId, token);
        if (isActual) {
          setUser(response);
        }
      } catch (loadError) {
        if (isActual) {
          setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить пользователя');
        }
      } finally {
        if (isActual) {
          setIsLoading(false);
        }
      }
    };

    void loadUser();

    return () => {
      isActual = false;
    };
  }, [token, userId]);

  if (!Number.isFinite(userId)) {
    return <ErrorView message="Некорректный ID пользователя" />;
  }

  if (!token.trim()) {
    return (
      <main className="page-shell">
        <TokenRequiredView />
        <Link className="text-link" to="/?view=users">Вернуться к списку</Link>
      </main>
    );
  }

  const name = user ? splitFullName(user.name) : null;

  return (
    <main className="page-shell">
      <section className="detail-card">
        <div className="detail-header">
          <div>
            <p className="eyebrow">Карточка пользователя</p>
            <h1>{user?.name ?? `Пользователь #${userId}`}</h1>
          </div>
          <div className="detail-actions">
            <ConstaButton label="Назад" view="secondary" onClick={() => navigate(-1)} />
            <ConstaButton label="К списку" view="primary" onClick={() => navigate('/?view=users')} />
          </div>
        </div>

        {isLoading && <Loader />}
        {error && <ErrorView message={error} />}

        {!isLoading && !error && user && name && (
          <dl className="details-grid">
            <DetailRow label="ID" value={user.id} />
            <DetailRow label="Имя" value={name.firstName} />
            <DetailRow label="Фамилия" value={name.lastName} />
            <DetailRow label="Email" value={<a href={`mailto:${user.email}`}>{user.email}</a>} />
            <DetailRow label="Пол" value={user.gender} />
            <DetailRow label="Статус" value={<StatusBadge value={user.status} />} />
          </dl>
        )}
      </section>
    </main>
  );
};
