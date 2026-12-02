import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BackgroundScene } from './BackgroundScene';
import { Sidebar, SidebarNav } from './Sidebar';
import { TopBar } from './TopBar';
import { SITE } from '../data/siteConfig';

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  return (
    <div className="workspace-page">
      <BackgroundScene />
      <a href="#main-content" className="skip-link">
        Перейти к содержанию
      </a>

      <div className="workspace-frame">
        <Sidebar />

        <div className="workspace-main">
          <TopBar
            mobileAction={
              <button
                className="icon-btn"
                style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}
                onClick={() => setDrawerOpen(true)}
                aria-label="Открыть меню"
              >
                <MenuIcon />
              </button>
            }
          />
          <div className="workspace-scroll" id="main-content">
            <div className="workspace-content fade-in">{children}</div>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <>
          <div className="mobile-drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <div className="mobile-drawer">
            <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-5)' }}>
              <div className="flex items-center gap-2">
                <span className="sidebar-brand-mark">{SITE.brandInitial}</span>
                <span style={{ fontWeight: 650 }}>{SITE.brandName}</span>
              </div>
              <button
                className="icon-btn"
                style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}
                onClick={() => setDrawerOpen(false)}
                aria-label="Закрыть меню"
              >
                <CloseIcon />
              </button>
            </div>
            <SidebarNav onNavigate={() => setDrawerOpen(false)} />
            <div style={{ marginTop: 'var(--space-5)' }}>
              <a href={SITE.contact.telegramUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-block">
                Написать в Telegram
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
