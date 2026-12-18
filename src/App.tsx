import { useEffect, useState } from 'react';
import { EventSlug } from './data/eventData';
import { SiteHeader } from './components/SiteHeader';
import { RegistrationModal } from './components/RegistrationModal';
import { MunPage } from './pages/MunPage';
import { AippmPage } from './pages/AippmPage';

function resolveInitialPage(): EventSlug {
  if (typeof window === 'undefined') return 'unhrc';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.includes('aippm') || hash.includes('aippm')) {
    return 'aippm';
  }
  return 'unhrc';
}

export default function App() {
  const [activePage, setActivePage] = useState<EventSlug>(resolveInitialPage);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [preselectedOption, setPreselectedOption] = useState('');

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
    document.title =
      activePage === 'unhrc'
        ? 'UNHRC — Model United Nations'
        : 'AIPPM — Model United Nations';
  }, [activePage]);

  const handleNavigatePage = (slug: EventSlug) => {
    setActivePage(slug);
    try {
      window.history.pushState({}, '', `/${slug}`);
    } catch {
      window.location.hash = `#${slug}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRegister = (option?: string) => {
    setPreselectedOption(option ?? '');
    setRegisterOpen(true);
  };

  return (
    <div className="min-h-svh md:h-svh md:overflow-hidden flex flex-col bg-[#090909] text-[#F0EEE9]">
      <SiteHeader
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onOpenRegister={() => handleOpenRegister()}
      />

      <div key={activePage} className="flex-1 flex flex-col min-h-0 page-enter">
        {activePage === 'unhrc' ? (
          <MunPage
            onOpenRegister={handleOpenRegister}
            onSwitchCommittee={() => handleNavigatePage('aippm')}
          />
        ) : (
          <AippmPage
            onOpenRegister={handleOpenRegister}
            onSwitchCommittee={() => handleNavigatePage('unhrc')}
          />
        )}
      </div>

      <RegistrationModal
        isOpen={registerOpen}
        initialEvent={activePage}
        preselectedOption={preselectedOption}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
