import Page from '../../views/Research';
import { getSettings } from '../../lib/store';

export const metadata = {
  title: 'Research & Publication Support',
  description: 'Support for SCI and Scopus journals, IEEE and Springer conferences, and research collaboration, from manuscript to reviewer response.',
};

export default async function Route() {
  return <Page settings={await getSettings()} />;
}
