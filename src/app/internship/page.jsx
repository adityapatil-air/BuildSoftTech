import Page from '../../views/Internship';
import { getSettings } from '../../lib/store';
import OpenBatches from '../../components/OpenBatches';
import QueryFlash from '../../components/QueryFlash';

export const metadata = {
  title: 'Industry Internship Program',
  description: 'Internships of 45 days to 6 months on live projects with mentor reviews, an offer letter and a completion certificate with verification ID.',
};

export default async function Route() {
  return <Page settings={await getSettings()} batches={<><QueryFlash /><OpenBatches kind="internship" back="/internship" alt={false} /></>} />;
}
