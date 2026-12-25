import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { EventSlug, MUN_DATA, REGISTRATION_FORMS } from '../data/eventData';
import { gsap } from '../lib/gsapSetup';
import { SiteFooter } from '../components/SiteFooter';

interface MunPageProps {
  onSwitchCommittee: () => void;
  onNavigatePage: (slug: EventSlug) => void;
}

export const MunPage: React.FC<MunPageProps> = ({
  onSwitchCommittee,
  onNavigatePage,
}) => {
  const mainRef = useRef<HTMLElement | null>(null);
  const titleLines = ['UNITED NATIONS', 'HUMAN RIGHTS', 'COUNCIL'];

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.mun-hero-bg',
        { scale: 1.08 },
        { scale: 1.02, duration: 1.2, ease: 'power3.out', force3D: true },
        0
      )
        .fromTo(
          '.mun-hero-word',
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.08, force3D: true },
          0.05
        )
        .fromTo(
          '.mun-hero-fade',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out', force3D: true },
          0.2
        )
        .fromTo(
          '.mun-side-line',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.7, ease: 'power3.out', force3D: true },
          0.22
        )
        .fromTo(
          '.mun-side-item',
          { x: 18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', force3D: true },
          0.28
        );

      gsap.to('.mun-hero-bg', {
        scale: 1.06,
        xPercent: -1.2,
        yPercent: -0.8,
        duration: 14,
        delay: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.fromTo(
        '.mun-hero-aura',
        { xPercent: -12, opacity: 0.35 },
        {
          xPercent: 12,
          opacity: 0.7,
          duration: 10,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          force3D: true,
        }
      );
    });

    return () => mm.revert();
  }, []);

  const scrollToBrief = () => {
    const el = document.getElementById('unhrc-brief');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main ref={mainRef} className="flex-1 flex flex-col bg-[#090909] text-[#F0EEE9]">
      <section className="mun-hero-section relative min-h-[calc(100svh-clamp(4rem,7.2vh,5.5rem))] flex items-end overflow-hidden bg-[#0d0d0d]">
        {/* Background Monochrome UNHRC Colonnade Photography */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={MUN_DATA.heroImage}
            alt={MUN_DATA.heroImageAlt}
            decoding="async"
            referrerPolicy="no-referrer"
            className="mun-hero-bg h-full w-full object-cover object-center opacity-62 will-change-transform transform-gpu"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#090909]/20" aria-hidden="true" />
          <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="mun-hero-aura pointer-events-none absolute -inset-x-1/4 inset-y-0 bg-[radial-gradient(ellipse_at_55%_40%,rgba(240,238,233,0.1)_0%,rgba(240,238,233,0.02)_40%,transparent_72%)] will-change-transform transform-gpu"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/48 to-[#090909]/18"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090909]/82 via-[#090909]/38 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Foreground: Full-Viewport Proportional Layout */}
        <div className="relative z-10 mx-auto w-full px-6 py-10 sm:px-[4.2vw] sm:py-[clamp(2.25rem,5.5vh,4.5rem)]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end lg:gap-[2.5vw]">
            {/* Left: Committee Hierarchy, Title & Description */}
            <div className="md:col-span-7">
              <div className="mun-hero-fade mb-[clamp(0.7rem,1.4vh,1.15rem)] inline-flex items-center gap-3 font-mono text-[clamp(10px,min(1.05vw,1.85vh),13px)] tracking-[0.22em] text-[#BFBDB8] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>MODEL UNITED NATIONS · COMMITTEE 01 · UNHRC</span>
              </div>

              <h1 className="font-hero text-[clamp(2.15rem,9.2vw,3.5rem)] md:text-[clamp(2.4rem,min(5.15vw,9.2vh),6.5rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#FAF8F4] [text-shadow:0_4px_32px_rgba(0,0,0,0.95),0_2px_10px_rgba(0,0,0,0.85)]">
                {titleLines.map((line, idx) => (
                  <span key={`${line}-${idx}`} className="block overflow-hidden">
                    <span className="mun-hero-word inline-block whitespace-nowrap">{line}</span>
                  </span>
                ))}
              </h1>

              <p className="mun-hero-fade mt-[clamp(0.95rem,1.9vh,1.6rem)] max-w-[36em] text-[clamp(0.875rem,min(1.24vw,2.18vh),1.35rem)] leading-[1.55] text-[#BFBDB8] [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
                {MUN_DATA.intro}
              </p>

              <div className="mun-hero-fade mt-[clamp(1.4rem,3.1vh,2.5rem)] flex flex-wrap items-center gap-x-[clamp(1.5rem,2.4vw,2.75rem)] gap-y-4">
                <a
                  href={REGISTRATION_FORMS.UNHRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-[clamp(0.85rem,1.15vw,1.35rem)] border border-[#F0EEE9] bg-[#F0EEE9] px-[clamp(1.85rem,min(2.9vw,5.2vh),3.5rem)] py-[clamp(0.95rem,min(1.55vw,2.75vh),1.75rem)] font-mono text-[clamp(0.8rem,min(1.22vw,2.15vh),1.25rem)] font-medium tracking-[0.15em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>REGISTER NOW</span>
                  <ArrowRight className="h-[1em] w-[1em] transition-transform duration-150 group-hover:translate-x-1" />
                </a>

                <button
                  type="button"
                  onClick={scrollToBrief}
                  className="group inline-flex items-center gap-2 border-b border-[#F0EEE9]/25 pb-1 font-mono text-[clamp(11px,min(1.05vw,1.85vh),14px)] tracking-[0.16em] text-[#BFBDB8] transition-colors duration-150 hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]"
                >
                  <span>COMMITTEE INFO</span>
                  <ArrowDown className="h-[1em] w-[1em] text-[#852D35] transition-transform duration-150 group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onSwitchCommittee}
                  className="group inline-flex items-center gap-2 border-b border-[#F0EEE9]/25 pb-1 font-mono text-[clamp(11px,min(1.05vw,1.85vh),14px)] tracking-[0.16em] text-[#BFBDB8] transition-colors duration-150 hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]"
                >
                  <span>ALL COMMITTEES</span>
                  <ArrowRight className="h-[1em] w-[1em] text-[#852D35] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right: Compact Architectural Side Details */}
            <aside
              aria-label="Committee details"
              className="relative md:col-span-5 md:col-start-8 md:pl-[clamp(1.6rem,2.6vw,3.25rem)] [text-shadow:0_2px_16px_rgba(0,0,0,0.95)]"
            >
              <div
                className="mun-side-line hidden md:block absolute left-0 top-0 bottom-0 w-px bg-[#F0EEE9]/20"
                aria-hidden="true"
              >
                <span className="block h-[clamp(1.5rem,2.5vw,2.75rem)] w-[2px] -ml-[0.5px] bg-[#852D35]" />
              </div>

              <dl className="divide-y divide-[#F0EEE9]/12">
                <div className="mun-side-item pb-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    DATES
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    {MUN_DATA.heroMeta.date}
                  </dd>
                </div>

                <div className="mun-side-item py-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    VENUE
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    {MUN_DATA.heroMeta.venue}
                  </dd>
                </div>

                <div className="mun-side-item pt-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    DELEGATION
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    Member Nations · UNHRC
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Page 2: Minimal UNHRC Committee Dossier */}
      <section
        id="unhrc-brief"
        className="relative min-h-[calc(100svh-clamp(4rem,7.2vh,5.5rem))] flex items-center border-t border-[#F0EEE9]/12 bg-[#090909] overflow-hidden"
      >
        <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full px-6 py-14 sm:px-[4.2vw] sm:py-[clamp(3rem,6.5vh,5rem)]">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-center lg:gap-[2.5vw]">
            {/* Left: UNHRC Overview & Delegate Role */}
            <div className="md:col-span-6">
              <div className="mb-[clamp(0.75rem,1.4vh,1.15rem)] inline-flex items-center gap-3 font-mono text-[clamp(10px,min(1.05vw,1.85vh),13px)] tracking-[0.22em] text-[#BFBDB8]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>COMMITTEE 01 · UNHRC BRIEF</span>
              </div>

              <h2 className="font-hero text-[clamp(2.25rem,min(4.2vw,7.4vh),5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#FAF8F4]">
                <span className="block">PROTECTING GLOBAL</span>
                <span className="block">HUMAN RIGHTS</span>
              </h2>

              <div className="mt-[clamp(1.2rem,2.4vh,2rem)] space-y-4 max-w-[40em] text-[clamp(0.9rem,min(1.25vw,2.2vh),1.32rem)] leading-[1.62] text-[#BFBDB8]">
                <p>
                  UNHRC (United Nations Human Rights Council) is an international committee dedicated to protecting and promoting human rights across the world.
                </p>
                <p>
                  In this committee, delegates represent different countries, present their nation’s views, participate in structured debates, and suggest actionable solutions to global human rights issues.
                </p>
              </div>

              <div className="mt-[clamp(1.6rem,3.4vh,2.75rem)] flex flex-wrap items-center gap-x-[clamp(1.5rem,2.4vw,2.75rem)] gap-y-4">
                <a
                  href={REGISTRATION_FORMS.UNHRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-[clamp(0.85rem,1.15vw,1.35rem)] border border-[#F0EEE9] bg-[#F0EEE9] px-[clamp(1.65rem,min(2.6vw,4.6vh),3.1rem)] py-[clamp(0.9rem,min(1.45vw,2.55vh),1.6rem)] font-mono text-[clamp(0.78rem,min(1.15vw,2vh),1.15rem)] font-medium tracking-[0.15em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>REGISTER FOR UNHRC</span>
                  <ArrowRight className="h-[1em] w-[1em] transition-transform duration-150 group-hover:translate-x-1" />
                </a>

                <button
                  type="button"
                  onClick={onSwitchCommittee}
                  className="group inline-flex items-center gap-2 border-b border-[#F0EEE9]/25 pb-1 font-mono text-[clamp(11px,min(1.05vw,1.85vh),14px)] tracking-[0.16em] text-[#BFBDB8] transition-colors duration-150 hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>ALL COMMITTEES</span>
                  <ArrowRight className="h-[1em] w-[1em] text-[#852D35] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right: Key Human Rights Issues Discussed */}
            <aside
              aria-label="Key issues discussed in UNHRC"
              className="relative md:col-span-5 md:col-start-8 md:pl-[clamp(1.6rem,2.6vw,3.25rem)]"
            >
              <div
                className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-[#F0EEE9]/20"
                aria-hidden="true"
              >
                <span className="block h-[clamp(1.5rem,2.5vw,2.75rem)] w-[2px] -ml-[0.5px] bg-[#852D35]" />
              </div>

              <p className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),13px)] tracking-[0.22em] text-[#F0EEE9]/55 mb-[clamp(0.75rem,1.5vh,1.25rem)]">
                KEY ISSUES DISCUSSED
              </p>

              <ol className="divide-y divide-[#F0EEE9]/12 border-t border-b border-[#F0EEE9]/12">
                {MUN_DATA.committees[0].keyIssues.map((issue, idx) => (
                  <li
                    key={issue}
                    className="flex items-baseline justify-between gap-4 py-[clamp(0.65rem,1.25vh,1.1rem)]"
                  >
                    <span className="font-serif text-[clamp(17px,min(1.75vw,3vh),27px)] tracking-[0.01em] text-[#F0EEE9]/92">
                      {issue}
                    </span>
                    <span className="font-mono text-[clamp(10px,min(0.98vw,1.7vh),13px)] tracking-[0.18em] text-[#852D35]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-[clamp(0.85rem,1.6vh,1.35rem)] font-mono text-[clamp(9px,min(0.92vw,1.6vh),12px)] tracking-[0.16em] text-[#929292]">
                COUNTRY REPRESENTATION · DIPLOMATIC DEBATE · RESOLUTIONS
              </p>
            </aside>
          </div>
        </div>
      </section>

      <SiteFooter onNavigatePage={onNavigatePage} />
    </main>
  );
};
