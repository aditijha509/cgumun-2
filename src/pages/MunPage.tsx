import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { MUN_DATA } from '../data/eventData';
import { gsap } from '../lib/gsapSetup';

interface MunPageProps {
  onOpenRegister: (preselectedCommittee?: string) => void;
  onSwitchCommittee: () => void;
}

export const MunPage: React.FC<MunPageProps> = ({
  onOpenRegister,
  onSwitchCommittee,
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
        { scale: 1.2 },
        { scale: 1.06, duration: 2.0, ease: 'power3.out' },
        0
      )
        .fromTo(
          '.mun-hero-word',
          { yPercent: 122, skewY: 3, opacity: 0 },
          { yPercent: 0, skewY: 0, opacity: 1, duration: 1.05, stagger: 0.09 },
          0.1
        )
        .fromTo(
          '.mun-hero-fade',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: 'power3.out' },
          0.36
        )
        .fromTo(
          '.mun-side-line',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.9, ease: 'power3.out' },
          0.4
        )
        .fromTo(
          '.mun-side-item',
          { x: 24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' },
          0.46
        );

      gsap.to('.mun-hero-bg', {
        scale: 1.12,
        xPercent: -1.6,
        yPercent: -1.2,
        duration: 12,
        delay: 2.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.fromTo(
        '.mun-hero-aura',
        { xPercent: -18, opacity: 0.4 },
        {
          xPercent: 18,
          opacity: 0.85,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <main ref={mainRef} className="flex-1 flex flex-col bg-[#090909] text-[#F0EEE9]">
      <section className="mun-hero-section relative flex-1 flex items-end overflow-hidden bg-[#0d0d0d]">
        {/* Background Monochrome Assembly Photography */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={MUN_DATA.heroImage}
            alt={MUN_DATA.heroImageAlt}
            referrerPolicy="no-referrer"
            className="mun-hero-bg h-full w-full object-cover object-center grayscale brightness-90 contrast-110 opacity-80"
          />
          <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="mun-hero-aura pointer-events-none absolute -inset-x-1/4 inset-y-0 bg-[radial-gradient(ellipse_at_55%_40%,rgba(240,238,233,0.12)_0%,rgba(240,238,233,0.03)_40%,transparent_72%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/28 to-[#090909]/12"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090909]/60 via-[#090909]/18 to-transparent"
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

              <h1 className="font-hero text-[clamp(2.5rem,min(5.35vw,9.4vh),6.75rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#FAF8F4] [text-shadow:0_4px_32px_rgba(0,0,0,0.95),0_2px_10px_rgba(0,0,0,0.85)]">
                {titleLines.map((line, idx) => (
                  <span key={`${line}-${idx}`} className="block overflow-hidden">
                    <span className="mun-hero-word inline-block">{line}</span>
                  </span>
                ))}
              </h1>

              <p className="mun-hero-fade mt-[clamp(1rem,2.1vh,1.85rem)] max-w-[29em] text-[clamp(1rem,min(1.68vw,2.95vh),1.9rem)] leading-[1.52] text-[#BFBDB8] [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
                {MUN_DATA.intro}
              </p>

              <div className="mun-hero-fade mt-[clamp(1.4rem,3.1vh,2.5rem)] flex flex-wrap items-center gap-x-[clamp(1.5rem,2.4vw,2.75rem)] gap-y-4">
                <button
                  type="button"
                  onClick={() => onOpenRegister()}
                  className="group inline-flex items-center gap-[clamp(0.85rem,1.15vw,1.35rem)] border border-[#F0EEE9] bg-[#F0EEE9] px-[clamp(1.85rem,min(2.9vw,5.2vh),3.5rem)] py-[clamp(0.95rem,min(1.55vw,2.75vh),1.75rem)] font-mono text-[clamp(0.8rem,min(1.22vw,2.15vh),1.25rem)] font-medium tracking-[0.15em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>REGISTER NOW</span>
                  <ArrowRight className="h-[1em] w-[1em] transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={onSwitchCommittee}
                  className="group inline-flex items-center gap-2 border-b border-[#F0EEE9]/25 pb-1 font-mono text-[clamp(11px,min(1.05vw,1.85vh),14px)] tracking-[0.16em] text-[#BFBDB8] transition-colors duration-150 hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]"
                >
                  <span>NEXT COMMITTEE: AIPPM</span>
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
    </main>
  );
};
