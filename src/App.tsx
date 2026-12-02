/* Build prompt
 *
 * DIGITAL STUDIO WORKSPACE — премиальная интерактивная рабочая среда
 * независимого digital-специалиста: персональный сайт, каталог услуг,
 * портфолио, прайс-лист и оформление заказов в едином workspace-интерфейсе.
 *
 * Статическая версия для GitHub Pages: не использует серверное хранилище
 * (Page Storage доступен только внутри Quick) — заявка отправляется через
 * email/Telegram напрямую из браузера. Подробности — в README.md.
 *
 * Арт-дирекшн: Premium Minimal Glass Workspace. Светлая жемчужно-серая
 * палитра, графитовый текст, чёрный как единственный акцент. Плавающая
 * стеклянная рамка (backdrop-blur) на фоне мягких белых объёмных форм.
 * Постоянный левый сайдбар, топбар с поиском, асимметричная bento-сетка
 * на главном экране. Светлые и тёмные модули чередуются.
 *
 * Все данные — в data/*.ts, централизованно и редактируемо.
 */

import { Routes, Route, HashRouter } from 'react-router-dom';
import { WorkspaceShell } from './components/WorkspaceShell';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { ServiceRoute } from './pages/ServiceRoute';
import { Pricing } from './pages/Pricing';
import { Portfolio } from './pages/Portfolio';
import { PortfolioDetail } from './pages/PortfolioDetail';
import { About } from './pages/About';
import { Support } from './pages/Support';
import { Order } from './pages/Order';
import { NotFound } from './pages/NotFound';
import './styles/globals.css';

function AppContent() {
  return (
    <WorkspaceShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceRoute />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
        <Route path="/order" element={<Order />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </WorkspaceShell>
  );
}

export const App = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
