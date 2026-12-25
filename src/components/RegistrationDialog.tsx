import { useEffect, useRef } from 'react';
import { REGISTRATION_FORMS } from '../data/eventData';

export function RegistrationDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="registration-title"
      className="m-auto w-[min(28rem,92vw)] border border-hairline bg-charcoal p-7 text-ivory backdrop:bg-black/80">
      <div className="mb-6 flex items-center justify-between">
        <h2 id="registration-title" className="font-serif text-3xl">MUN Registration</h2>
        <button type="button" onClick={() => dialog.current?.close()}
          aria-label="Close registration" className="px-2 text-2xl">×</button>
      </div>
      <p>Choose a committee to open its Google Form in a new tab.</p>
      <div className="mt-5 grid gap-3">
        {Object.entries(REGISTRATION_FORMS).map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer"
            className="bg-oxblood p-3 text-center font-mono hover:underline">
            {name} ↗
          </a>
        ))}
      </div>
    </dialog>
  );
}
