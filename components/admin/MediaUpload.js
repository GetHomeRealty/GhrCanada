'use client';
import { useActionState } from 'react';
import { uploadMediaAction } from '@/app/admin/actions';
import { PhotoInput } from './ItemForm';
import { SubmitButton } from './Confirm';
import { input, labelCls, help, btnRed, Notice } from './ui';

// Upload or replace a picture by name. With `name` given (a known slot) the name is fixed.
export default function MediaUpload({ name, label, src, compact = false }) {
  const [state, action] = useActionState(uploadMediaAction, {});
  return (
    <form action={action} className={compact ? 'space-y-2' : 'space-y-4'}>
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      {state?.ok && <Notice>{state.ok}</Notice>}
      {name ? (
        <input type="hidden" name="name" value={name} />
      ) : (
        <div>
          <label className={labelCls} htmlFor="m-name">Picture name</label>
          <input id="m-name" name="name" required placeholder="e.g. hood-oakville or precon-ap00263-2" className={input} />
          <p className={help}>Pages look pictures up by name. Using a name that already exists replaces that picture.</p>
        </div>
      )}
      <PhotoInput name="upload" src={src} label={label} removable={false} fit={name === 'logo' ? 'contain' : 'cover'} />
      <SubmitButton className={btnRed} pendingText="Uploading…">Upload</SubmitButton>
    </form>
  );
}
