import { Link } from 'react-router-dom';
import { Service } from '../data/types';
import { PriceTag } from './PriceTag';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="card card--interactive" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h4 style={{ marginBottom: 'var(--space-2)' }}>{service.title}</h4>
      <p className="small-text" style={{ marginBottom: 'var(--space-4)', color: 'var(--text-secondary)' }}>
        {service.shortResult}
      </p>
      <div style={{ marginTop: 'auto' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-4)' }}>
          <PriceTag service={service} size="sm" />
          {service.timeline && <span className="small-text">{service.timeline}</span>}
        </div>
        <Link to={`/services/${service.slug}`} className="btn btn-secondary btn-sm btn-block">
          Подробнее
        </Link>
      </div>
    </div>
  );
}
