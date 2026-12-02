import { Link } from 'react-router-dom';
import { PanelHeading } from '../components/PanelHeading';
import { ProcessSteps } from '../components/ProcessSteps';
import { SITE } from '../data/siteConfig';

const TECH_AREAS = [
  'Веб-разработка (React, TypeScript)',
  'Автоматизация и интеграции через API',
  'Работа с AI-инструментами и ассистентами',
  'Обработка документов и структурированных данных',
];

const APPROACH = [
  {
    title: 'Разбор задачи, а не шаблон',
    description: 'Каждый проект начинается с уточнения реальной цели, а не с готового пакета услуг.',
  },
  {
    title: 'Понятная коммуникация',
    description: 'Все условия, сроки и объём работ фиксируются до начала — без недопониманий по ходу проекта.',
  },
  {
    title: 'Один контакт на всём проекте',
    description: 'Вопросы решаются напрямую, без передачи задачи между разными людьми.',
  },
];

export function About() {
  return (
    <div>
      <PanelHeading
        eyebrow="Обо мне"
        title="Независимый digital-специалист"
        description="Разрабатываю, автоматизирую и сопровождаю цифровые продукты для бизнеса и частных клиентов."
      />

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', marginTop: 'var(--space-6)' }} id="about-grid">
        <div>
          <h4 style={{ marginBottom: 'var(--space-3)' }}>Чем я занимаюсь</h4>
          <p className="body-text" style={{ marginBottom: 'var(--space-6)' }}>
            Веду проекты в пяти направлениях: AI и автоматизация бизнеса, разработка сайтов и веб-продуктов,
            улучшение существующих сайтов, интеграции между сервисами и техническая поддержка готовых решений.
            Это не случайный набор услуг, а связанные направления одной практики.
          </p>

          <h4 style={{ marginBottom: 'var(--space-3)' }}>Как я работаю с клиентами</h4>
          <p className="body-text" style={{ marginBottom: 'var(--space-6)' }}>
            Общение проходит напрямую — по email или в Telegram, без посредников. Перед началом работы
            обсуждаются цели, объём и стоимость, чтобы на старте не было недопониманий.
          </p>

          <h4 style={{ marginBottom: 'var(--space-3)' }}>Как организована поддержка</h4>
          <p className="body-text">
            После завершения проекта можно подключить один из вариантов технической поддержки — от базового
            обслуживания до постоянного развития продукта. Подробности — на странице поддержки.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: 'var(--space-3)' }}>Области работы</h4>
          <ul style={{ margin: '0 0 var(--space-6)', paddingLeft: 20 }}>
            {TECH_AREAS.map((t) => (
              <li key={t} className="body-text" style={{ marginBottom: 6 }}>{t}</li>
            ))}
          </ul>

          <h4 style={{ marginBottom: 'var(--space-3)' }}>Подход к работе</h4>
          <div className="flex-col gap-4">
            {APPROACH.map((a) => (
              <div key={a.title} className="bento-card">
                <h4 style={{ marginBottom: 6 }}>{a.title}</h4>
                <p className="small-text">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'var(--space-8)' }}>
        <PanelHeading eyebrow="Процесс" title="Как проходит работа над проектом" />
        <div className="bento-card bento-card--dark" style={{ marginTop: 'var(--space-5)' }}>
          <ProcessSteps />
        </div>
      </div>

      <div className="bento-card" style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
        <h3 style={{ marginBottom: 'var(--space-3)' }}>Готовы обсудить задачу?</h3>
        <p className="body-text" style={{ marginBottom: 'var(--space-5)' }}>
          Напишите в {SITE.contact.telegram} или на {SITE.contact.email} — либо оставьте заявку через форму.
        </p>
        <Link to="/order" className="btn btn-primary">
          Рассказать о проекте
        </Link>
      </div>

      <style>{`
        @media (max-width: 860px) {
          #about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
