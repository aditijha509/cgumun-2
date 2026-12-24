import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EventSlug, SITE_META } from '../data/eventData';

interface SiteHeaderProps {
  activePage: EventSlug;
  onNavigatePage: (slug: EventSlug) => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activePage,
  onNavigatePage,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handlePageSwitch = (slug: EventSlug) => {
    onNavigatePage(slug);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 shrink-0 border-b border-[#F0EEE9]/15 bg-[#111111]/92">
      <div className="mx-auto flex h-[clamp(4rem,7.2vh,5.5rem)] w-full items-center justify-between gap-4 sm:gap-8 px-5 sm:px-[4.2vw]">
        {/* Zone 1: Overall Event Wordmark */}
        <button
          type="button"
          onClick={() => handlePageSwitch('overview')}
          className="font-serif text-[clamp(1.25rem,min(2.2vw,3.9vh),2.15rem)] font-semibold tracking-[0.12em] text-[#F0EEE9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9]"
        >
          {SITE_META.parentEventName}
        </button>

        {/* Zone 2: Event Overview + Committee Switcher */}
        <nav
          aria-label="Event navigation"
          className="hidden md:flex h-full items-center gap-[clamp(1.25rem,2.3vw,2.75rem)] text-[clamp(0.78rem,min(1.1vw,1.95vh),1.05rem)] tracking-[0.08em]"
        >
          <button
            type="button"
            onClick={() => handlePageSwitch('overview')}
            aria-current={activePage === 'overview' ? 'page' : undefined}
            className={`relative flex h-full items-center py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
              activePage === 'overview'
                ? 'text-[#F0EEE9] font-medium'
                : 'text-[#929292] hover:text-[#F0EEE9]'
            }`}
          >
            OVERVIEW
            {activePage === 'overview' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#852D35]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handlePageSwitch('committees')}
            aria-current={activePage === 'committees' ? 'page' : undefined}
            className={`relative flex h-full items-center py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
              activePage === 'committees'
                ? 'text-[#F0EEE9] font-medium'
                : 'text-[#929292] hover:text-[#F0EEE9]'
            }`}
          >
            COMMITTEES
            {activePage === 'committees' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#852D35]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handlePageSwitch('unhrc')}
            aria-current={activePage === 'unhrc' ? 'page' : undefined}
            className={`relative flex h-full items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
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
            className={`relative flex h-full items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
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

          <button
            type="button"
            onClick={() => handlePageSwitch('ip')}
            aria-current={activePage === 'ip' ? 'page' : undefined}
            className={`relative flex h-full items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
              activePage === 'ip'
                ? 'text-[#F0EEE9] font-medium'
                : 'text-[#929292] hover:text-[#F0EEE9]'
            }`}
          >
            <span className="font-mono text-[0.78em] text-[#852D35]">03</span>
            <span>IP</span>
            {activePage === 'ip' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#852D35]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handlePageSwitch('contact')}
            aria-current={activePage === 'contact' ? 'page' : undefined}
            className={`relative flex h-full items-center py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F0EEE9] ${
              activePage === 'contact'
                ? 'text-[#F0EEE9] font-medium'
                : 'text-[#929292] hover:text-[#F0EEE9]'
            }`}
          >
            CONTACT
            {activePage === 'contact' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#852D35]"
              />
            )}
          </button>
        </nav>

        {/* Mobile Drawer Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex md:hidden h-10 w-10 items-center justify-center border border-[#303030] text-[#F0EEE9] hover:border-[#F0EEE9] transition-colors cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#303030] bg-[#090909] px-5 py-5">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#929292] mb-3">
            MODEL UNITED NATIONS
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handlePageSwitch('overview')}
              className={`text-left font-serif text-xl tracking-wide cursor-pointer ${
                activePage === 'overview'
                  ? 'text-[#F0EEE9] underline underline-offset-8 decoration-[#852D35]'
                  : 'text-[#929292]'
              }`}
            >
              Event Overview
            </button>
            <button
              type="button"
              onClick={() => handlePageSwitch('committees')}
              className={`text-left font-serif text-xl tracking-wide cursor-pointer ${
                activePage === 'committees'
                  ? 'text-[#F0EEE9] underline underline-offset-8 decoration-[#852D35]'
                  : 'text-[#929292]'
              }`}
            >
              Choose Committee
            </button>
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
            <button
              type="button"
              onClick={() => handlePageSwitch('ip')}
              className={`text-left font-serif text-xl tracking-wide cursor-pointer ${
                activePage === 'ip'
                  ? 'text-[#F0EEE9] underline underline-offset-8 decoration-[#852D35]'
                  : 'text-[#929292]'
              }`}
            >
              03 · IP (International Press)
            </button>
            <button
              type="button"
              onClick={() => handlePageSwitch('contact')}
              className={`text-left font-serif text-xl tracking-wide cursor-pointer ${
                activePage === 'contact'
                  ? 'text-[#F0EEE9] underline underline-offset-8 decoration-[#852D35]'
                  : 'text-[#929292]'
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
