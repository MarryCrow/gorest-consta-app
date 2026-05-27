import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchAllPostComments, fetchPostById } from '../api/gorest';
import { DetailRow } from '../components/DetailRow';
import { ErrorView, Loader, TokenRequiredView } from '../components/StateView';
import { ConstaButton } from '../components/Consta';
import { useAuth } from '../context/AuthContext';
import type { GoRestComment, GoRestPost } from '../types';

export const PostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [post, setPost] = useState<GoRestPost | null>(null);
  const [comments, setComments] = useState<GoRestComment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const postId = Number(id);

  useEffect(() => {
    if (!token.trim() || !Number.isFinite(postId)) {
      return;
    }

    let isActual = true;

    const loadPost = async () => {
      setIsLoading(true);
      setError('');

      try {
        const [postResponse, commentsResponse] = await Promise.all([
          fetchPostById(postId, token),
          fetchAllPostComments(postId, token),
        ]);

        if (isActual) {
          setPost(postResponse);
          setComments(commentsResponse);
        }
      } catch (loadError) {
        if (isActual) {
          setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить пост');
        }
      } finally {
        if (isActual) {
          setIsLoading(false);
        }
      }
    };

    void loadPost();

    return () => {
      isActual = false;
    };
  }, [token, postId]);

  if (!Number.isFinite(postId)) {
    return <ErrorView message="Некорректный ID поста" />;
  }

  if (!token.trim()) {
    return (
      <main className="page-shell">
        <TokenRequiredView />
        <Link className="text-link" to="/?view=posts">Вернуться к списку</Link>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="detail-card">
        <div className="detail-header">
          <div>
            <p className="eyebrow">Карточка поста</p>
            <h1>{post?.title ?? `Пост #${postId}`}</h1>
          </div>
          <div className="detail-actions">
            <ConstaButton label="Назад" view="secondary" onClick={() => navigate(-1)} />
            <ConstaButton label="К списку" view="primary" onClick={() => navigate('/?view=posts')} />
          </div>
        </div>

        {isLoading && <Loader />}
        {error && <ErrorView message={error} />}

        {!isLoading && !error && post && (
          <>
            <dl className="details-grid details-grid_post">
              <DetailRow label="ID" value={post.id} />
              <DetailRow label="ID автора" value={post.user_id} />
              <DetailRow label="Заголовок" value={post.title} />
              <DetailRow label="Текст" value={post.body} />
            </dl>

            <div className="comments-section">
              <div className="comments-header">
                <h2>Комментарии</h2>
                <span>{comments.length}</span>
              </div>

              {comments.length === 0 ? (
                <div className="empty-state">У этого поста пока нет комментариев</div>
              ) : (
                <div className="comments-list">
                  {comments.map((comment) => (
                    <article key={comment.id} className="comment-card">
                      <div className="comment-card__header">
                        <strong>{comment.name}</strong>
                        <a href={`mailto:${comment.email}`}>{comment.email}</a>
                      </div>
                      <p>{comment.body}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
};
