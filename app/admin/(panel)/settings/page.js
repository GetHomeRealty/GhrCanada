import { requireUser } from '@/lib/auth';
import { getSite } from '@/lib/content';
import { settingsFields } from '@/lib/admin/schema';
import { defaultKeywords } from '@/lib/seo';
import { displayValue } from '@/lib/admin/form';
import { saveSettingsAction } from '@/app/admin/actions';
import ItemForm from '@/components/admin/ItemForm';
import { PageHead } from '@/components/admin/ui';

export const metadata = { title: 'Settings' };

export default async function Settings() {
  await requireUser();
  const site = getSite();
  const fields = settingsFields.map((f) => (f.section ? { section: f.section } : {
    name: f.name, label: f.label, type: f.type, help: f.help, placeholder: f.placeholder, required: f.required, rows: f.rows,
    // Show the built-in keyword list until someone writes their own.
    value: f.name === 'seo.keywords' && !site.seo?.keywords ? defaultKeywords.join(', ') : displayValue(f, site),
  }));
  return (
    <>
      <PageHead title="Settings" sub="Brokerage details used in the header, footer, contact page, search results and the home page badge." />
      <ItemForm action={saveSettingsAction} hidden={{}} fields={fields} submitLabel="Save settings" />
    </>
  );
}
