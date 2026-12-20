import React, { useEffect, useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { AIPPM_DATA, EventSlug } from '../data/eventData';

type CommitteeSlug = 'unhrc' | 'aippm';

interface RegistrationModalProps {
  isOpen: boolean;
  initialEvent: EventSlug;
  preselectedOption?: string;
  onClose: () => void;
}

interface SubmissionRecord {
  referenceId: string;
  event: CommitteeSlug;
  fullName: string;
  email: string;
  institution: string;
  preference: string;
  submittedAt: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  initialEvent,
  preselectedOption = '',
  onClose,
}) => {
  const normalizedInitial: CommitteeSlug =
    initialEvent === 'aippm' ? 'aippm' : 'unhrc';
  const [selectedEvent, setSelectedEvent] = useState<CommitteeSlug>(normalizedInitial);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [preference, setPreference] = useState(preselectedOption);
  const [experience, setExperience] = useState('First-Time Delegate');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SubmissionRecord | null>(null);

  const unhrcOptions = [
    'UNHRC — General Country Delegation',
    'UNHRC — Gender Equality & Discrimination',
    'UNHRC — Child Labour & Human Trafficking',
    'UNHRC — Freedom of Speech & Refugee Rights',
  ];

  useEffect(() => {
    setSelectedEvent(normalizedInitial);
    if (preselectedOption) {
      setPreference(preselectedOption);
    } else {
      setPreference(
        normalizedInitial === 'unhrc'
          ? unhrcOptions[0]
          : AIPPM_DATA.roles[0].title
      );
    }
    setError('');
  }, [normalizedInitial, preselectedOption, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const optionList =
    selectedEvent === 'unhrc'
      ? unhrcOptions
      : AIPPM_DATA.roles.map((r) => r.title);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !institution.trim()) {
      setError('Please complete your name, email address, and institution.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    const record: SubmissionRecord = {
      referenceId: `${selectedEvent.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      event: selectedEvent,
      fullName: fullName.trim(),
      email: email.trim(),
      institution: institution.trim(),
      preference: preference || optionList[0],
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('conclave_registrations') || '[]');
      localStorage.setItem('conclave_registrations', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota errors
    }

    setReceipt(record);
    setError('');
  };

  const resetForm = () => {
    setReceipt(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setInstitution('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#303030] bg-[#090909] p-6 sm:p-10 text-[#F0EEE9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#303030] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#929292]">
              MODEL UNITED NATIONS · DELEGATE APPLICATION
            </p>
            <h2
              id="registration-modal-title"
              className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#F0EEE9]"
            >
              {receipt ? 'Application Recorded' : 'Register Interest'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="flex h-10 w-10 items-center justify-center border border-[#303030] text-[#929292] hover:border-[#F0EEE9] hover:text-[#F0EEE9] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {receipt ? (
          <div className="pt-8 space-y-6">
            <div className="flex items-start gap-4 border border-[#303030] bg-[#151515] p-5">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-[#852D35] bg-[#852D35]/20 text-[#F0EEE9]">
                <Check className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.1em] text-[#F0EEE9]">
                  PROVISIONAL REFERENCE · {receipt.referenceId}
                </p>
                <p className="mt-2 text-sm text-[#929292] leading-relaxed">
                  Your provisional application for{' '}
                  <span className="text-[#F0EEE9]">
                    Model United Nations —{' '}
                    {receipt.event === 'unhrc'
                      ? 'UNHRC (United Nations Human Rights Council)'
                      : 'AIPPM (All India Political Parties Meet)'}
                  </span>{' '}
                  has been saved locally. Official allotment confirmation and fee payment instructions will follow once final event dates and matrices are published.
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#303030] border-y border-[#303030] text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-[#929292]">DELEGATE</dt>
                <dd className="text-[#F0EEE9] text-right">{receipt.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-[#929292]">INSTITUTION</dt>
                <dd className="text-[#F0EEE9] text-right">{receipt.institution}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-[#929292]">
                  {receipt.event === 'unhrc' ? 'UNHRC TRACK PREFERENCE' : 'PORTFOLIO PREFERENCE'}
                </dt>
                <dd className="text-[#F0EEE9] text-right">{receipt.preference}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="font-mono text-xs tracking-[0.1em] text-[#929292] hover:text-[#F0EEE9] underline underline-offset-4 cursor-pointer"
              >
                SUBMIT ANOTHER APPLICATION
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#F0EEE9] bg-[#F0EEE9] px-6 py-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[#090909] hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] transition-colors cursor-pointer"
              >
                RETURN TO PAGE
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-6" noValidate>
            {/* Committee Switcher */}
            <div>
              <label className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2.5">
                SELECT COMMITTEE (MODEL UNITED NATIONS)
              </label>
              <div className="grid grid-cols-2 border border-[#303030]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEvent('unhrc');
                    setPreference(unhrcOptions[0]);
                  }}
                  className={`py-3 px-4 text-left transition-colors cursor-pointer ${
                    selectedEvent === 'unhrc'
                      ? 'bg-[#151515] text-[#F0EEE9] border-b-2 border-b-[#852D35]'
                      : 'bg-[#090909] text-[#929292] hover:text-[#F0EEE9]'
                  }`}
                >
                  <span className="block font-mono text-[10px] tracking-[0.12em] text-[#929292]">
                    COMMITTEE 01
                  </span>
                  <span className="mt-0.5 block font-serif text-lg">
                    UNHRC
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEvent('aippm');
                    setPreference(AIPPM_DATA.roles[0].title);
                  }}
                  className={`py-3 px-4 text-left border-l border-[#303030] transition-colors cursor-pointer ${
                    selectedEvent === 'aippm'
                      ? 'bg-[#151515] text-[#F0EEE9] border-b-2 border-b-[#852D35]'
                      : 'bg-[#090909] text-[#929292] hover:text-[#F0EEE9]'
                  }`}
                >
                  <span className="block font-mono text-[10px] tracking-[0.12em] text-[#929292]">
                    COMMITTEE 02
                  </span>
                  <span className="mt-0.5 block font-serif text-lg">
                    AIPPM
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-fullname"
                  className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2"
                >
                  FULL NAME *
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full border border-[#303030] bg-[#151515] px-3.5 py-2.5 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2"
                >
                  EMAIL ADDRESS *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="delegate@university.edu"
                  className="w-full border border-[#303030] bg-[#151515] px-3.5 py-2.5 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-institution"
                  className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2"
                >
                  COLLEGE / INSTITUTION *
                </label>
                <input
                  id="reg-institution"
                  type="text"
                  required
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Institution name"
                  className="w-full border border-[#303030] bg-[#151515] px-3.5 py-2.5 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2"
                >
                  CONTACT NUMBER
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                  className="w-full border border-[#303030] bg-[#151515] px-3.5 py-2.5 text-sm text-[#F0EEE9] placeholder:text-[#929292]/60 focus:border-[#F0EEE9] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-preference"
                  className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2"
                >
                  {selectedEvent === 'unhrc' ? 'AGENDA / DELEGATION TRACK' : 'PORTFOLIO / BENCH PREFERENCE'}
                </label>
                <select
                  id="reg-preference"
                  value={preference}
                  onChange={(e) => setPreference(e.target.value)}
                  className="w-full border border-[#303030] bg-[#151515] px-3.5 py-2.5 text-sm text-[#F0EEE9] focus:border-[#F0EEE9] focus:outline-none"
                >
                  {optionList.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-experience"
                  className="block font-mono text-[11px] tracking-[0.12em] text-[#929292] mb-2"
                >
                  PRIOR EXPERIENCE
                </label>
                <select
                  id="reg-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full border border-[#303030] bg-[#151515] px-3.5 py-2.5 text-sm text-[#F0EEE9] focus:border-[#F0EEE9] focus:outline-none"
                >
                  <option value="First-Time Delegate">First-Time Delegate</option>
                  <option value="1–3 Conferences">1–3 Conferences</option>
                  <option value="4+ Conferences">4+ Conferences</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="border border-[#852D35] bg-[#852D35]/15 px-4 py-2.5 text-xs text-[#F0EEE9]">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#303030] pt-6">
              <p className="text-xs text-[#929292]">
                Delegate fee: <span className="text-[#F0EEE9]">[Placeholder — To Be Announced]</span>
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 border border-[#F0EEE9] bg-[#F0EEE9] px-7 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#090909] transition-colors duration-150 hover:bg-[#852D35] hover:border-[#852D35] hover:text-[#F0EEE9] cursor-pointer"
              >
                <span>SUBMIT APPLICATION</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
