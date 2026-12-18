import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { AIPPM_DATA } from '../data/eventData';
import { gsap } from '../lib/gsapSetup';

interface AippmPageProps {
  onOpenRegister: (preselectedRole?: string) => void;
  onSwitchCommittee: () => void;
}

export const AippmPage: React.FC<AippmPageProps> = ({
  onOpenRegister,
  onSwitchCommittee,
}) => {
  const mainRef = useRef<HTMLElement | null>(null);
  const titleLines = ['ALL INDIA', 'POLITICAL', 'PARTIES MEET'];

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.aippm-hero-bg',
        { scale: 1.2 },
        { scale: 1.06, duration: 2.0, ease: 'power3.out' },
        0
      )
        .fromTo(
          '.aippm-hero-word',
          { yPercent: 122, skewY: 3, opacity: 0 },
          { yPercent: 0, skewY: 0, opacity: 1, duration: 1.05, stagger: 0.085 },
          0.1
        )
        .fromTo(
          '.aippm-hero-fade',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: 'power3.out' },
          0.38
        )
        .fromTo(
          '.aippm-side-line',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.9, ease: 'power3.out' },
          0.42
        )
        .fromTo(
          '.aippm-side-item',
          { x: 24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' },
          0.48
        );

      gsap.to('.aippm-hero-bg', {
        scale: 1.08,
        duration: 16,
        delay: 2.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.aippm-cloud-track-slow', {
        xPercent: -50,
        duration: 34,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.aippm-cloud-track-fast', {
        xPercent: -50,
        duration: 22,
        repeat: -1,
        ease: 'none',
      });

      gsap.fromTo(
        '.aippm-sky-drift',
        { xPercent: -4, scale: 1.06 },
        {
          xPercent: 4,
          scale: 1.1,
          duration: 14,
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
      <section className="aippm-hero-section relative flex-1 flex items-end overflow-hidden bg-[#0d0d0d]">
        {/* Full-Bleed Architectural Sansad Bhavan Backdrop */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={AIPPM_DATA.heroImage}
            alt={AIPPM_DATA.heroImageAlt}
            referrerPolicy="no-referrer"
            className="aippm-hero-bg h-full w-full object-cover object-[center_35%] grayscale brightness-90 contrast-110 opacity-80"
          />

          {/* Subtle Sky-Only Drifting Echo of the Storm Clouds */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[32%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
            aria-hidden="true"
          >
            <img
              src={AIPPM_DATA.heroImage}
              alt=""
              referrerPolicy="no-referrer"
              className="aippm-sky-drift h-[310%] w-full object-cover object-top grayscale brightness-105 contrast-115 opacity-38 mix-blend-screen"
            />
          </div>

          {/* Seamless Drifting Cloud Layer 1 */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[58%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]"
            aria-hidden="true"
          >
            <div className="aippm-cloud-track-slow flex h-full w-[200%] opacity-45">
              {[0, 1].map((panel) => (
                <div key={panel} className="relative h-full w-1/2 shrink-0">
                  <div className="absolute left-[6%] top-[6%] h-40 w-[42%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,238,233,0.42)_0%,rgba(200,198,194,0.16)_48%,transparent_75%)] blur-2xl" />
                  <div className="absolute left-[46%] top-[14%] h-44 w-[48%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,238,233,0.36)_0%,rgba(190,188,184,0.14)_50%,transparent_76%)] blur-3xl" />
                  <div className="absolute left-[22%] top-[28%] h-32 w-[36%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,238,233,0.28)_0%,transparent_72%)] blur-2xl" />
                </div>
              ))}
            </div>
          </div>

          {/* Seamless Drifting Cloud Layer 2 */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[6%] h-[48%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
            aria-hidden="true"
          >
            <div className="aippm-cloud-track-fast flex h-full w-[200%] opacity-35">
              {[0, 1].map((panel) => (
                <div key={panel} className="relative h-full w-1/2 shrink-0">
                  <div className="absolute left-[14%] top-[12%] h-28 w-[34%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,238,233,0.4)_0%,transparent_72%)] blur-2xl" />
                  <div className="absolute left-[62%] top-[8%] h-36 w-[36%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,238,233,0.34)_0%,transparent_74%)] blur-2xl" />
                </div>
              ))}
            </div>
          </div>

          <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/28 to-[#090909]/12"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090909]/60 via-[#090909]/18 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Foreground: Full-Viewport Proportional Layout matching reference */}
        <div className="relative z-10 mx-auto w-full px-6 py-10 sm:px-[4.2vw] sm:py-[clamp(2.25rem,5.5vh,4.5rem)]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end lg:gap-[2.5vw]">
            {/* Left: Committee Hierarchy, Title & Description */}
            <div className="md:col-span-7">
              <div className="aippm-hero-fade mb-[clamp(0.7rem,1.4vh,1.15rem)] inline-flex items-center gap-3 font-mono text-[clamp(10px,min(1.05vw,1.85vh),13px)] tracking-[0.22em] text-[#BFBDB8] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>MODEL UNITED NATIONS · COMMITTEE 02 · AIPPM</span>
              </div>

              <h1 className="font-hero text-[clamp(2.5rem,min(5.35vw,9.4vh),6.75rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#FAF8F4] [text-shadow:0_4px_32px_rgba(0,0,0,0.95),0_2px_10px_rgba(0,0,0,0.85)]">
                {titleLines.map((line, idx) => (
                  <span key={`${line}-${idx}`} className="block overflow-hidden">
                    <span className="aippm-hero-word inline-block">{line}</span>
                  </span>
                ))}
              </h1>

              <p className="aippm-hero-fade mt-[clamp(1rem,2.1vh,1.85rem)] max-w-[26.5em] text-[clamp(1rem,min(1.68vw,2.95vh),1.9rem)] leading-[1.52] text-[#BFBDB8] [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
                {AIPPM_DATA.intro}
              </p>

              <div className="aippm-hero-fade mt-[clamp(1.4rem,3.1vh,2.5rem)] flex flex-wrap items-center gap-x-[clamp(1.5rem,2.4vw,2.75rem)] gap-y-4">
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
                  <span>COMMITTEE 01: UNHRC</span>
                  <ArrowRight className="h-[1em] w-[1em] text-[#852D35] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right: Compact Architectural Side Details */}
            <aside
              aria-label="Session details"
              className="relative md:col-span-5 md:col-start-8 md:pl-[clamp(1.6rem,2.6vw,3.25rem)] [text-shadow:0_2px_16px_rgba(0,0,0,0.95)]"
            >
              <div
                className="aippm-side-line hidden md:block absolute left-0 top-0 bottom-0 w-px bg-[#F0EEE9]/20"
                aria-hidden="true"
              >
                <span className="block h-[clamp(1.5rem,2.5vw,2.75rem)] w-[2px] -ml-[0.5px] bg-[#852D35]" />
              </div>

              <dl className="divide-y divide-[#F0EEE9]/12">
                <div className="aippm-side-item pb-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    DATES
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    {AIPPM_DATA.heroMeta.date}
                  </dd>
                </div>

                <div className="aippm-side-item py-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    VENUE
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    {AIPPM_DATA.heroMeta.venue}
                  </dd>
                </div>

                <div className="aippm-side-item pt-[clamp(0.7rem,1.35vh,1.25rem)]">
                  <dt className="font-mono text-[clamp(10px,min(1.05vw,1.85vh),14px)] tracking-[0.2em] text-[#F0EEE9]/55">
                    PORTFOLIOS
                  </dt>
                  <dd className="mt-1 font-serif text-[clamp(16px,min(1.75vw,3.1vh),28px)] leading-snug text-[#F0EEE9]/90">
                    Indian Political Parties &amp; Leaders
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
