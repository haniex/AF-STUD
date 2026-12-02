import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CATEGORIES, SERVICES } from '../data/services';
import { ServiceCard } from '../components/ServiceCard';
import { PanelHeading } from '../components/PanelHeading';
import { FaqAccordion } from '../components/FaqAccordion';
import { FAQ } from '../data/faq';
import { AutomationDemoSection } from '../components/AutomationDemoSection';
import { CategoryId } from '../data/types';

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 13l-2.5-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Services() {
  const params = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCategory = (CATEGORIES.find((c) => c.id === params.slug)?.id ?? 'all') as CategoryId | 'all';
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const filtered = useMemo(() => {
    return SERVICES.filter((s) => {
      const matchesCategory = category === 'all' || s.category === category;
      const matchesQuery =
        query.trim() === '' ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.shortResult.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  function selectCategory(id: CategoryId | 'all') {
    setCategory(id);
    navigate(id === 'all' ? '/services' : `/services/${id}`, { replace: true });
  }

  return (
    <div>
      <PanelHeading
        eyebrow="Услуги и стоимость"
        title="Что можно заказать и сколько это стоит"
        description="Фиксированная цена для типовых задач, цена «от» для услуг с понятным минимумом, индивидуальная оценка для нестандартных проектов. Указанные значения — ориентировочные и уточняются перед началом работы."
      />

      <div className="flex gap-3 wrap items-center" style={{ margin: 'var(--space-6) 0' }}>
        <div className="flex items-center gap-2" style={{ position: 'relative', flex: '0 1 280px' }}>
          <span style={{ position: 'absolute', left: 12, color: 'var(--text-muted)' }}>
            <SearchIcon />
          </span>
          <input
            className="input"
            style={{ paddingLeft: 34 }}
            placeholder="Поиск по услугам"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск по услугам"
          />
        </div>
      </div>

      <div className="flex gap-2 wrap" role="tablist" aria-label="Категории услуг" style={{ marginBottom: 'var(--space-6)' }}>
        <button onClick={() => selectCategory('all')} className={`chip${category === 'all' ? ' is-active' : ''}`} aria-pressed={category === 'all'}>
          Все услуги
        </button>
        {CATEGORIES.map((cat) => (
          <button key={cat.id} onClick={() => selectCategory(cat.id)} className={`chip${category === cat.id ? ' is-active' : ''}`} aria-pressed={category === cat.id}>
            {cat.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="body-text">Ничего не найдено по заданным условиям поиска.</p>
      ) : (
        <div className="grid grid-3">
          {filtered.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      )}

      <div style={{ margin: 'var(--space-8) 0' }}>
        <PanelHeading eyebrow="Как это работает" title="Демонстрация автоматизаций" />
        <div style={{ marginTop: 'var(--space-5)' }}>
          <AutomationDemoSection />
        </div>
      </div>

      <div className="bento-card bento-card--muted">
        <PanelHeading eyebrow="Частые вопросы" title="Вопросы о сотрудничестве и ценах" />
        <div className="text-col" style={{ maxWidth: 760, marginTop: 'var(--space-4)' }}>
          <FaqAccordion items={FAQ} />
        </div>
      </div>
    </div>
  );
}
