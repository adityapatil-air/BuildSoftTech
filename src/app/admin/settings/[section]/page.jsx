import { notFound } from 'next/navigation';
import ListManager from '../../../../components/admin/ListManager';
import SettingsForm from '../../../../components/admin/SettingsForm';
import { FORMS, LISTS } from '../../../../components/admin/lists';
import { requireAdmin } from '../../../../lib/session';
import { readSettings } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

const find = (id) => (Object.hasOwn(LISTS, id) ? LISTS[id] : Object.hasOwn(FORMS, id) ? FORMS[id] : null);

export const generateMetadata = ({ params }) => ({ title: `Admin · ${find(params.section)?.label || 'Settings'}`, robots: { index: false, follow: false } });

export default async function AdminSettingsPage({ params: { section } }) {
  await requireAdmin(`/admin/settings/${section}`);
  const def = find(section);
  if (!def) notFound();
  let settings;
  try {
    settings = await readSettings();
  } catch (err) {
    console.error('[settings] admin read failed:', err.message);
    return (
      <>
        <div className="admin-toolbar"><h1>{def.label}</h1></div>
        <div className="admin-alert is-error">Could not load the saved content from the database. Nothing has been changed. Refresh this page to try again.</div>
      </>
    );
  }
  if (def.keys) return <SettingsForm key={section} id={section} initial={Object.fromEntries(def.keys.map((k) => [k, settings[k]]))} />;
  return <ListManager key={section} id={section} initial={settings[section]} />;
}
