'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFormStatus } from 'react-dom';

// A submit button that asks first (for deleting things) and shows progress.
// The warning is our own box, not the browser's confirm(): browsers let people switch
// those off ("don't allow this site to show dialogs"), which would skip the warning.
export function ConfirmButton({ message, confirmLabel, className, children, ...rest }) {
  const { pending } = useFormStatus();
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const label = confirmLabel || (/^remove/i.test(message || '') ? 'Yes, remove' : 'Yes, delete');

  const go = () => {
    setOpen(false);
    // Submit through this button so the form sends exactly what a normal click would.
    btn.current?.form?.requestSubmit(btn.current);
  };

  return (
    <>
      <button
        ref={btn}
        type="submit"
        disabled={pending}
        onClick={(e) => { if (message && !open) { e.preventDefault(); setOpen(true); } }}
        className={className}
        {...rest}
      >
        {pending ? 'Working…' : children}
      </button>
      {open && <Warning message={message} label={label} onYes={go} onNo={() => setOpen(false)} />}
    </>
  );
}

function Warning({ message, label, onYes, onNo }) {
  const cancel = useRef(null);
  useEffect(() => {
    cancel.current?.focus();
    const key = (e) => { if (e.key === 'Escape') onNo(); };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [onNo]);

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onClick={onNo}>
      <div role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-text" onClick={(e) => e.stopPropagation()} className="w-full max-w-[420px] rounded-2xl bg-white p-6 text-left shadow-2xl">
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fdecec] text-[#c0161d]" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01" /></svg>
          </span>
          <div>
            <h2 id="confirm-title" className="text-[16px] font-semibold text-[#1d2230]">Are you sure?</h2>
            <p id="confirm-text" className="mt-1.5 text-[14px] leading-relaxed text-[#5b6070]">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2.5">
          <button ref={cancel} type="button" onClick={onNo} className="rounded-lg border border-[#e2e2e6] px-4 py-2 text-[14px] font-medium text-[#3a3f4c] hover:bg-[#f4f4f6]">Cancel</button>
          <button type="button" onClick={onYes} className="rounded-lg bg-[#c0161d] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#a51118]">{label}</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function SubmitButton({ className, children, pendingText = 'Saving…' }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className={className}>{pending ? pendingText : children}</button>;
}
