import { PROCESS_STEPS } from '../data/process';

export function ProcessSteps() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--space-5)',
      }}
      className="process-grid"
    >
      {PROCESS_STEPS.map((step) => (
        <div key={step.id}>
          <div
            className="small-text"
            style={{
              fontWeight: 700,
              color: 'var(--dark-text-secondary)',
              marginBottom: 'var(--space-2)',
            }}
          >
            {step.id.padStart(2, '0')}
          </div>
          <h4 style={{ marginBottom: 'var(--space-2)', color: 'var(--dark-text)' }}>{step.title}</h4>
          <p className="small-text" style={{ color: 'var(--dark-text-secondary)' }}>{step.description}</p>
        </div>
      ))}
      <style>{`
        @media (max-width: 960px) {
          .process-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
