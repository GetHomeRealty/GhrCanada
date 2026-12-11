'use server';
// Everything the admin forms do. Each action checks the signed-in user first, and every
// content change refreshes the public pages (revalidatePath) so edits show at once.
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import fs from 'node:fs';
import path from 'node:path';
import {
  requireUser, startSession, endSession, findUserByEmail, checkPassword, hashPassword,
  passwordProblem, loginBlocked, ROLES, canSeeLeads,
} from '@/lib/auth';
import { getDb, logActivity, UPLOAD_DIR } from '@/lib/db';
import * as store from '@/lib/store';
import { collections, settingsFields } from '@/lib/admin/schema';
import { readForm } from '@/lib/admin/form';
import { saveUpload, saveLooseUpload, saveVideoUpload, savePlanUpload, removeLooseUpload, removeUpload, safeName } from '@/lib/admin/uploads';
import { updateLead, deleteLead, getLead, markLeadCrm, LEAD_STATUSES } from '@/lib/leads';
import { sendLeadToCrm } from '@/lib/crm';
import { seoPaths } from '@/lib/admin/seo-pages';
import { trashItem, trashLead, trashMedia, restore, destroy, emptyTrash, trashKind } from '@/lib/trash';

const refreshSite = () => revalidatePath('/', 'layout');
const formValues = (fd) => Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === 'string'));

// ---------- sign in / out ----------
export async function loginAction(prev, fd) {
  const email = String(fd.get('email') || '').trim();
  const password = String(fd.get('password') || '');
  const guard = await loginBlocked(email);
  if (guard.blocked) return { error: 'Too many attempts. Please wait 15 minutes and try again.', email };
  const user = findUserByEmail(email);
  if (!user || !user.active || !checkPassword(password, user.pass)) {
    guard.fail();
    return { error: 'Wrong e-mail or password.', email };
  }
  guard.clear();
  await startSession(user);
  logActivity(user.email, 'signed in', null);
  const next = String(fd.get('next') || '');
  redirect(next.startsWith('/admin') ? next : '/admin');
}

export async function logoutAction() {
  await endSession();
  redirect('/admin/login');
}

// ---------- collections (team, testimonials, precon, posts, ...) ----------
function uniqueProblem(key, id, data) {
  const checks = { team: ['slug'], precon: ['code', 'slug'], posts: ['slug'], videos: ['id'] }[key] || [];
  const others = store.list(key).filter((x) => x._id !== id);
  for (const f of checks) {
    if (data[f] && others.some((o) => o[f] === data[f])) return { [f]: 'Another entry already uses this. Please make it unique.' };
  }
  return null;
}

export async function saveItemAction(prev, fd) {
  const user = await requireUser();
  const key = String(fd.get('_collection'));
  const def = collections[key];
  if (!def) return { error: 'Unknown section.' };
  const id = String(fd.get('_id') || '') || null;
  const existing = id ? store.get(key, id) : null;
  if (id && !existing) return { error: 'This entry no longer exists.' };
  if (!id && def.fixed) return { error: 'New entries cannot be added here.' };

  const { data, errors } = readForm(def.fields, fd, existing || {});
  if (data.pending && !data.hidden) delete data.pending; // un-hiding a submitted review approves it
  const dup = uniqueProblem(key, id, data);
  if (dup) Object.assign(errors, dup);
  // Collection-specific checks (e.g. a review video needs a file or an Instagram link).
  if (def.validate) Object.assign(errors, def.validate(data, fd) || {});
  if (Object.keys(errors).length) return { errors, values: formValues(fd), error: 'Please fix the highlighted fields.' };

  try {
    // Pictures: named photos (team-<slug>, precon-<code>, ...) and per-item covers.
    for (const f of def.fields) {
      if (f.type === 'photo') {
        const name = f.media(data);
        const oldName = existing && f.media(existing);
        const file = fd.get(`file__${f.name}`);
        if (fd.get(`${f.name}__remove`) === '1' && oldName) removeUpload(oldName);
        if (file && file.size) await saveUpload(name, file);
        else if (oldName && name && oldName !== name) renameUpload(oldName, name);
      }
      if (f.type === 'cover') {
        const file = fd.get(`file__${f.name}`);
        if (file && file.size) data[f.name] = await saveLooseUpload(key, file);
      }
      if (f.type === 'video') {
        const file = fd.get(`file__${f.name}`);
        const old = existing?.[f.name];
        if (file && file.size) {
          data[f.name] = await saveVideoUpload(key, file);
          if (old) removeLooseUpload(old);
        } else if (fd.get(`${f.name}__remove`) === '1' && old) removeLooseUpload(old);
      }
      if (f.type === 'plan') {
        const file = fd.get(`file__${f.name}`);
        const old = existing?.[f.name]?.file;
        if (file && file.size) {
          data[f.name] = { ...data[f.name], file: await savePlanUpload(`${key}-plan`, file) };
          if (old) removeLooseUpload(old);
        } else if (fd.get(`${f.name}__remove`) === '1' && old) removeLooseUpload(old);
      }
    }
  } catch (e) {
    return { values: formValues(fd), error: e.message };
  }

  const newId = store.save(key, id || (key === 'videos' ? data.id : key === 'team' || key === 'posts' ? data.slug : key === 'precon' ? data.code : null), data, user.email, { position: def.newOnTop ? 'top' : 'bottom' });
  refreshSite();
  redirect(`/admin/c/${key}?saved=${encodeURIComponent(newId)}`);
}

// When a web address changes, keep the uploaded photo by renaming it.
function renameUpload(from, to) {
  for (const ext of ['webp', 'jpg', 'jpeg', 'png', 'gif']) {
    const a = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, `${safeName(from)}.${ext}`);
    if (fs.existsSync(/*turbopackIgnore: true*/ a)) {
      removeUpload(to);
      fs.renameSync(/*turbopackIgnore: true*/ a, path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, `${safeName(to)}.${ext}`));
    }
  }
}

export async function deleteItemAction(fd) {
  const user = await requireUser();
  const key = String(fd.get('_collection'));
  const def = collections[key];
  if (!def || def.fixed) return;
  const item = store.get(key, String(fd.get('_id')));
  if (!item) return;
  // Moved to the trash (restorable); its video file is only removed when the trash is emptied.
  trashItem(key, item._id, def.title(item) || item._id, user.email);
  refreshSite();
  redirect(`/admin/c/${key}?deleted=1`);
}

export async function moveItemAction(fd) {
  const user = await requireUser();
  const key = String(fd.get('_collection'));
  if (!collections[key]) return;
  store.move(key, String(fd.get('_id')), Number(fd.get('dir')) < 0 ? -1 : 1, user.email);
  refreshSite();
  revalidatePath(`/admin/c/${key}`);
}

export async function toggleHiddenAction(fd) {
  const user = await requireUser();
  const key = String(fd.get('_collection'));
  const item = collections[key] && store.get(key, String(fd.get('_id')));
  if (!item) return;
  const next = { ...item, hidden: !item.hidden };
  if (!next.hidden) delete next.pending; // showing a submitted review = approving it
  store.save(key, item._id, next, user.email);
  refreshSite();
  revalidatePath(`/admin/c/${key}`);
}

// Approve a review sent from the website: publish it and clear the pending flag.
export async function approveReviewAction(fd) {
  const user = await requireUser();
  const item = store.get('testimonials', String(fd.get('_id')));
  if (!item) return;
  const { pending, ...rest } = item;
  store.save('testimonials', item._id, { ...rest, hidden: false }, user.email);
  logActivity(user.email, 'approved review', item.name);
  refreshSite();
  if (fd.get('_back') === 'edit') redirect(`/admin/c/testimonials?saved=${encodeURIComponent(item._id)}`);
  revalidatePath('/admin', 'layout');
}

// ---------- settings ----------
export async function saveSettingsAction(prev, fd) {
  const user = await requireUser();
  const fields = settingsFields.filter((f) => f.name);
  const { data, errors } = readForm(fields, fd, store.getSettings('site'));
  if (Object.keys(errors).length) return { errors, values: formValues(fd), error: 'Please fix the highlighted fields.' };
  store.save('settings', 'site', data, user.email);
  refreshSite();
  return { ok: 'Saved. The website now shows the new details.' };
}

// ---------- SEO (one website page at a time) ----------
export async function saveSeoAction(prev, fd) {
  const user = await requireUser();
  const path = String(fd.get('path') || '');
  if (!seoPaths.has(path)) return { error: 'Unknown page.' };
  const clean = (k, max) => String(fd.get(k) || '').replace(/\s+/g, ' ').trim().slice(0, max);
  const entry = fd.get('reset') ? {} : {
    title: clean('title', 200),
    description: clean('description', 400),
    keywords: clean('keywords', 600),
    noindex: fd.get('noindex') === 'on',
  };
  const seo = store.getSettings('seo');
  const pages = { ...(seo.pages || {}) };
  if (entry.title || entry.description || entry.keywords || entry.noindex) pages[path] = entry;
  else delete pages[path];
  store.save('settings', 'seo', { ...seo, pages }, user.email);
  refreshSite();
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin/seo');
  return { ok: fd.get('reset') ? 'Back to the built-in text.' : 'Saved. Google will pick it up on its next visit.', at: Date.now() };
}

// ---------- media ----------
export async function uploadMediaAction(prev, fd) {
  await requireUser();
  const name = safeName(fd.get('name'));
  if (!name) return { error: 'Give the picture a name (letters, numbers and dashes).' };
  try {
    const src = await saveUpload(name, fd.get('file__upload'));
    if (!src) return { error: 'Choose a picture to upload.' };
  } catch (e) {
    return { error: e.message };
  }
  refreshSite();
  revalidatePath('/admin/media');
  return { ok: `Uploaded "${name}".` };
}

export async function deleteMediaAction(fd) {
  const user = await requireUser();
  const name = safeName(fd.get('name'));
  trashMedia(name, user.email);
  refreshSite();
  revalidatePath('/admin/media');
}

// ---------- leads ----------
export async function updateLeadAction(fd) {
  const user = await requireUser('leads');
  const id = String(fd.get('id'));
  const status = String(fd.get('status') || '');
  updateLead(id, { status: LEAD_STATUSES.includes(status) ? status : null, notes: fd.has('notes') ? String(fd.get('notes')) : null });
  logActivity(user.email, 'updated lead', id);
  revalidatePath(`/admin/leads/${id}`);
  revalidatePath('/admin/leads');
}

export async function deleteLeadAction(fd) {
  const user = await requireUser('admin');
  const id = String(fd.get('id'));
  trashLead(id, user.email);
  redirect('/admin/leads?deleted=1');
}

export async function resendLeadAction(fd) {
  const user = await requireUser('leads');
  const lead = getLead(String(fd.get('id')));
  if (!lead) return;
  const r = await sendLeadToCrm(lead.data);
  markLeadCrm(lead.id, !r.ok ? 'failed' : r.forwarded === false ? 'not configured' : 'sent');
  logActivity(user.email, 'resent lead to CRM', lead.id);
  revalidatePath(`/admin/leads/${lead.id}`);
}

// ---------- users ----------
export async function createUserAction(prev, fd) {
  const me = await requireUser('admin');
  const email = String(fd.get('email') || '').trim().toLowerCase();
  const name = String(fd.get('name') || '').trim();
  const role = ROLES[fd.get('role')] ? String(fd.get('role')) : 'editor';
  const pw = String(fd.get('password') || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid e-mail address.' };
  if (findUserByEmail(email)) return { error: 'There is already a user with that e-mail.' };
  const bad = passwordProblem(pw);
  if (bad) return { error: bad };
  getDb().prepare('INSERT INTO users (email, name, role, pass) VALUES (?, ?, ?, ?)').run(email, name || null, role, hashPassword(pw));
  logActivity(me.email, 'added user', email);
  revalidatePath('/admin/users');
  return { ok: `Added ${email}. Give them the password you chose; they can change it under My account.` };
}

export async function updateUserAction(fd) {
  const me = await requireUser('admin');
  const id = Number(fd.get('id'));
  if (id === me.id) return; // you cannot demote or switch off yourself
  const role = ROLES[fd.get('role')] ? String(fd.get('role')) : null;
  const active = fd.get('active') === '1' ? 1 : 0;
  getDb().prepare('UPDATE users SET role = COALESCE(?, role), active = ? WHERE id = ?').run(role, active, id);
  logActivity(me.email, 'updated user', String(id));
  revalidatePath('/admin/users');
}

export async function resetUserPasswordAction(prev, fd) {
  const me = await requireUser('admin');
  const id = Number(fd.get('id'));
  const pw = String(fd.get('password') || '');
  const bad = passwordProblem(pw);
  if (bad) return { error: bad };
  getDb().prepare('UPDATE users SET pass = ? WHERE id = ?').run(hashPassword(pw), id);
  logActivity(me.email, 'reset password', String(id));
  return { ok: 'Password changed. That user is signed out everywhere.' };
}

export async function deleteUserAction(fd) {
  const me = await requireUser('admin');
  const id = Number(fd.get('id'));
  if (id === me.id) return;
  getDb().prepare('DELETE FROM users WHERE id = ?').run(id);
  logActivity(me.email, 'deleted user', String(id));
  revalidatePath('/admin/users');
}

export async function changeOwnPasswordAction(prev, fd) {
  const me = await requireUser();
  const row = getDb().prepare('SELECT * FROM users WHERE id = ?').get(me.id);
  if (!checkPassword(String(fd.get('current') || ''), row.pass)) return { error: 'Your current password is not right.' };
  const pw = String(fd.get('password') || '');
  const bad = passwordProblem(pw);
  if (bad) return { error: bad };
  if (pw !== String(fd.get('confirm') || '')) return { error: 'The two new passwords do not match.' };
  getDb().prepare('UPDATE users SET pass = ? WHERE id = ?').run(hashPassword(pw), me.id);
  const fresh = getDb().prepare('SELECT * FROM users WHERE id = ?').get(me.id);
  await startSession(fresh); // stay signed in here; other devices are signed out
  logActivity(me.email, 'changed own password', null);
  return { ok: 'Password changed.' };
}


// ---------- trash ----------
export async function restoreTrashAction(fd) {
  const user = await requireUser();
  if (!canSeeLeads(user) && trashKind(String(fd.get('id'))) === 'lead') redirect('/admin?denied=1');
  const problem = restore(String(fd.get('id')), user.email);
  refreshSite();
  revalidatePath('/admin', 'layout');
  redirect(problem ? `/admin/trash?error=${encodeURIComponent(problem)}` : '/admin/trash?restored=1');
}

export async function destroyTrashAction(fd) {
  const user = await requireUser('admin');
  destroy(String(fd.get('id')), user.email);
  revalidatePath('/admin', 'layout');
  redirect('/admin/trash?deleted=1');
}

export async function emptyTrashAction() {
  const user = await requireUser('admin');
  emptyTrash(user.email);
  revalidatePath('/admin', 'layout');
  redirect('/admin/trash?emptied=1');
}
