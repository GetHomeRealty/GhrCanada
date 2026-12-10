'use client';
import { useActionState } from 'react';
import { loginAction } from '@/app/admin/actions';
import { input, labelCls, btnRed, Notice } from './ui';
import { SubmitButton } from './Confirm';
import PasswordInput from './PasswordInput';

export default function LoginForm({ next }) {
  const [state, action] = useActionState(loginAction, {});
  return (
    <form action={action} className="space-y-4">
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      <input type="hidden" name="next" value={next || ''} />
      <div>
        <label htmlFor="email" className={labelCls}>E-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.email || ''} className={input} autoFocus />
      </div>
      <div>
        <label htmlFor="password" className={labelCls}>Password</label>
        <PasswordInput id="password" name="password" autoComplete="current-password" required />
      </div>
      <SubmitButton className={`${btnRed} w-full`} pendingText="Signing in…">Sign in</SubmitButton>
    </form>
  );
}
