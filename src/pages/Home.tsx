import { Link } from 'react-router-dom';
import { SITE, DIRECTIONS } from '../data/siteConfig';
import { getServiceBySlug } from '../data/services';
import { PORTFOLIO } from '../data/portfolio';
import { PriceTag } from '../components/PriceTag';
import { ProjectMock } from '../components/ProjectMock';

const ICONS: Record<string, JSX.Element> = {
  automation: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  'web-development': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  'website-redesign': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="11" height="11" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
      <rect x="9" y="9" width="11" height="11" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  integrations: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6" cy="7" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="7" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.1 8.2 10.3 15.5M15.9 8.2 13.7 15.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  support: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l7 3v5c0 5-3.2 7.7-7 9-3.8-1.3-7-4-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
};

const PRICE_MODEL_NOTES = [
  { label: 'Фиксированная цена', description: 'Для небольших стандартных задач' },
  { label: 'Цена «от»', description: 'Для услуг с понятным минимальным объёмом' },
  { label: 'Индивидуальная оценка', description: 'Для сложных и нестандартных проектов' },
];

export function Home() {
  const featuredService = getServiceBySlug('ai-agent');
  const previewProject = PORTFOLIO[0];

  return (
    <div className="overview-grid">
      <div className="bento-card ov-hero">
        <div className="panel-label">{SITE.tagline}</div>
        <h1 style={{ fontSize: 30, marginBottom: 'var(--space-3)' }}>DIGITAL STUDIO</h1>
        <p className="body-text" style={{ marginBottom: 'var(--space-5)' }}>{SITE.hero.subtitle}</p>
        <div className="flex gap-3 wrap" style={{ marginBottom: 'var(--space-5)' }}>
          <Link to={SITE.hero.primaryCta.href} className="btn btn-primary btn-sm">{SITE.hero.primaryCta.label}</Link>
          <Link to={SITE.hero.secondaryCta.href} className="btn btn-secondary btn-sm">{SITE.hero.secondaryCta.label}</Link>
        </div>
        <div className="flex gap-2 wrap">
          {SITE.hero.strip.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
      </div>

      <div className="bento-card ov-directions">
        <div className="panel-label">Направления работы</div>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>Чем я могу помочь</h3>
        <div>
          {DIRECTIONS.map((d) => (
            <Link key={d.id} to={d.href} className="direction-row">
              <span className="direction-row-icon">{ICONS[d.id]}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{d.ruTitle}</div>
                <div className="small-text" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  от {new Intl.NumberFormat('ru-RU').format(d.priceFrom)} ₽
                </div>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>→</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="ov-side">
        {featuredService && (
          <div className="bento-card">
            <div className="panel-label">Популярный запрос</div>
            <h4 style={{ marginBottom: 'var(--space-3)' }}>{featuredService.title}</h4>
            <PriceTag service={featuredService} />
            <Link to={`/services/${featuredService.slug}`} className="btn btn-secondary btn-sm btn-block" style={{ marginTop: 'var(--space-4)' }}>
              Подробнее
            </Link>
          </div>
        )}
        {previewProject && (
          <Link to={`/portfolio/${previewProject.slug}`} className="bento-card" style={{ display: 'block' }}>
            <div className="panel-label">Пример работы</div>
            <ProjectMock type={previewProject.mock} />
            <div style={{ marginTop: 'var(--space-3)', fontWeight: 600, fontSize: 14.5 }}>{previewProject.title}</div>
          </Link>
        )}
      </div>

      <div className="bento-card bento-card--muted ov-formats">
        <div className="panel-label">Как устроена оплата</div>
        <h3 style={{ marginBottom: 'var(--space-4)' }}>Доступные форматы сотрудничества</h3>
        <div className="flex-col gap-3" style={{ marginBottom: 'var(--space-5)' }}>
          {PRICE_MODEL_NOTES.map((p) => (
            <div key={p.label} className="flex items-center gap-3" style={{ borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--text-primary)', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{p.label}</div>
                <div className="small-text">{p.description}</div>
              </div>
            </div>
          ))}
        </div>
        <Link to="/pricing" className="btn btn-secondary btn-sm">Смотреть все цены</Link>
      </div>

      <div className="bento-card bento-card--dark ov-dark">
        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-5)' }}>
          <div>
            <div className="panel-label">Пять направлений одной практики</div>
            <h3 style={{ color: 'var(--dark-text)' }}>Разработка, автоматизация, интеграции</h3>
          </div>
        </div>
        <div className="flex gap-3 wrap">
          {DIRECTIONS.map((d) => (
            <Link key={d.id} to={d.href} className="direction-chip-dark">
              <span style={{ color: 'var(--dark-text)' }}>{ICONS[d.id]}</span>
              <div style={{ color: 'var(--dark-text)', fontWeight: 600, fontSize: 14, marginTop: 10 }}>{d.ruTitle}</div>
              <div className="small-text" style={{ color: 'var(--dark-text-secondary)', marginTop: 2 }}>
                от {new Intl.NumberFormat('ru-RU').format(d.priceFrom)} ₽
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
