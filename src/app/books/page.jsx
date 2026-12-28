import Page from '../../views/Books';
import { getSettings } from '../../lib/store';

export const metadata = {
  title: 'Book Chapters & ISBN Publishing',
  description: 'Contribute a chapter to an upcoming international edited book, or publish your own academic book with ISBN.',
};

export default async function Route({ searchParams }) {
  return <Page settings={await getSettings()} topic={String(searchParams?.topic || '')} about={String(searchParams?.about || '')} />;
}
