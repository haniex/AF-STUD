import { Service } from '../data/types';

function formatRub(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
}

export function priceLabel(service: Pick<Service, 'priceModel' | 'price' | 'priceNote'>): string {
  switch (service.priceModel) {
    case 'fixed':
      return service.price != null ? formatRub(service.price) : '—';
    case 'from':
      return service.price != null ? `от ${formatRub(service.price)}` : '—';
    case 'monthly-from':
      return service.price != null ? `от ${formatRub(service.price)} / мес` : '—';
    case 'custom':
    default:
      return 'Индивидуально';
  }
}

export function PriceTag({ service, size = 'md' }: { service: Service; size?: 'sm' | 'md' | 'lg' }) {
  const fontSize = size === 'lg' ? 24 : size === 'sm' ? 15 : 18;
  return (
    <div>
      <div style={{ fontSize, fontWeight: 650, color: 'var(--text-primary)' }}>
        {priceLabel(service)}
      </div>
      {service.priceNote && size !== 'sm' && (
        <div className="small-text" style={{ marginTop: 2 }}>
          {service.priceNote}
        </div>
      )}
    </div>
  );
}
