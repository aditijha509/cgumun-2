import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_DATA, EventSlug, SITE_META } from '../data/eventData';
import { SiteFooter } from '../components/SiteFooter';

interface ContactPageProps {
  onNavigatePage: (slug: EventSlug) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigatePage }) => {
  const [email, setEmail] = useState('');
  const [doubt, setDoubt] = useState('');
  const [explanation, setExplanation] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const recipientEmail = SITE_META.contactRecipientEmail.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedDoubt = doubt.trim();
    const trimmedExplanation = explanation.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedDoubt) {
      setError('Please enter your doubt topic.');
      return;
    }
    if (!trimmedExplanation) {
      setError('Please explain your doubt so we can help you.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      if (recipientEmail) {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              email: trimmedEmail,
              _replyto: trimmedEmail,
              _subject: `CGUMUN Doubt: ${trimmedDoubt}`,
              doubt: trimmedDoubt,
              message: trimmedExplanation,
            }),
          }
        );
        if (!res.ok) {
          throw new Error('Unable to send right now.');
        }
      }
      setSent(true);
    } catch {
      setError('Could not send your message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setEmail('');
    setDoubt('');
    setExplanation('');
    setError('');
    setSent(false);
  };

  return (
    <main className="flex-1 flex flex-col bg-[#090909] text-[#F0EEE9]">
      <section className="relative flex-1 flex items-center bg-[#090909] overflow-hidden">
        <div className="editorial-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full px-6 py-16 sm:px-[4.2vw] sm:py-[clamp(4rem,8vh,6.5rem)]">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
            {/* Left: Simple Editorial Heading */}
            <div className="md:col-span-5">
              <div className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#BFBDB8]">
                <span className="h-px w-6 bg-[#852D35]" aria-hidden="true" />
                <span>{CONTACT_DATA.eyebrow}</span>
              </div>

              <h1 className="font-hero text-[clamp(2.5rem,9vw,3.85rem)] md:text-[clamp(2.75rem,min(4.8vw,8.4vh),5.4rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#FAF8F4]">
                {CONTACT_DATA.title}
              </h1>

              <p className="mt-5 max-w-[34ch] text-[clamp(0.92rem,1.12vw,1.1rem)] leading-[1.65] text-[#BFBDB8]">
                {CONTACT_DATA.intro}
              </p>

              <p className="mt-8 font-mono text-xs tracking-[0.16em] text-[#929292]">
                15 JAN 2027 · MBA GALLERY
              </p>
            </div>

            {/* Right: Simple 3-Field Doubt Form */}
            <div className="md:col-span-6 md:col-start-7 border border-[#F0EEE9]/15 bg-[#111111] p-7 sm:p-10">
              {sent ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#852D35] bg-[#852D35]/20 text-[#F0EEE9]">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF8F4]">
                        {recipientEmail ? 'Doubt Sent' : 'Ready to Connect Inbox'}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#BFBDB8]">
                        {recipientEmail
                          ? 'Your doubt has been sent to our inbox. We will reply to your email shortly.'
                          : 'Your message is validated and ready. Once the destination email address is added, submissions go straight into that inbox.'}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#F0EEE9]/12 pt-5">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 border border-[#F0EEE9] bg-[#F0EEE9] px-6 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer"
                    >
                      <span>ASK ANOTHER DOUBT</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] tracking-[0.16em] text-[#929292] mb-2"
                    >
                      YOUR EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-[#303030] bg-[#090909] px-4 py-3 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-doubt"
                      className="block font-mono text-[11px] tracking-[0.16em] text-[#929292] mb-2"
                    >
                      YOUR DOUBT *
                    </label>
                    <input
                      id="contact-doubt"
                      type="text"
                      required
                      value={doubt}
                      onChange={(e) => setDoubt(e.target.value)}
                      placeholder="e.g. Committee allotment, schedule, or rules"
                      className="w-full border border-[#303030] bg-[#090909] px-4 py-3 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-explanation"
                      className="block font-mono text-[11px] tracking-[0.16em] text-[#929292] mb-2"
                    >
                      EXPLAIN YOUR DOUBT *
                    </label>
                    <textarea
                      id="contact-explanation"
                      rows={5}
                      required
                      value={explanation}
                      onChange={(e) => setExplanation(e.target.value)}
                      placeholder="Write your question or doubt in detail..."
                      className="w-full resize-y border border-[#303030] bg-[#090909] px-4 py-3 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="border border-[#852D35] bg-[#852D35]/15 px-4 py-2.5 text-xs text-[#F0EEE9]">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-end border-t border-[#F0EEE9]/12 pt-5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 border border-[#F0EEE9] bg-[#F0EEE9] px-7 py-3 font-mono text-xs font-medium tracking-[0.15em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] disabled:opacity-60 cursor-pointer"
                    >
                      <span>{submitting ? 'SENDING...' : 'SEND DOUBT'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter onNavigatePage={onNavigatePage} />
    </main>
  );
};
