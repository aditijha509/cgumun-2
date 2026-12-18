import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EventSlug, SITE_META } from '../data/eventData';

interface SiteHeaderProps {
  activePage: EventSlug;
  onNavigatePage: (slug: EventSlug) => void;
  onOpenRegister: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activePage,
  onNavigatePage,
  onOpenRegister,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handlePageSwitch = (slug: EventSlug) => {
    onNavigatePage(slug);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 shrink-0 border-b border-[#F0EEE9]/15 bg-[#151515]/60 backdrop-blur-md">
      <div className="mx-auto flex h-[clamp(4rem,7.2vh,5.5rem)] w-full items-center justify-between gap-4 sm:gap-8 px-5 sm:px-[4.2vw]">
        {/* Zone 1: Overall Event Wordmark */}
        <button
          type="button"
          onClick={() => handlePageSwitch(activePage)}
          className="font-serif text-[clamp(1rem,min(1.85vw,3.3vh),1.85rem)] font-semibold tracking-[0.11em] text-[#F0EEE9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9]"
        >
          {SITE_META.parentEventName}
        </button>

        {/* Zone 2: Committee Switcher (inside Model United Nations) */}
        <nav
          aria-label="Committee navigation"
          className="hidden md:flex h-full items-center gap-[clamp(1.75rem,3vw,3.5rem)] text-[clamp(0.8rem,min(1.22vw,2.2vh),1.15rem)] tracking-[0.08em]"
        >
          <button
            type="button"
            onClick={() => handlePageSwitch('unhrc')}
            aria-current={activePage === 'unhrc' ? 'page' : undefined}
            className={`relative flex h-full items-center gap-2 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
              activePage === 'unhrc'
                ? 'text-[#F0EEE9] font-medium'
                : 'text-[#929292] hover:text-[#F0EEE9]'
            }`}
          >
            <span className="font-mono text-[0.78em] text-[#852D35]">01</span>
            <span>UNHRC</span>
            {activePage === 'unhrc' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#852D35]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handlePageSwitch('aippm')}
            aria-current={activePage === 'aippm' ? 'page' : undefined}
            className={`relative flex h-full items-center gap-2 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
              activePage === 'aippm'
                ? 'text-[#F0EEE9] font-medium'
                : 'text-[#929292] hover:text-[#F0EEE9]'
            }`}
          >
            <span className="font-mono text-[0.78em] text-[#852D35]">02</span>
            <span>AIPPM</span>
            {activePage === 'aippm' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#852D35]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Register CTA (+ mobile drawer toggle) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRegister}
            className="border border-[#F0EEE9] bg-[#F0EEE9] px-[clamp(1rem,min(2.1vw,3.6vh),2.25rem)] py-[clamp(0.5rem,min(0.95vw,1.65vh),1rem)] font-mono text-[clamp(0.7rem,min(1.15vw,2.05vh),1.05rem)] font-medium tracking-[0.12em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#852D35]"
          >
            REGISTER
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex md:hidden h-10 w-10 items-center justify-center border border-[#303030] text-[#F0EEE9] hover:border-[#F0EEE9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#303030] bg-[#090909] px-5 py-5">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#929292] mb-3">
            COMMITTEES
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handlePageSwitch('unhrc')}
              className={`text-left font-serif text-xl tracking-wide cursor-pointer ${
                activePage === 'unhrc'
                  ? 'text-[#F0EEE9] underline underline-offset-8 decoration-[#852D35]'
                  : 'text-[#929292]'
              }`}
            >
              01 · UNHRC (Human Rights Council)
            </button>
            <button
              type="button"
              onClick={() => handlePageSwitch('aippm')}
              className={`text-left font-serif text-xl tracking-wide cursor-pointer ${
                activePage === 'aippm'
                  ? 'text-[#F0EEE9] underline underline-offset-8 decoration-[#852D35]'
                  : 'text-[#929292]'
              }`}
            >
              02 · AIPPM (Political Parties Meet)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
