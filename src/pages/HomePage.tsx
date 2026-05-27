import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useResourceList } from '../hooks/useResourceList';
import type { GoRestPost, GoRestUser, PageSize, TableColumn, ViewMode } from '../types';
import { splitFullName } from '../utils/name';
import { DataTable } from '../components/DataTable';
import { ErrorView, Loader, TokenRequiredView } from '../components/StateView';
import { ModeSwitcher } from '../components/ModeSwitcher';
import { PaginationBar } from '../components/PaginationBar';
import { StatusBadge } from '../components/StatusBadge';
import { TokenField } from '../components/TokenField';

const parseMode = (value: string | null): ViewMode => (value === 'posts' ? 'posts' : 'users');

const parsePage = (value: string | null): number => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

const parsePerPage = (value: string | null): PageSize => {
  const perPage = Number(value);
  return perPage === 25 || perPage === 50 ? perPage : 10;
};

export const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { token, tokenError, setToken, validateToken } = useAuth();

  const mode = parseMode(searchParams.get('view'));
  const page = parsePage(searchParams.get('page'));
  const perPage = parsePerPage(searchParams.get('perPage'));
  const enabled = Boolean(token.trim());

  const { data, meta, isLoading, error } = useResourceList({ mode, page, perPage, token, enabled });

  const setListParams = (nextParams: Partial<{ mode: ViewMode; page: number; perPage: PageSize }>) => {
    const nextMode = nextParams.mode ?? mode;
    const nextPage = nextParams.page ?? page;
    const nextPerPage = nextParams.perPage ?? perPage;

    setSearchParams({
      view: nextMode,
      page: String(nextPage),
      perPage: String(nextPerPage),
    });
  };

  const userColumns = useMemo<Array<TableColumn<GoRestUser>>>(() => [
    {
      key: 'firstName',
      title: 'Имя',
      render: (user) => splitFullName(user.name).firstName,
      width: '25%',
    },
    {
      key: 'lastName',
      title: 'Фамилия',
      render: (user) => splitFullName(user.name).lastName,
      width: '30%',
    },
    {
      key: 'email',
      title: 'Email',
      render: (user) => user.email,
      width: '30%',
    },
    {
      key: 'status',
      title: 'Статус',
      render: (user) => <StatusBadge value={user.status} />,
      width: '15%',
    },
  ], []);

  const postColumns = useMemo<Array<TableColumn<GoRestPost>>>(() => [
    {
      key: 'id',
      title: 'ID',
      render: (post) => post.id,
      width: '120px',
    },
    {
      key: 'title',
      title: 'Заголовок',
      render: (post) => post.title,
    },
  ], []);

  const title = mode === 'users' ? 'Список пользователей' : 'Список постов';
  const description = mode === 'users'
    ? 'Кликните по строке, чтобы открыть карточку пользователя.'
    : 'Кликните по строке, чтобы открыть карточку поста и комментарии.';

  return (
    <main className="page-shell">
      <section className="hero-card">
        <div>
          <p className="eyebrow">GoREST · React · Consta</p>
          <h1>Пользователи и посты</h1>
          <p>
            Небольшое SPA-приложение с токеном доступа, таблицами, пагинацией и карточками сущностей.
          </p>
        </div>
        <TokenField value={token} error={tokenError} onChange={setToken} onValidate={validateToken} />
      </section>

      <section className="content-card">
        <div className="list-header">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <ModeSwitcher
            mode={mode}
            onChange={(nextMode) => {
              validateToken();
              setListParams({ mode: nextMode, page: 1 });
            }}
          />
        </div>

        {!enabled && <TokenRequiredView />}

        {enabled && error && <ErrorView message={error} />}

        {enabled && isLoading && <Loader />}

        {enabled && !isLoading && !error && mode === 'users' && (
          <DataTable<GoRestUser>
            columns={userColumns}
            items={data as GoRestUser[]}
            getRowKey={(user) => user.id}
            emptyText="Пользователи не найдены"
            onRowClick={(user) => navigate(`/users/${user.id}`)}
          />
        )}

        {enabled && !isLoading && !error && mode === 'posts' && (
          <DataTable<GoRestPost>
            columns={postColumns}
            items={data as GoRestPost[]}
            getRowKey={(post) => post.id}
            emptyText="Посты не найдены"
            onRowClick={(post) => navigate(`/posts/${post.id}`)}
          />
        )}

        {enabled && !isLoading && !error && meta && (
          <PaginationBar
            meta={meta}
            onPageChange={(nextPage) => setListParams({ page: nextPage })}
            onPageSizeChange={(nextPerPage) => setListParams({ perPage: nextPerPage, page: 1 })}
          />
        )}
      </section>
    </main>
  );
};
