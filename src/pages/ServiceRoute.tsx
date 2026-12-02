import { useParams } from 'react-router-dom';
import { CATEGORIES, getServiceBySlug } from '../data/services';
import { Services } from './Services';
import { ServiceDetail } from './ServiceDetail';

// Отдельная ссылка /services/:slug ведёт либо на категорию (фильтр каталога),
// либо на конкретную услугу — так можно отправить клиенту прямую ссылку
// на нужное предложение.
export function ServiceRoute() {
  const { slug } = useParams();
  const isCategory = CATEGORIES.some((c) => c.id === slug);
  if (isCategory) return <Services />;
  const service = getServiceBySlug(slug ?? '');
  if (service) return <ServiceDetail />;
  return <ServiceDetail />; // показывает корректное сообщение "услуга не найдена"
}
