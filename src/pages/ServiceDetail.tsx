import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getCategoryById, getServiceBySlug } from '../data/services';
import { PriceTag } from '../components/PriceTag';
import { CalcFactor } from '../data/types';

function Calculator({ base, factors }: { base: number; factors: CalcFactor[] }) {
  const [selections, setSelections] = useState<Record<string, string>>(
    Object.fromEntries(factors.map((f) => [f.id, f.options[0].id]))
  );

  const total = useMemo(() => {
    let multiplier = 1;
    factors.forEach((f) => {
      const chosen = f.options.find((o) => o.id === selections[f.id]);
      if (chosen) multiplier *= chosen.multiplier;
    });
    return Math.round((base * multiplier) / 1000) * 1000;
  }, [selections, base, factors]);

  return (
    <div className="card" style={{ background: 'var(--bg)' }}>
      <h4 style={{ marginBottom: 'var(--space-2)' }}>Предварительный расчёт стоимости</h4>
      <p className="small-text" style={{ marginBottom: 'var(--space-5)' }}>
        Ориентировочный диапазон для планирования бюджета. Итоговая стоимость согласуется индивидуально.
      </p>
      {factors.map((factor) => (
        <div className="field" key={factor.id}>
          <label>{factor.label}</label>
          <div className="flex gap-2 wrap">
            {factor.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelections((s) => ({ ...s, [factor.id]: opt.id }))}
                className="btn btn-sm"
                style={{
                  background: selections[factor.id] === opt.id ? 'var(--text-primary)' : 'transparent',
                  color: selections[factor.id] === opt.id ? '#fff' : 'var(--text-secondary)',
                  border: `1px solid ${selections[factor.id] === opt.id ? 'var(--text-primary)' : 'var(--border-strong)'}`,
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      <hr className="divider" style={{ margin: 'var(--space-4) 0' }} />
      <div className="flex justify-between items-center">
        <span className="body-text">Предварительная оценка</span>
        <span style={{ fontSize: 22, fontWeight: 650 }}>
          от {new Intl.NumberFormat('ru-RU').format(total)} ₽
        </span>
      </div>
    </div>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = getServiceBySlug(slug ?? '');

  if (!service) {
    return (
      <div>
        <h2>Услуга не найдена</h2>
        <p className="body-text" style={{ margin: 'var(--space-4) 0' }}>
          Проверьте ссылку или посмотрите полный каталог услуг.
        </p>
        <Link to="/services" className="btn btn-secondary">
          К каталогу услуг
        </Link>
      </div>
    );
  }

  const category = getCategoryById(service.category);

  return (
    <div>
      <div className="small-text" style={{ marginBottom: 'var(--space-4)' }}>
        <Link to="/services" style={{ color: 'var(--text-secondary)' }}>
          Услуги
        </Link>
        {category && (
          <>
            {' / '}
            <Link to={`/services/${category.id}`} style={{ color: 'var(--text-secondary)' }}>
              {category.label}
            </Link>
          </>
        )}
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.6fr 1fr', gap: 'var(--space-8)' }} id="service-detail-grid">
        <div className="text-col" style={{ maxWidth: 680 }}>
          <h1 style={{ fontSize: 30, marginBottom: 'var(--space-4)' }}>{service.title}</h1>
          <p className="lead" style={{ marginBottom: 'var(--space-6)' }}>{service.shortResult}</p>

          <h4 style={{ marginBottom: 'var(--space-2)' }}>Для кого подходит</h4>
          <p className="body-text" style={{ marginBottom: 'var(--space-6)' }}>{service.forWhom}</p>

          <h4 style={{ marginBottom: 'var(--space-3)' }}>Какие задачи решает</h4>
          <ul style={{ margin: '0 0 var(--space-6)', paddingLeft: 20 }}>
            {service.tasks.map((t) => (
              <li key={t} className="body-text" style={{ marginBottom: 6 }}>{t}</li>
            ))}
          </ul>

          <div className="grid grid-2" style={{ marginBottom: 'var(--space-6)' }}>
            <div>
              <h4 style={{ marginBottom: 'var(--space-3)' }}>Входит в стоимость</h4>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {service.included.map((i) => (
                  <li key={i} className="body-text" style={{ marginBottom: 6 }}>{i}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: 'var(--space-3)' }}>Не входит в стоимость</h4>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {service.excluded.map((i) => (
                  <li key={i} className="body-text" style={{ marginBottom: 6 }}>{i}</li>
                ))}
              </ul>
            </div>
          </div>

          <h4 style={{ marginBottom: 'var(--space-2)' }}>Результат для клиента</h4>
          <p className="body-text" style={{ marginBottom: 'var(--space-6)' }}>{service.result}</p>

          {service.priceDependsOn.length > 0 && (
            <>
              <h4 style={{ marginBottom: 'var(--space-3)' }}>От чего зависит итоговая цена</h4>
              <ul style={{ margin: '0 0 var(--space-6)', paddingLeft: 20 }}>
                {service.priceDependsOn.map((d) => (
                  <li key={d} className="body-text" style={{ marginBottom: 6 }}>{d}</li>
                ))}
              </ul>
            </>
          )}

          {service.calcFactors && (
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <Calculator base={service.price ?? 0} factors={service.calcFactors} />
            </div>
          )}
        </div>

        <div>
          <div className="bento-card" style={{ position: 'sticky', top: 0 }}>
            <PriceTag service={service} size="lg" />
            {service.timeline && (
              <p className="small-text" style={{ marginTop: 'var(--space-3)' }}>
                Срок: {service.timeline}
              </p>
            )}
            <button
              onClick={() => navigate(`/order?service=${service.slug}`)}
              className="btn btn-primary btn-block"
              style={{ marginTop: 'var(--space-5)' }}
            >
              Заказать услугу
            </button>
            <p className="small-text" style={{ marginTop: 'var(--space-3)' }}>
              Цены — ориентировочные начальные значения и подтверждаются на этапе обсуждения проекта.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          #service-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
