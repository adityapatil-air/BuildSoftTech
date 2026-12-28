import Page from '../../views/Patents';
import { getSettings } from '../../lib/store';

export const metadata = {
  title: 'Utility & Design Patent Services',
  description: 'Utility patent filing and design registration support in India, available patent opportunities and a clear fee structure.',
};

export default async function Route() {
  return <Page settings={await getSettings()} />;
}
