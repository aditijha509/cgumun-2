import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { AIPPM_DATA, EventSlug, IP_DATA, MUN_DATA, MUN_OVERVIEW_DATA } from '../data/eventData';
import { gsap } from '../lib/gsapSetup';
import { SiteFooter } from '../components/SiteFooter';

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
      {/* Section 1: Full-Viewport Monochrome Assembly Hero */}
      <section className="overview-hero-section relative min-h-[calc(100svh-clamp(4rem,7.2vh,5.5rem))] flex items-end overflow-hidden bg-[#0d0d0d]">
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

        <div className="relative z-10 mx-auto w-full px-6 py-10 sm:px-[4.2vw] sm:py-[clamp(2.25rem,5.5vh,4.5rem)]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end lg:gap-[2.5vw]">
            {/* Left: Overall Event Title & Brief Info */}
            <div className="md:col-span-7">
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
                    UNHRC, AIPPM &amp; IP
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Asymmetric Editorial Conference Spread */}
      <section className="border-t border-[#F0EEE9]/12 bg-[#090909]">
        <div className="mx-auto w-full px-6 py-16 sm:px-[4.2vw] sm:py-[clamp(4.5rem,9vh,7.5rem)]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <div className="mb-3 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#BFBDB8]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>ABOUT CGUMUN</span>
              </div>
              <h2 className="font-hero text-[clamp(2.2rem,4vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#FAF8F4]">
                <span className="block">THREE FORUMS.</span>
                <span className="block">ONE CONFERENCE.</span>
              </h2>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <p className="max-w-[38em] text-[clamp(0.9rem,1.12vw,1.12rem)] leading-[1.65] text-[#BFBDB8]">
                Built for delegates who want rigorous debate across international law, Indian parliamentary politics, and responsible conference journalism.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:gap-8 md:grid-cols-12 items-stretch">
            {/* Left Architectural Photographic Plate */}
            <figure className="relative md:col-span-5 min-h-[340px] md:min-h-full border border-[#F0EEE9]/18 bg-[#111111] overflow-hidden flex flex-col justify-between">
              <div className="absolute inset-x-0 top-0 z-20 h-[2px] bg-[#852D35]" aria-hidden="true" />
              <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                <img
                  src={MUN_OVERVIEW_DATA.pillarImage}
                  alt={MUN_OVERVIEW_DATA.pillarImageAlt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/95 via-[#090909]/38 to-[#090909]/45" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#F0EEE9]/15 px-6 py-4 sm:px-7">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#852D35] font-bold">
                  PLATE 01
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#BFBDB8]/85">
                  {MUN_OVERVIEW_DATA.heroMeta.date.toUpperCase()} · {MUN_OVERVIEW_DATA.heroMeta.venue.toUpperCase()}
                </span>
              </div>

              <figcaption className="relative z-10 px-6 pb-6 pt-28 sm:px-7 sm:pb-7">
                <div className="h-px w-10 bg-[#852D35]" aria-hidden="true" />
                <p className="mt-4 font-hero text-xl sm:text-2xl font-semibold leading-snug text-[#FAF8F4] [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]">
                  Two days of formal diplomacy, national policy scrutiny, and independent conference journalism.
                </p>
                <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[#BFBDB8]/75">
                  DIPLOMACY · PARLIAMENT · PRESS CORPS
                </p>
              </figcaption>
            </figure>

            {/* Right Editorial Mission & Conference Highlights */}
            <div className="md:col-span-7 flex flex-col border border-[#F0EEE9]/16 bg-[#111111]">
              <div className="border-b border-[#F0EEE9]/14 px-6 py-7 sm:px-8 sm:py-8">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#852D35] font-bold">
                  THE MANDATE
                </span>
                <p className="mt-3 font-serif text-[clamp(1.35rem,2.15vw,1.95rem)] leading-[1.35] text-[#FAF8F4]">
                  Step beyond textbooks into live chambers—defending policy, testing arguments under pressure, and crafting consensus that holds up to scrutiny.
                </p>
              </div>

              <div className="flex-1 grid grid-cols-2">
                {MUN_OVERVIEW_DATA.highlights.map((item, idx) => (
                  <div
                    key={item.index}
                    className={`flex flex-col justify-between p-4 sm:p-7 ${
                      idx % 2 === 1 ? 'border-l border-[#F0EEE9]/12' : ''
                    } ${idx >= 2 ? 'border-t border-[#F0EEE9]/12' : ''}`}
                  >
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3">
                        <span className="font-hero text-xl sm:text-2xl font-bold leading-none text-[#852D35] tabular-nums">
                          {item.index}
                        </span>
                        <span className="font-mono text-[8.5px] sm:text-[10px] leading-snug tracking-[0.12em] sm:tracking-[0.18em] text-[#929292] sm:text-right">
                          {item.label}
                        </span>
                      </div>
                      <h3 className="mt-2.5 sm:mt-4 font-serif text-[1.05rem] sm:text-2xl font-semibold leading-tight sm:leading-normal text-[#FAF8F4]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2 sm:mt-3 text-[12px] sm:text-sm leading-snug sm:leading-relaxed text-[#BFBDB8]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 border-t border-[#F0EEE9]/14 bg-[#0D0D0D] px-6 py-5 sm:px-8">
                <div>
                  <dt className="font-mono text-[9px] tracking-[0.2em] text-[#929292]">DATES</dt>
                  <dd className="mt-1 font-mono text-xs tracking-[0.12em] text-[#FAF8F4]">15–16 JAN 2027</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] tracking-[0.2em] text-[#929292]">VENUE</dt>
                  <dd className="mt-1 font-mono text-xs tracking-[0.12em] text-[#FAF8F4]">MBA GALLERY</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] tracking-[0.2em] text-[#929292]">FORUMS</dt>
                  <dd className="mt-1 font-mono text-xs tracking-[0.12em] text-[#FAF8F4]">03 COMMITTEES</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] tracking-[0.2em] text-[#929292]">EXPERIENCE</dt>
                  <dd className="mt-1 font-mono text-xs tracking-[0.12em] text-[#FAF8F4]">ALL LEVELS</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Three-Committee Showcase */}
      <section className="border-t border-[#F0EEE9]/12 bg-[#090909]">
        <div className="mx-auto w-full px-6 py-16 sm:px-[4.2vw] sm:py-[clamp(4.5rem,9vh,7rem)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <div className="mb-3 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#BFBDB8]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>OFFICIAL COMMITTEES</span>
              </div>
              <h2 className="font-hero text-[clamp(2.1rem,3.8vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#FAF8F4]">
                COMMITTEES IN SESSION
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('committees')}
              className="group inline-flex items-center gap-2 border-b border-[#F0EEE9]/25 pb-1 font-mono text-xs tracking-[0.16em] text-[#BFBDB8] transition-colors duration-150 hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>ALL COMMITTEES</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#852D35] transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-[clamp(1rem,1.6vw,1.6rem)] md:grid-cols-3">
            {[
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
            ].map((card) => (
              <button
                key={card.slug}
                type="button"
                onClick={() => onNavigate(card.slug)}
                className="group relative flex flex-col justify-between min-h-[420px] lg:min-h-[460px] border border-[#F0EEE9]/18 bg-[#111111] p-[clamp(1.25rem,2.1vw,2.25rem)] text-left overflow-hidden transition-colors duration-300 hover:border-[#852D35] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#852D35]"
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
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#F0EEE9]/15 pb-3.5">
                  <span className="font-mono text-[clamp(10px,min(1vw,1.75vh),13px)] tracking-[0.2em] text-[#852D35] font-bold">
                    {card.index}
                  </span>
                  <span className="font-mono text-[clamp(9px,min(0.92vw,1.6vh),12px)] tracking-[0.18em] text-[#BFBDB8]/80 text-right">
                    {card.scope}
                  </span>
                </div>

                {/* Bottom Title, Description & Action */}
                <div className="relative z-10 pt-8">
                  <h3 className="font-hero text-[clamp(2.2rem,min(3.5vw,6.2vh),4.15rem)] font-bold leading-[0.92] tracking-[-0.02em] text-[#FAF8F4] [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]">
                    {card.code}
                  </h3>
                  <p className="mt-1.5 font-serif text-[clamp(1.05rem,min(1.35vw,2.4vh),1.5rem)] text-[#F0EEE9]/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    {card.fullName}
                  </p>

                  <p className="mt-[clamp(0.75rem,1.3vh,1.1rem)] max-w-[44ch] text-[clamp(13px,min(1.08vw,1.95vh),15.5px)] leading-[1.55] text-[#BFBDB8] [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    {card.description}
                  </p>

                  <div className="mt-[clamp(1.1rem,2.2vh,1.75rem)] flex items-end justify-between gap-4 border-t border-[#F0EEE9]/15 pt-[clamp(0.85rem,1.5vh,1.25rem)]">
                    <div>
                      <span className="block font-mono text-[clamp(9px,min(0.85vw,1.5vh),11px)] tracking-[0.2em] text-[#F0EEE9]/55">
                        {card.metaLabel}
                      </span>
                      <span className="mt-0.5 block font-serif text-[clamp(14px,min(1.25vw,2.2vh),18px)] text-[#F0EEE9]/85">
                        {card.metaValue}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2.5 border border-[#F0EEE9]/45 bg-[#090909]/60 px-[clamp(0.95rem,1.4vw,1.4rem)] py-[clamp(0.55rem,0.95vh,0.85rem)] font-mono text-[clamp(10px,min(1vw,1.75vh),13px)] tracking-[0.16em] text-[#F0EEE9] transition-all duration-200 group-hover:border-[#852D35] group-hover:bg-[#852D35] whitespace-nowrap shrink-0">
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-[1em] w-[1em] transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter onNavigatePage={onNavigate} />
    </main>
  );
};
