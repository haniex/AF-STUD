import { Link } from 'react-router-dom';
import { CATEGORIES, getServicesByCategory } from '../data/services';
import { PriceTag } from '../components/PriceTag';
import { PanelHeading } from '../components/PanelHeading';

export function Pricing() {
  const supportServices = getServicesByCategory('support');
  const nonSupportCategories = CATEGORIES.filter((c) => c.id !== 'support');

  return (
    <div>
      <PanelHeading
        eyebrow="Цены"
        title="Стоимость услуг по направлениям"
        description="Фиксированная цена для типовых задач, цена «от» для услуг с понятным минимумом, индивидуальная оценка для нестандартных проектов. Значения — ориентировочные начальные и уточняются перед началом работы."
      />

      <div className="bento-grid" style={{ marginTop: 'var(--space-6)' }}>
        {nonSupportCategories.map((cat) => {
          const services = getServicesByCategory(cat.id);
          return (
            <div key={cat.id} className="bento-card" style={{ gridColumn: 'span 3' }}>
              <div className="panel-label">{cat.englishLabel}</div>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>{cat.label}</h3>
              <div className="flex-col gap-3" style={{ marginBottom: 'var(--space-4)' }}>
                {services.map((s) => (
                  <div key={s.slug} className="flex justify-between items-center gap-3" style={{ borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
                    <Link to={`/services/${s.slug}`} className="small-text" style={{ color: 'var(--text-primary)', fontWeight: 600, flex: 1 }}>
                      {s.title}
                    </Link>
                    <PriceTag service={s} size="sm" />
                  </div>
                ))}
              </div>
              <Link to={`/services/${cat.id}`} className="btn btn-secondary btn-sm">
                Все услуги категории
              </Link>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 'var(--space-6)' }}>
        <div className="bento-card bento-card--dark">
          <div className="panel-label">Ежемесячное обслуживание</div>
          <h3 style={{ marginBottom: 'var(--space-5)' }}>Абонентская поддержка</h3>
          <div className="grid grid-3">
            {supportServices.map((s) => (
              <div key={s.slug} style={{ padding: 'var(--space-4)', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--dark-border)' }}>
                <h4 style={{ marginBottom: 6, color: 'var(--dark-text)' }}>{s.title}</h4>
                <p className="small-text" style={{ color: 'var(--dark-text-secondary)', marginBottom: 'var(--space-4)' }}>{s.shortResult}</p>
                <div style={{ color: 'var(--dark-text)', fontWeight: 650, fontSize: 18 }}>
                  {s.price != null ? `от ${new Intl.NumberFormat('ru-RU').format(s.price)} ₽ / мес` : 'Индивидуально'}
                </div>
                <Link to={`/services/${s.slug}`} className="small-text" style={{ color: 'var(--dark-text-secondary)', textDecoration: 'underline', display: 'inline-block', marginTop: 8 }}>
                  Подробнее
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="small-text" style={{ marginTop: 'var(--space-5)' }}>
        Все указанные значения — редактируемые начальные ориентиры и требуют подтверждения перед публикацией для конкретного клиента.
      </div>
    </div>
  );
}
