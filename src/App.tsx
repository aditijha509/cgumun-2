import { RegistrationDialog } from './components/RegistrationDialog';
import { useEffect, useState } from 'react';
import { AIPPM_DATA, EventSlug, IP_DATA, MUN_DATA, MUN_OVERVIEW_DATA } from './data/eventData';
import { SiteHeader } from './components/SiteHeader';
import { OverviewPage } from './pages/OverviewPage';
import { CommitteesPage } from './pages/CommitteesPage';
import { MunPage } from './pages/MunPage';
import { AippmPage } from './pages/AippmPage';
import { IpPage } from './pages/IpPage';
import { ContactPage } from './pages/ContactPage';
import { Analytics } from '@vercel/analytics/react';

function resolveInitialPage(): EventSlug {
  if (typeof window === 'undefined') return 'overview';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.includes('contact') || hash.includes('contact')) {
    return 'contact';
  }
  if (path.includes('committees') || hash.includes('committees')) {
    return 'committees';
  }
  if (path.includes('aippm') || hash.includes('aippm')) {
    return 'aippm';
  }
  if (path.includes('unhrc') || hash.includes('unhrc')) {
    return 'unhrc';
  }
  if (path === '/ip' || path.endsWith('/ip') || hash === '#ip') {
    return 'ip';
  }
  return 'overview';
}

export default function App() {
  const [activePage, setActivePage] = useState<EventSlug>(resolveInitialPage);

  useEffect(() => {
    const syncFromUrl = () => {
      setActivePage(resolveInitialPage());
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => {
      [
        MUN_OVERVIEW_DATA.heroImage,
        MUN_OVERVIEW_DATA.pillarImage,
        MUN_DATA.heroImage,
        AIPPM_DATA.heroImage,
        IP_DATA.heroImage,
      ].forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }, 350);
    return () => window.clearTimeout(preloadTimer);
  }, []);

  useEffect(() => {
    if (activePage === 'committees') {
      document.title = 'Committees — Model United Nations';
    } else if (activePage === 'unhrc') {
      document.title = 'UNHRC — Model United Nations';
    } else if (activePage === 'aippm') {
      document.title = 'AIPPM — Model United Nations';
    } else if (activePage === 'ip') {
      document.title = 'International Press — Model United Nations';
    } else if (activePage === 'contact') {
      document.title = 'Contact Us — Model United Nations';
    } else {
      document.title = 'Model United Nations — UNHRC, AIPPM & IP';
    }
  }, [activePage]);

  const handleNavigatePage = (slug: EventSlug) => {
    setActivePage(slug);
    const targetUrl = slug === 'overview' ? '/' : `/${slug}`;
    try {
      window.history.pushState({}, '', targetUrl);
    } catch {
      window.location.hash = slug === 'overview' ? '' : `#${slug}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [registering, setRegistering] = useState(false);
  const handleOpenRegister = () => {
    setRegistering(true);
  };

  return (
    <div className="min-h-svh flex flex-col bg-[#090909] text-[#F0EEE9]">
      {registering && (
        <RegistrationDialog committee={activePage.toUpperCase()} onClose={() => setRegistering(false)} />
      )}
      <SiteHeader
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
      />
      <Analytics />

      <div key={activePage} className="flex-1 flex flex-col min-h-0">
        {activePage === 'overview' ? (
          <OverviewPage
            onOpenRegister={handleOpenRegister}
            onNavigate={handleNavigatePage}
          />
        ) : activePage === 'committees' ? (
          <CommitteesPage
            onSelectCommittee={(slug) => handleNavigatePage(slug)}
          />
        ) : activePage === 'unhrc' ? (
          <MunPage
            onOpenRegister={handleOpenRegister}
            onSwitchCommittee={() => handleNavigatePage('committees')}
            onNavigatePage={handleNavigatePage}
          />
        ) : activePage === 'aippm' ? (
          <AippmPage
            onOpenRegister={handleOpenRegister}
            onSwitchCommittee={() => handleNavigatePage('committees')}
            onNavigatePage={handleNavigatePage}
          />
        ) : activePage === 'ip' ? (
          <IpPage
            onOpenRegister={handleOpenRegister}
            onSwitchCommittee={() => handleNavigatePage('committees')}
            onNavigatePage={handleNavigatePage}
          />
        ) : (
          <ContactPage onNavigatePage={handleNavigatePage} />
        )}
      </div>
    </div>
  );
}
