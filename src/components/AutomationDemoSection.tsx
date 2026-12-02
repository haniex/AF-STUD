import { useState } from 'react';
import { AUTOMATION_DEMOS } from '../data/automationDemos';

function StageLabel({ label, color }: { label: string; color: string }) {
  return (
    <div
      className="small-text"
      style={{ fontWeight: 700, color, marginBottom: 4, textTransform: 'none' }}
    >
      {label}
    </div>
  );
}

export function AutomationDemoSection() {
  const [activeId, setActiveId] = useState(AUTOMATION_DEMOS[0].id);
  const active = AUTOMATION_DEMOS.find((d) => d.id === activeId)!;

  return (
    <div>
      <div className="flex gap-2 wrap" style={{ marginBottom: 'var(--space-6)' }}>
        {AUTOMATION_DEMOS.map((demo) => (
          <button
            key={demo.id}
            onClick={() => setActiveId(demo.id)}
            className="btn btn-sm"
            style={{
              background: demo.id === activeId ? 'var(--text-primary)' : 'transparent',
              color: demo.id === activeId ? '#fff' : 'var(--text-secondary)',
              border: `1px solid ${demo.id === activeId ? 'var(--text-primary)' : 'var(--border-strong)'}`,
            }}
          >
            {demo.title}
          </button>
        ))}
      </div>

      <div className="card automation-flow" key={active.id}>
        <div className="flex-col" style={{ padding: 'var(--space-3)' }}>
          <StageLabel label="Входные данные" color="var(--text-muted)" />
          <p className="body-text">{active.input}</p>
        </div>
        <div className="automation-arrow flex items-center" style={{ color: 'var(--text-muted)' }}>→</div>
        <div
          className="flex-col"
          style={{ padding: 'var(--space-3)', background: 'var(--accent-tint)', borderRadius: 'var(--radius-md)' }}
        >
          <StageLabel label="Обработка" color="var(--accent)" />
          <p className="body-text" style={{ color: 'var(--text-primary)' }}>{active.processing}</p>
        </div>
        <div className="automation-arrow flex items-center" style={{ color: 'var(--text-muted)' }}>→</div>
        <div className="flex-col" style={{ padding: 'var(--space-3)' }}>
          <StageLabel label="Результат" color="var(--success)" />
          <p className="body-text">{active.output}</p>
        </div>
      </div>
    </div>
  );
}
