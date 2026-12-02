import { Link } from 'react-router-dom';
import { PortfolioProject } from '../data/types';
import { ProjectMock } from './ProjectMock';

export function PortfolioCard({ project }: { project: PortfolioProject }) {
  return (
    <Link to={`/portfolio/${project.slug}`} className="card card--interactive" style={{ display: 'block' }}>
      <ProjectMock type={project.mock} />
      <div style={{ marginTop: 'var(--space-4)' }}>
        <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
          <span className="badge badge--neutral">{project.type}</span>
          {project.isDemo && <span className="badge badge--demo">Демо-концепт</span>}
        </div>
        <h4>{project.title}</h4>
        <p className="small-text" style={{ marginTop: 4 }}>
          {project.task}
        </p>
      </div>
    </Link>
  );
}
