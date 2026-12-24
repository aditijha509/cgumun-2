import { useEffect, useRef, useState, type FormEvent } from 'react';

import { formsEnabled, submitForm } from '../lib/web3forms';

const committees = ['UNHRC', 'AIPPM', 'IP'];
const field = 'mt-2 block w-full border border-hairline bg-obsidian p-3 text-ivory';

export function RegistrationDialog({ committee, onClose }: {
  committee: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const sending = status === 'sending';

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formsEnabled || sending) return;
    const body = new FormData(event.currentTarget);
    body.set('subject', 'MUN registration for ' + body.get('committee'));
    setStatus('sending');
    try {
      await submitForm(body);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="registration-title"
      onCancel={event => { if (sending) event.preventDefault(); }}
      className="m-auto w-[min(28rem,92vw)] border border-hairline bg-charcoal p-7 text-ivory backdrop:bg-black/80">
      <div className="mb-6 flex items-center justify-between">
        <h2 id="registration-title" className="font-serif text-3xl">MUN Registration</h2>
        <button type="button" disabled={sending} onClick={() => dialog.current?.close()}
          aria-label="Close registration" className="px-2 text-2xl">×</button>
      </div>
      {!formsEnabled ? (
        <p>Registration is temporarily unavailable. Please check back later.</p>
      ) : status === 'sent' ? (
        <p role="status">Thank you. Your registration has been submitted.</p>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <fieldset disabled={sending} className="grid gap-4">
            <label>Full name
              <input className={field} name="name" autoComplete="name" required pattern=".*\S.*" />
            </label>
            <label>Email
              <input className={field} type="email" name="email" autoComplete="email" required />
            </label>
            <label>Committee
              <select className={field} name="committee" required
                defaultValue={committees.includes(committee) ? committee : ''}>
                <option value="" disabled>Select a committee</option>
                {committees.map(name => <option key={name}>{name}</option>)}
              </select>
            </label>
            <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
          </fieldset>
          {status === 'error' && <p role="alert">We couldn't confirm your submission. Please try again.</p>}
          <button disabled={sending} className="w-full bg-oxblood p-3 font-mono uppercase disabled:opacity-60">
            {sending ? 'Submitting…' : 'Submit registration'}
          </button>
        </form>
      )}
    </dialog>
  );
}
