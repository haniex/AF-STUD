import { PortfolioProject } from '../data/types';

function Browser({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: '#fff',
      }}
    >
      <div
        className="flex items-center gap-2"
        style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)', background: '#f4f2ee' }}
      >
        <span style={{ width: 7, height: 7, borderRadius: 99, background: '#d8d4cc' }} />
        <span style={{ width: 7, height: 7, borderRadius: 99, background: '#d8d4cc' }} />
        <span style={{ width: 7, height: 7, borderRadius: 99, background: '#d8d4cc' }} />
      </div>
      <div style={{ padding: 14 }}>{children}</div>
    </div>
  );
}

function Bar({ w, h = 8, color = 'var(--border-strong)' }: { w: string | number; h?: number; color?: string }) {
  return <div style={{ width: w, height: h, borderRadius: 4, background: color }} />;
}

function SiteMock() {
  return (
    <Browser>
      <div className="flex-col gap-3">
        <div className="flex justify-between items-center">
          <Bar w={60} h={10} color="var(--text-primary)" />
          <div className="flex gap-2">
            <Bar w={28} />
            <Bar w={28} />
            <Bar w={28} />
          </div>
        </div>
        <Bar w="80%" h={14} />
        <Bar w="55%" />
        <div className="grid grid-3" style={{ gap: 8, marginTop: 4 }}>
          <Bar w="100%" h={40} color="var(--accent-tint)" />
          <Bar w="100%" h={40} color="var(--border)" />
          <Bar w="100%" h={40} color="var(--border)" />
        </div>
      </div>
    </Browser>
  );
}

function DashboardMock() {
  return (
    <Browser>
      <div className="flex gap-3">
        <div className="flex-col gap-2" style={{ width: '28%' }}>
          <Bar w="100%" h={10} />
          <Bar w="70%" />
          <Bar w="80%" />
          <Bar w="60%" />
        </div>
        <div className="flex-col gap-2" style={{ flex: 1 }}>
          <div className="grid grid-2" style={{ gap: 8 }}>
            <Bar w="100%" h={34} color="var(--accent-tint)" />
            <Bar w="100%" h={34} color="var(--border)" />
          </div>
          <Bar w="100%" h={60} color="var(--border)" />
        </div>
      </div>
    </Browser>
  );
}

function PipelineMock() {
  const stages = ['Вход', 'Обработка', 'Результат'];
  return (
    <Browser>
      <div className="flex items-center justify-between gap-2">
        {stages.map((s, i) => (
          <div key={s} className="flex items-center" style={{ flex: i < stages.length - 1 ? '1 1 auto' : '0 0 auto', gap: 8 }}>
            <div
              className="flex-col items-center"
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '14px 8px',
                borderRadius: 8,
                background: i === 1 ? 'var(--accent-tint)' : 'var(--bg)',
                border: '1px solid var(--border)',
              }}
            >
              <span className="small-text" style={{ fontWeight: 600, color: i === 1 ? 'var(--accent)' : 'var(--text-secondary)' }}>
                {s}
              </span>
            </div>
            {i < stages.length - 1 && <span style={{ color: 'var(--text-muted)' }}>→</span>}
          </div>
        ))}
      </div>
    </Browser>
  );
}

function ChatMock() {
  return (
    <Browser>
      <div className="flex-col gap-2">
        <div style={{ alignSelf: 'flex-start', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', maxWidth: '70%' }}>
          <Bar w={120} h={8} />
        </div>
        <div style={{ alignSelf: 'flex-end', background: 'var(--accent-tint)', borderRadius: 8, padding: '8px 12px', maxWidth: '70%' }}>
          <Bar w={90} h={8} color="var(--accent)" />
        </div>
        <div style={{ alignSelf: 'flex-start', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', maxWidth: '80%' }}>
          <Bar w={150} h={8} />
        </div>
      </div>
    </Browser>
  );
}

function DocsMock() {
  return (
    <Browser>
      <div className="flex gap-3">
        <div className="flex-col gap-2" style={{ width: '45%' }}>
          <Bar w="100%" h={50} color="var(--border)" />
          <Bar w="70%" />
          <Bar w="50%" />
        </div>
        <div className="flex items-center" style={{ color: 'var(--text-muted)' }}>→</div>
        <div className="flex-col gap-2" style={{ flex: 1 }}>
          <Bar w="100%" h={10} color="var(--accent-tint)" />
          <Bar w="90%" />
          <Bar w="95%" />
          <Bar w="60%" />
        </div>
      </div>
    </Browser>
  );
}

const MOCKS: Record<PortfolioProject['mock'], () => JSX.Element> = {
  site: SiteMock,
  dashboard: DashboardMock,
  automation: PipelineMock,
  chat: ChatMock,
  docs: DocsMock,
};

export function ProjectMock({ type }: { type: PortfolioProject['mock'] }) {
  const Mock = MOCKS[type];
  return <Mock />;
}
