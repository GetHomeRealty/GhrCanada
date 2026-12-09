'use client';
import { useFormStatus } from 'react-dom';

// A submit button that asks first (for deleting things) and shows progress.
export function ConfirmButton({ message, className, children, ...rest }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => { if (message && !confirm(message)) e.preventDefault(); }}
      className={className}
      {...rest}
    >
      {pending ? 'Working…' : children}
    </button>
  );
}

export function SubmitButton({ className, children, pendingText = 'Saving…' }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className={className}>{pending ? pendingText : children}</button>;
}
