'use client';
import { useActionState } from 'react';
import { SubmitButton } from './Confirm';
import { input, labelCls, help, btnRed, btnLine, Notice } from './ui';

// Small forms that show a message after saving (users, password).
export function NewUserForm({ action, roles }) {
  const [state, run] = useActionState(action, {});
  return (
    <form action={run} className="space-y-4">
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      {state?.ok && <Notice>{state.ok}</Notice>}
      <div><label className={labelCls} htmlFor="u-name">Name</label><input id="u-name" name="name" className={input} /></div>
      <div><label className={labelCls} htmlFor="u-email">E-mail</label><input id="u-email" name="email" type="email" required className={input} /></div>
      <div>
        <label className={labelCls} htmlFor="u-role">Role</label>
        <select id="u-role" name="role" className={input} defaultValue="editor">
          {Object.entries(roles).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls} htmlFor="u-pw">Password</label>
        <input id="u-pw" name="password" type="password" autoComplete="new-password" required minLength={10} className={input} />
        <p className={help}>At least 10 characters. Share it with them privately.</p>
      </div>
      <SubmitButton className={btnRed}>Add user</SubmitButton>
    </form>
  );
}

export function ResetPasswordForm({ action, id }) {
  const [state, run] = useActionState(action, {});
  return (
    <form action={run} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input name="password" type="password" autoComplete="new-password" placeholder="New password" minLength={10} required className={`${input} h-9 w-[180px] py-1.5`} />
      <SubmitButton className={`${btnLine} h-9`}>Set</SubmitButton>
      {state?.error && <span className="text-[12px] text-[#c0161d]">{state.error}</span>}
      {state?.ok && <span className="text-[12px] text-[#1e7a43]">{state.ok}</span>}
    </form>
  );
}

export function ChangePasswordForm({ action }) {
  const [state, run] = useActionState(action, {});
  return (
    <form action={run} className="space-y-4" key={state?.ok || 'form'}>
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      {state?.ok && <Notice>{state.ok}</Notice>}
      <div><label className={labelCls} htmlFor="p-cur">Current password</label><input id="p-cur" name="current" type="password" autoComplete="current-password" required className={input} /></div>
      <div><label className={labelCls} htmlFor="p-new">New password</label><input id="p-new" name="password" type="password" autoComplete="new-password" required minLength={10} className={input} /><p className={help}>At least 10 characters. Changing it signs you out on other devices.</p></div>
      <div><label className={labelCls} htmlFor="p-conf">New password again</label><input id="p-conf" name="confirm" type="password" autoComplete="new-password" required className={input} /></div>
      <SubmitButton className={btnRed}>Change password</SubmitButton>
    </form>
  );
}
