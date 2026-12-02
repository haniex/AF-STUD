export function PanelHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="text-col" style={{ maxWidth: 640 }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 style={{ fontSize: 26 }}>{title}</h2>
      {description && (
        <p className="body-text" style={{ marginTop: 'var(--space-3)' }}>
          {description}
        </p>
      )}
    </div>
  );
}
