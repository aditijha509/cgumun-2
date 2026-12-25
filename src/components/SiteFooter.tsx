import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EventSlug, SITE_META } from '../data/eventData';

interface SiteFooterProps {
  onNavigatePage: (slug: EventSlug) => void;
}

const FOOTER_LINKS: { slug: EventSlug; label: string }[] = [
  { slug: 'overview', label: 'Overview' },
  { slug: 'committees', label: 'Committees' },
  { slug: 'unhrc', label: '01 UNHRC' },
  { slug: 'aippm', label: '02 AIPPM' },
  { slug: 'ip', label: '03 IP' },
  { slug: 'contact', label: 'Contact Us' },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigatePage }) => {
  return (
    <footer className="border-t border-[#F0EEE9]/15 bg-[#090909] text-[#F0EEE9]">
      <div className="mx-auto w-full px-6 py-12 sm:px-[4.2vw] sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          {/* Brand & Event Coordinates */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigatePage('overview')}
              className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.12em] text-[#F0EEE9] hover:text-[#BFBDB8] transition-colors cursor-pointer"
            >
              {SITE_META.parentEventName}
            </button>
            <p className="mt-2 text-sm leading-relaxed text-[#929292] max-w-[38ch]">
              Model United Nations conference bringing together global human rights diplomacy, Indian parliamentary debate, and ethical press reporting.
            </p>
            <p className="mt-4 font-mono text-xs tracking-[0.16em] text-[#BFBDB8]">
              15 & 16 JAN 2027 · MBA GALLERY
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-7 md:flex md:flex-col md:items-end md:justify-between gap-6">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.slug}
                  type="button"
                  onClick={() => onNavigatePage(link.slug)}
                  className="font-mono text-xs tracking-[0.14em] text-[#BFBDB8] hover:text-[#F0EEE9] hover:underline underline-offset-4 decoration-[#852D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {link.label.toUpperCase()}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="mt-6 md:mt-0 inline-flex items-center gap-2 border border-[#303030] bg-[#111111] px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-[#F0EEE9] transition-colors duration-150 hover:border-[#852D35] hover:bg-[#852D35] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>CONTACT SECRETARIAT</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#F0EEE9]/10 pt-6 font-mono text-[11px] tracking-[0.14em] text-[#929292]">
          <span>{SITE_META.parentEventName} · MODEL UNITED NATIONS</span>
          <span>UNHRC · AIPPM · INTERNATIONAL PRESS</span>
        </div>
      </div>
    </footer>
  );
};
