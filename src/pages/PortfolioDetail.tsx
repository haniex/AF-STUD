import { Link, useParams } from 'react-router-dom';
import { getPortfolioBySlug } from '../data/portfolio';
import { ProjectMock } from '../components/ProjectMock';

export function PortfolioDetail() {
  const { slug } = useParams();
  const project = getPortfolioBySlug(slug ?? '');

  if (!project) {
    return (
      <div>
        <h2>Проект не найден</h2>
        <p className="body-text" style={{ margin: 'var(--space-4) 0' }}>
          Проверьте ссылку или посмотрите остальные работы в портфолио.
        </p>
        <Link to="/portfolio" className="btn btn-secondary">
          К портфолио
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/portfolio" className="small-text" style={{ color: 'var(--text-secondary)' }}>
        ← Все проекты
      </Link>

      <div style={{ marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)' }}>
          <span className="badge badge--neutral">{project.type}</span>
          {project.isDemo && <span className="badge badge--demo">Демонстрационный концепт</span>}
        </div>
        <h1 style={{ fontSize: 28 }}>{project.title}</h1>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.2fr 1fr', gap: 'var(--space-8)' }} id="portfolio-detail-grid">
        <div>
          <ProjectMock type={project.mock} />
        </div>
        <div className="text-col">
          {project.isDemo && (
            <p className="small-text" style={{ marginBottom: 'var(--space-5)', background: 'var(--bg)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              Это демонстрационный концепт, а не выполненный клиентский проект. Он показывает, как решается подобная задача.
            </p>
          )}
          <h4 style={{ marginBottom: 'var(--space-2)' }}>Задача</h4>
          <p className="body-text" style={{ marginBottom: 'var(--space-5)' }}>{project.task}</p>

          <h4 style={{ marginBottom: 'var(--space-3)' }}>Что реализовано</h4>
          <ul style={{ margin: '0 0 var(--space-5)', paddingLeft: 20 }}>
            {project.implemented.map((i) => (
              <li key={i} className="body-text" style={{ marginBottom: 6 }}>{i}</li>
            ))}
          </ul>

          {project.tech.length > 0 && (
            <>
              <h4 style={{ marginBottom: 'var(--space-3)' }}>Технологии</h4>
              <div className="flex gap-2 wrap" style={{ marginBottom: 'var(--space-5)' }}>
                {project.tech.map((t) => (
                  <span key={t} className="badge badge--neutral">{t}</span>
                ))}
              </div>
            </>
          )}

          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Открыть проект
            </a>
          )}

          <div style={{ marginTop: 'var(--space-6)' }}>
            <Link to="/order" className="btn btn-primary">
              Заказать похожее решение
            </Link>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          #portfolio-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
