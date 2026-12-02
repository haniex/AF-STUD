import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getServiceBySlug } from '../data/services';
import { SITE } from '../data/siteConfig';

// ============================================================================
// СТАТИЧЕСКАЯ ВЕРСИЯ ФОРМЫ ЗАКАЗА (для GitHub Pages)
// У статического хостинга нет backend, поэтому заявка не может быть
// сохранена на сервере (как в версии внутри Quick, где это делал Page
// Storage). Вместо этого при отправке:
//   1) открывается почтовый клиент пользователя с готовым письмом на
//      email из SITE.contact.email — это реальная рабочая отправка;
//   2) дополнительно текст заявки можно скопировать и прислать в Telegram.
// Если вы захотите делать это через выделенный backend или сервис формы
// (например Formspree) — замените handleSubmit на вызов fetch(...) к
// вашему обработчику.
// ============================================================================

type TaskType =
  | 'automation'
  | 'web-development'
  | 'web-apps'
  | 'website-redesign'
  | 'integrations'
  | 'support'
  | 'other';

const TASK_OPTIONS: { id: TaskType; label: string }[] = [
  { id: 'automation', label: 'Автоматизация бизнеса' },
  { id: 'web-development', label: 'Разработка сайта' },
  { id: 'web-apps', label: 'Создание веб-приложения' },
  { id: 'website-redesign', label: 'Улучшение существующего сайта' },
  { id: 'integrations', label: 'Интеграции' },
  { id: 'support', label: 'Техническая поддержка' },
  { id: 'other', label: 'Другая задача' },
];

const CONTACT_METHODS = ['Email', 'Telegram', 'Любой удобный'];

function StepDots({ step }: { step: number }) {
  return (
    <div className="flex gap-2" style={{ marginBottom: 'var(--space-6)' }}>
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            background: n <= step ? 'var(--accent)' : 'var(--border)',
          }}
        />
      ))}
    </div>
  );
}

export function Order() {
  const [searchParams] = useSearchParams();
  const preselectedServiceSlug = searchParams.get('service') ?? '';
  const preselectedService = getServiceBySlug(preselectedServiceSlug);

  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const [taskType, setTaskType] = useState<TaskType | ''>(
    (preselectedService?.category as TaskType) ?? ''
  );
  const [description, setDescription] = useState('');
  const [existingSiteUrl, setExistingSiteUrl] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [briefUrl, setBriefUrl] = useState('');
  const [name, setName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [contactMethod, setContactMethod] = useState(CONTACT_METHODS[0]);

  const taskLabel = useMemo(
    () => TASK_OPTIONS.find((t) => t.id === taskType)?.label ?? '',
    [taskType]
  );

  const step1Valid = taskType !== '';
  const step2Valid = description.trim().length > 0;
  const step3Valid = name.trim().length > 0 && contactValue.trim().length > 0;

  const summaryText = useMemo(() => {
    const lines = [
      `Задача: ${taskLabel}`,
      preselectedService ? `Услуга: ${preselectedService.title}` : null,
      `Описание: ${description}`,
      existingSiteUrl ? `Текущий сайт: ${existingSiteUrl}` : null,
      budget ? `Бюджет: ${budget}` : null,
      deadline ? `Срок: ${deadline}` : null,
      briefUrl ? `Материалы: ${briefUrl}` : null,
      `Имя: ${name}`,
      `Контакт: ${contactMethod} — ${contactValue}`,
    ].filter(Boolean);
    return lines.join('\n');
  }, [taskLabel, preselectedService, description, existingSiteUrl, budget, deadline, briefUrl, name, contactMethod, contactValue]);

  function handleSubmit() {
    const subject = encodeURIComponent(`Заявка с сайта: ${taskLabel}`);
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:${SITE.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (sent) {
    return (
      <div className="bento-card fade-in" style={{ maxWidth: 560, margin: '0 auto' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 99,
            background: 'var(--success-tint)',
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--space-5)',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M5 11l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 style={{ marginBottom: 'var(--space-3)', textAlign: 'center' }}>Письмо подготовлено</h2>
        <p className="body-text" style={{ marginBottom: 'var(--space-5)', textAlign: 'center' }}>
          Должен открыться ваш почтовый клиент с готовым письмом на {SITE.contact.email} — отправьте его, чтобы
          заявка дошла. Если клиент не открылся, скопируйте текст заявки ниже и отправьте его сами на email
          или в Telegram {SITE.contact.telegram}.
        </p>
        <div className="field">
          <label>Текст заявки</label>
          <textarea className="textarea" readOnly value={summaryText} style={{ minHeight: 160 }} />
        </div>
        <div className="flex gap-3 wrap">
          <button className="btn btn-secondary" onClick={handleCopy}>
            {copied ? 'Скопировано' : 'Скопировать текст'}
          </button>
          <a href={SITE.contact.telegramUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
            Открыть Telegram
          </a>
          <Link to="/" className="btn btn-primary">
            На главную
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bento-card" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 style={{ fontSize: 26, marginBottom: 'var(--space-2)' }}>Заказать услугу</h1>
      <p className="body-text" style={{ marginBottom: 'var(--space-6)' }}>
        Три коротких шага — без десятков полей.
      </p>

      <StepDots step={step} />

      {step === 1 && (
        <div>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Что вам нужно?</h3>
          <div className="option-grid" style={{ marginBottom: 'var(--space-6)' }}>
            {TASK_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setTaskType(opt.id)}
                className={`option-card${taskType === opt.id ? ' is-selected' : ''}`}
              >
                <span style={{ fontWeight: 600 }}>{opt.label}</span>
              </button>
            ))}
          </div>
          <button className="btn btn-primary" disabled={!step1Valid} onClick={() => setStep(2)}>
            Продолжить
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Детали задачи</h3>
          {preselectedService && (
            <div className="badge" style={{ marginBottom: 'var(--space-4)' }}>
              Услуга: {preselectedService.title}
            </div>
          )}
          <div className="field">
            <label>Краткое описание задачи</label>
            <textarea
              className="textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Опишите, что нужно сделать, своими словами"
            />
          </div>
          <div className="field">
            <label>Ссылка на существующий сайт (если есть)</label>
            <input className="input" value={existingSiteUrl} onChange={(e) => setExistingSiteUrl(e.target.value)} placeholder="https://" />
          </div>
          <div className="grid grid-2">
            <div className="field">
              <label>Желаемый бюджет</label>
              <input className="input" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Например, 50 000 ₽" />
            </div>
            <div className="field">
              <label>Желаемый срок</label>
              <input className="input" value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="Например, 3 недели" />
            </div>
          </div>
          <div className="field">
            <label>Ссылка на ТЗ или материалы (если есть)</label>
            <input
              className="input"
              value={briefUrl}
              onChange={(e) => setBriefUrl(e.target.value)}
              placeholder="Ссылка на Google Диск, Яндекс Диск и т.п."
            />
            <span className="hint">Если файл негде разместить — опишите детали в поле выше.</span>
          </div>
          <div className="flex gap-3" style={{ marginTop: 'var(--space-5)' }}>
            <button className="btn btn-secondary" onClick={() => setStep(1)}>Назад</button>
            <button className="btn btn-primary" disabled={!step2Valid} onClick={() => setStep(3)}>
              Продолжить
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Контакты</h3>
          <div className="field">
            <label>Имя</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Как к вам обращаться" />
          </div>
          <div className="field">
            <label>Удобный способ связи</label>
            <div className="flex gap-2 wrap">
              {CONTACT_METHODS.map((m) => (
                <button key={m} onClick={() => setContactMethod(m)} className={`chip${contactMethod === m ? ' is-active' : ''}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label>Email или Telegram</label>
            <input className="input" value={contactValue} onChange={(e) => setContactValue(e.target.value)} placeholder="you@example.com или @username" />
          </div>

          <div className="bento-card bento-card--muted" style={{ marginBottom: 'var(--space-5)' }}>
            <h4 style={{ marginBottom: 'var(--space-3)' }}>Резюме заявки</h4>
            <dl className="small-text" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', rowGap: 6 }}>
              <dt>Задача</dt><dd>{taskLabel}</dd>
              <dt>Описание</dt><dd>{description || '—'}</dd>
              <dt>Бюджет</dt><dd>{budget || '—'}</dd>
              <dt>Срок</dt><dd>{deadline || '—'}</dd>
            </dl>
          </div>

          <p className="small-text" style={{ marginBottom: 'var(--space-4)' }}>
            После нажатия кнопки откроется ваш почтовый клиент с готовым письмом на {SITE.contact.email}.
          </p>

          <div className="flex gap-3">
            <button className="btn btn-secondary" onClick={() => setStep(2)}>Назад</button>
            <button className="btn btn-primary" disabled={!step3Valid} onClick={handleSubmit}>
              Отправить заявку на email
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
