import Page from '../../views/Contact';
import { getSettings } from '../../lib/store';

export const metadata = {
  title: 'Contact Us',
  description: 'Questions about courses, internships or research support? Call, email or send a message to BuildSoftTech, Pune.',
};

export default async function Route() {
  return <Page settings={await getSettings()} />;
}
