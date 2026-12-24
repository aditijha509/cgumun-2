import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { AIPPM_DATA, EventSlug, IP_DATA, MUN_DATA } from '../data/eventData';
import { gsap } from '../lib/gsapSetup';

interface CommitteesPageProps {
  onSelectCommittee: (slug: Extract<EventSlug, 'unhrc' | 'aippm' | 'ip'>) => void;
}

const COMMITTEE_CARDS = [
  {
    slug: 'unhrc' as const,
    index: 'COMMITTEE 01',
    scope: 'INTERNATIONAL HUMAN RIGHTS',
    code: 'UNHRC',
    fullName: 'United Nations Human Rights Council',
    description: MUN_DATA.intro,
    metaLabel: 'DELEGATION',
    metaValue: 'Member Nations · Global Mandate',
    image: MUN_DATA.heroImage,
    imageAlt: MUN_DATA.heroImageAlt,
    ctaLabel: 'EXPLORE UNHRC',
  },
  {
    slug: 'aippm' as const,
    index: 'COMMITTEE 02',
    scope: 'NATIONAL PARLIAMENTARY MEET',
    code: 'AIPPM',
    fullName: 'All India Political Parties Meet',
    description: AIPPM_DATA.intro,
    metaLabel: 'PORTFOLIOS',
    metaValue: 'Indian Political Parties & Leaders',
    image: AIPPM_DATA.heroImage,
    imageAlt: AIPPM_DATA.heroImageAlt,
    ctaLabel: 'EXPLORE AIPPM',
  },
  {
    slug: 'ip' as const,
    index: 'COMMITTEE 03',
    scope: 'CONFERENCE MEDIA CORPS',
    code: 'IP',
    fullName: 'International Press',
    description: IP_DATA.intro,
    metaLabel: 'TRACKS',
    metaValue: 'Journalists, Photographers & Interviewers',
    image: IP_DATA.heroImage,
    imageAlt: IP_DATA.heroImageAlt,
    ctaLabel: 'EXPLORE IP',
  },
];

export const CommitteesPage: React.FC<CommitteesPageProps> = ({
  onSelectCommittee,
}) => {
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.committees-header-fade',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 }
      ).fromTo(
        '.committee-choice-card',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
        0.18
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <main
      ref={mainRef}
      className="relative flex-1 flex flex-col bg-[#090909] text-[#F0EEE9] overflow-hidden"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex-1 flex flex-col mx-auto w-full px-5 sm:px-[4.2vw] pt-[clamp(1.25rem,3vh,2.5rem)] pb-[clamp(1.5rem,3.6vh,3rem)]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-[clamp(1rem,2.4vh,2rem)]">
          <div>
            <div className="committees-header-fade mb-[clamp(0.5rem,1vh,0.85rem)] inline-flex items-center gap-3 font-mono text-[clamp(10px,min(1vw,1.8vh),13px)] tracking-[0.22em] text-[#BFBDB8]">
              <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
              <span>MODEL UNITED NATIONS · SELECT A COMMITTEE</span>
            </div>

            <h1 className="committees-header-fade font-hero text-[clamp(2.1rem,min(3.8vw,6.8vh),4.5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#FAF8F4]">
              CHOOSE YOUR COMMITTEE
            </h1>
          </div>

          <p className="committees-header-fade max-w-[36ch] text-[clamp(13px,min(1.15vw,2vh),16px)] leading-relaxed text-[#929292]">
            Three distinct forums operating under the Model United Nations umbrella. Select a committee to view its agenda and register.
          </p>
        </div>

        {/* Three Architectural Committee Choices */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-[clamp(1rem,1.6vw,1.6rem)] min-h-0">
          {COMMITTEE_CARDS.map((card) => (
            <button
              key={card.slug}
              type="button"
              onClick={() => onSelectCommittee(card.slug)}
              className="committee-choice-card group relative flex flex-col justify-between min-h-[280px] md:min-h-0 border border-[#F0EEE9]/18 bg-[#111111] p-[clamp(1.25rem,2.1vw,2.25rem)] text-left overflow-hidden transition-colors duration-300 hover:border-[#852D35] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#852D35]"
            >
              {/* Monochrome Architectural Background */}
              <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center opacity-50 transition-transform duration-500 ease-out group-hover:scale-105 will-change-transform transform-gpu"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/95 via-[#090909]/62 to-[#090909]/30 transition-opacity duration-300 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/70 via-transparent to-transparent" />
              </div>

              {/* Top Metadata Row */}
              <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#F0EEE9]/15 pb-3">
                <span className="font-mono text-[clamp(10px,min(0.95vw,1.65vh),12px)] tracking-[0.2em] text-[#852D35] font-bold">
                  {card.index}
                </span>
                <span className="font-mono text-[clamp(9px,min(0.88vw,1.5vh),11.5px)] tracking-[0.16em] text-[#BFBDB8]/80 text-right">
                  {card.scope}
                </span>
              </div>

              {/* Bottom Title, Description & Action */}
              <div className="relative z-10 pt-5">
                <h2 className="font-hero text-[clamp(2.1rem,min(3.3vw,5.8vh),3.9rem)] font-bold leading-[0.92] tracking-[-0.02em] text-[#FAF8F4] [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]">
                  {card.code}
                </h2>
                <p className="mt-1 font-serif text-[clamp(1rem,min(1.28vw,2.2vh),1.4rem)] text-[#F0EEE9]/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                  {card.fullName}
                </p>

                <p className="mt-[clamp(0.6rem,1.1vh,0.95rem)] max-w-[44ch] text-[clamp(12.5px,min(1vw,1.8vh),14.5px)] leading-[1.5] text-[#BFBDB8] [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                  {card.description}
                </p>

                <div className="mt-[clamp(0.9rem,1.7vh,1.4rem)] flex items-end justify-between gap-4 border-t border-[#F0EEE9]/15 pt-[clamp(0.75rem,1.3vh,1.1rem)]">
                  <div>
                    <span className="block font-mono text-[clamp(9px,min(0.82vw,1.4vh),11px)] tracking-[0.2em] text-[#F0EEE9]/55">
                      {card.metaLabel}
                    </span>
                    <span className="mt-0.5 block font-serif text-[clamp(13.5px,min(1.18vw,2vh),17px)] text-[#F0EEE9]/85">
                      {card.metaValue}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 border border-[#F0EEE9]/45 bg-[#090909]/60 px-[clamp(0.9rem,1.35vw,1.35rem)] py-[clamp(0.5rem,0.9vh,0.8rem)] font-mono text-[clamp(10px,min(0.95vw,1.65vh),12.5px)] tracking-[0.15em] text-[#F0EEE9] transition-all duration-200 group-hover:border-[#852D35] group-hover:bg-[#852D35] whitespace-nowrap shrink-0">
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-[1em] w-[1em] transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};
