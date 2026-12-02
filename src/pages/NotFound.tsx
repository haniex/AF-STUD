import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="bento-card" style={{ textAlign: 'center', maxWidth: 480, margin: '0 auto' }}>
      <h2 style={{ marginBottom: 'var(--space-3)' }}>Страница не найдена</h2>
      <p className="body-text" style={{ marginBottom: 'var(--space-5)' }}>
        Возможно, ссылка устарела или содержит ошибку.
      </p>
      <Link to="/" className="btn btn-primary">
        На главную
      </Link>
    </div>
  );
}
