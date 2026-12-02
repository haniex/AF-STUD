import { useState } from 'react';
import { FaqItem } from '../data/types';

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 150ms ease', flexShrink: 0 }}
      aria-hidden="true"
    >
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex justify-between items-center gap-4"
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          padding: 'var(--space-5) 0',
          textAlign: 'left',
          color: 'var(--text-primary)',
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 16 }}>{item.question}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <p className="body-text" style={{ paddingBottom: 'var(--space-5)', margin: 0, maxWidth: 640 }}>
          {item.answer}
        </p>
      )}
    </div>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <FaqRow key={item.question} item={item} />
      ))}
    </div>
  );
}
