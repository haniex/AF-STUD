import { Link } from 'react-router-dom';
import { getServicesByCategory } from '../data/services';
import { PanelHeading } from '../components/PanelHeading';
import { PriceTag } from '../components/PriceTag';

const HOW_IT_WORKS = [
  {
    title: 'Как принимаются обращения',
    description: 'Обращения отправляются в Telegram или на email — туда же, где обсуждался проект. Отдельная система тикетов не требуется.',
  },
  {
    title: 'Как согласуются сроки',
    description: 'Срок реакции на обращение обсуждается при подключении поддержки и зависит от выбранного варианта.',
  },
  {
    title: 'Как формируется ежемесячная стоимость',
    description: 'Стоимость зависит от объёма и сложности проекта и фиксируется до начала обслуживания — без изменений в одностороннем порядке.',
  },
  {
    title: 'Что оплачивается дополнительно',
    description: 'Работы за пределами согласованного объёма — например, разработка новых крупных функций — оцениваются и согласовываются отдельно.',
  },
];

export function Support() {
  const supportServices = getServicesByCategory('support');

  return (
    <div>
      <PanelHeading
        eyebrow="Техническая поддержка"
        title="Абонентское обслуживание"
        description="Поддержка подключается по желанию после завершения проекта. Это не экстренная служба 24/7, а регулярное сопровождение в рабочее время."
      />

      <div className="grid grid-3" style={{ margin: 'var(--space-6) 0 var(--space-8)' }}>
        {supportServices.map((s) => (
          <div key={s.slug} className="bento-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h4 style={{ marginBottom: 'var(--space-2)' }}>{s.title}</h4>
            <p className="small-text" style={{ marginBottom: 'var(--space-4)' }}>{s.shortResult}</p>
            <ul style={{ margin: '0 0 var(--space-4)', paddingLeft: 18 }}>
              {s.tasks.map((t) => (
                <li key={t} className="small-text" style={{ marginBottom: 4 }}>{t}</li>
              ))}
            </ul>
            <div style={{ marginTop: 'auto' }}>
              <PriceTag service={s} />
              <Link to={`/services/${s.slug}`} className="btn btn-secondary btn-block" style={{ marginTop: 'var(--space-4)' }}>
                Подробнее
              </Link>
            </div>
          </div>
        ))}
      </div>

      <PanelHeading title="Как это устроено" />
      <div className="grid grid-2" style={{ marginTop: 'var(--space-5)' }}>
        {HOW_IT_WORKS.map((item) => (
          <div key={item.title}>
            <h4 style={{ marginBottom: 8 }}>{item.title}</h4>
            <p className="body-text">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="bento-card bento-card--dark" style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
        <h3 style={{ marginBottom: 'var(--space-3)', color: 'var(--dark-text)' }}>Нужна поддержка для вашего проекта?</h3>
        <Link to="/order?service=basic-support" className="btn btn-invert">
          Подключить поддержку
        </Link>
      </div>
    </div>
  );
}
