import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SITE } from '../data/siteConfig';

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 13l-2.5-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="white" strokeWidth="1.5" />
      <path d="M3.5 6l6.5 5 6.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TopBar({ mobileAction }: { mobileAction?: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const title = SITE.sectionTitles[location.pathname] ?? SITE.brandName;

  function handleSearch(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/services?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <>
      <div className="mobile-topbar">
        {mobileAction}
        <span className="topbar-title" style={{ fontSize: 17 }}>{title}</span>
        <a href={SITE.contact.telegramUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Написать в Telegram">
          <MailIcon />
        </a>
      </div>

      <div className="topbar">
        <div className="flex items-center gap-4" style={{ minWidth: 0 }}>
          <span className="topbar-title">{title}</span>
          <span className="availability-pill">
            <span className="availability-dot" />
            {SITE.availability}
          </span>
        </div>

        <div className="flex items-center gap-3" style={{ flex: 1, justifyContent: 'flex-end' }}>
          <div className="topbar-search">
            <SearchIcon />
            <input
              placeholder="Поиск по услугам"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
              aria-label="Поиск по услугам"
            />
          </div>
          <div className="topbar-actions">
            <a href={SITE.contact.telegramUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Написать в Telegram">
              <MailIcon />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
