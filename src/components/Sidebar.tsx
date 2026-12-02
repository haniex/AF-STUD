import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../data/siteConfig';

const ICONS: Record<string, JSX.Element> = {
  overview: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="2.5" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.5" y="11" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="11" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  services: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.5l6.5 3.3v8.4L10 17.5l-6.5-3.3V5.8L10 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 10v7.5M3.5 5.8 10 10l6.5-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  pricing: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.5v15M14 5.5h-5.2a2.3 2.3 0 0 0 0 4.6h2.4a2.3 2.3 0 0 1 0 4.6H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  portfolio: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="6" width="15" height="10.5" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 6V4.8a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5V6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  about: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.8 17c0-3 2.8-5.3 6.2-5.3s6.2 2.3 6.2 5.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  support: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.5l6 2.6v4.3c0 4.3-2.7 6.6-6 7.7-3.3-1.1-6-3.4-6-7.7V5.1l6-2.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7.5 10l1.7 1.7 3.3-3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  order: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 3.5h12v13l-3-2-3 2-3-2-3 2v-13Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7 8h6M7 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  return (
    <nav className="sidebar-nav">
      {SITE.nav.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          onClick={onNavigate}
          className={`sidebar-link${location.pathname === item.href ? ' is-active' : ''}`}
        >
          {ICONS[item.key]}
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark">{SITE.brandInitial}</span>
        <span style={{ fontWeight: 650, fontSize: 15.5 }}>{SITE.brandName}</span>
      </div>

      <SidebarNav />

      <div className="sidebar-footer">
        <div className="sidebar-profile">
          <span className="sidebar-avatar">{SITE.brandInitial}</span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap' }}>{SITE.brandName}</div>
            <div className="small-text" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Независимый специалист
            </div>
          </div>
        </div>
        <a href={SITE.contact.telegramUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-block btn-sm">
          Написать в Telegram
        </a>
      </div>
    </aside>
  );
}
