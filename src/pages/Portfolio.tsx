import { useMemo, useState } from 'react';
import { PORTFOLIO } from '../data/portfolio';
import { PortfolioCard } from '../components/PortfolioCard';
import { PanelHeading } from '../components/PanelHeading';
import { PortfolioCategory } from '../data/types';

const FILTERS: { id: PortfolioCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Все проекты' },
  { id: 'sites', label: 'Сайты' },
  { id: 'web-apps', label: 'Веб-приложения' },
  { id: 'automation', label: 'AI-автоматизация' },
  { id: 'integrations', label: 'Интеграции' },
  { id: 'redesign', label: 'Редизайн' },
  { id: 'other', label: 'Другие проекты' },
];

export function Portfolio() {
  const [filter, setFilter] = useState<PortfolioCategory | 'all'>('all');

  const filtered = useMemo(
    () => PORTFOLIO.filter((p) => filter === 'all' || p.category === filter),
    [filter]
  );

  return (
    <div>
      <PanelHeading
        eyebrow="Портфолио"
        title="Примеры решений"
        description="Реальных клиентских кейсов пока немного. Ниже — демонстрационные концепты, честно отмеченные как таковые: они показывают подход к задачам, а не выполненные заказы."
      />

      <div className="flex gap-2 wrap" style={{ margin: 'var(--space-6) 0' }}>
        {FILTERS.map((f) => (
          <button key={f.id} onClick={() => setFilter(f.id)} className={`chip${filter === f.id ? ' is-active' : ''}`} aria-pressed={filter === f.id}>
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="body-text">В этой категории пока нет примеров.</p>
      ) : (
        <div className="grid grid-3">
          {filtered.map((p) => (
            <PortfolioCard key={p.slug} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
