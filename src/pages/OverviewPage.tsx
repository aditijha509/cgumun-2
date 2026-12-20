import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { EventSlug, MUN_OVERVIEW_DATA } from '../data/eventData';
import { gsap } from '../lib/gsapSetup';

interface OverviewPageProps {
  onOpenRegister: (preselectedCommittee?: string) => void;
  onNavigate: (slug: EventSlug) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  onOpenRegister,
  onNavigate,
}) => {
  const mainRef = useRef<HTMLElement | null>(null);
  const titleLines = ['MODEL UNITED', 'NATIONS'];

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.overview-hero-bg',
        { scale: 1.08 },
        { scale: 1.02, duration: 1.2, ease: 'power3.out', force3D: true },
        0
      )
        .fromTo(
          '.overview-hero-word',
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.08, force3D: true },
          0.05
        )
        .fromTo(
          '.overview-hero-fade',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out', force3D: true },
          0.2
        )
        .fromTo(
          '.overview-side-line',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.7, ease: 'power3.out', force3D: true },
          0.22
        )
        .fromTo(
          '.overview-side-item',
          { x: 18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', force3D: true },
          0.28
        );

      gsap.to('.overview-hero-bg', {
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
        '.overview-hero-aura',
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

  return (
    <main ref={mainRef} className="flex-1 flex flex-col bg-[#090909] text-[#F0EEE9]">
      <section className="overview-hero-section relative flex-1 flex items-end overflow-hidden bg-[#0d0d0d]">
        {/* Original Monochrome Assembly Backdrop */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={MUN_OVERVIEW_DATA.heroImage}
            alt={MUN_OVERVIEW_DATA.heroImageAlt}
            decoding="async"
            referrerPolicy="no-referrer"
            className="overview-hero-bg h-full w-full object-cover object-center opacity-62 will-change-transform transform-gpu"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#090909]/18" aria-hidden="true" />
          <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="overview-hero-aura pointer-events-none absolute -inset-x-1/4 inset-y-0 bg-[radial-gradient(ellipse_at_55%_40%,rgba(240,238,233,0.1)_0%,rgba(240,238,233,0.02)_40%,transparent_72%)] will-change-transform transform-gpu"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/42 to-[#090909]/22"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090909]/72 via-[#090909]/28 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Foreground: Overall Event Info + Umbrella Committees */}
        <div className="relative z-10 mx-auto w-full px-6 py-10 sm:px-[4.2vw] sm:py-[clamp(2.25rem,5.5vh,4.5rem)]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end lg:gap-[2.5vw]">
            {/* Left: Overall Event Title & Brief Info */}
            <div className="md:col-span-7">
              <div className="overview-hero-fade mb-[clamp(0.7rem,1.4vh,1.15rem)] inline-flex items-center gap-3 font-mono text-[clamp(10px,min(1.05vw,1.85vh),13px)] tracking-[0.22em] text-[#BFBDB8] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>{MUN_OVERVIEW_DATA.eyebrow}</span>
              </div>

              <h1 className="font-hero text-[clamp(2.55rem,10.6vw,3.75rem)] md:text-[clamp(2.4rem,min(5.3vw,9.6vh),6.75rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#FAF8F4] [text-shadow:0_4px_32px_rgba(0,0,0,0.95),0_2px_10px_rgba(0,0,0,0.85)]">
                {titleLines.map((line, idx) => (
                  <span key={`${line}-${idx}`} className="block overflow-hidden">
                    <span className="overview-hero-word inline-block whitespace-nowrap">{line}</span>
                  </span>
                ))}
              </h1>

              <p className="overview-hero-fade mt-[clamp(0.95rem,1.9vh,1.6rem)] max-w-[36em] text-[clamp(0.875rem,min(1.24vw,2.18vh),1.35rem)] leading-[1.55] text-[#BFBDB8] [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
                {MUN_OVERVIEW_DATA.intro}
              </p>

              <div className="overview-hero-fade mt-[clamp(1.4rem,3.1vh,2.5rem)] flex flex-wrap items-center gap-[clamp(0.85rem,1.25vw,1.35rem)]">
                <button
                  type="button"
                  onClick={() => onOpenRegister()}
                  className="group inline-flex items-center gap-[clamp(0.85rem,1.15vw,1.35rem)] border border-[#F0EEE9] bg-[#F0EEE9] px-[clamp(1.65rem,min(2.6vw,4.6vh),3.1rem)] py-[clamp(0.95rem,min(1.55vw,2.75vh),1.75rem)] font-mono text-[clamp(0.8rem,min(1.22vw,2.15vh),1.25rem)] font-medium tracking-[0.15em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>REGISTER NOW</span>
                  <ArrowRight className="h-[1em] w-[1em] transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('committees')}
                  className="group inline-flex items-center gap-[clamp(0.75rem,1.05vw,1.2rem)] border border-[#F0EEE9]/50 bg-[#090909]/72 px-[clamp(1.5rem,min(2.35vw,4.2vh),2.75rem)] py-[clamp(0.95rem,min(1.55vw,2.75vh),1.75rem)] font-mono text-[clamp(0.8rem,min(1.22vw,2.15vh),1.25rem)] font-medium tracking-[0.15em] text-[#F0EEE9] transition-colors duration-150 hover:border-[#F0EEE9] hover:bg-[#F0EEE9] hover:text-[#090909] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>EXPLORE COMMITTEES</span>
                  <ArrowRight className="h-[1em] w-[1em] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right: Clean Compact Architectural Side Details */}
            <aside
              aria-label="Conference details"
              className="relative md:col-span-5 md:col-start-8 md:pl-[clamp(1.6rem,2.6vw,3.25rem)] [text-shadow:0_2px_16px_rgba(0,0,0,0.95)]"
            >
              <div
                className="overview-side-line hidden md:block absolute left-0 top-0 bottom-0 w-px bg-[#F0EEE9]/20"
                aria-hidden="true"
              >
                <span className="block h-[clamp(1.5rem,2.5vw,2.75rem)] w-[2px] -ml-[0.5px] bg-[#852D35]" />
              </div>

              <dl className="divide-y divide-[#F0EEE9]/12">
                <div className="overview-side-item pb-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    DATES
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    {MUN_OVERVIEW_DATA.heroMeta.date}
                  </dd>
                </div>

                <div className="overview-side-item py-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    VENUE
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    {MUN_OVERVIEW_DATA.heroMeta.venue}
                  </dd>
                </div>

                <div className="overview-side-item pt-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    COMMITTEES
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    UNHRC &amp; AIPPM
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
};
