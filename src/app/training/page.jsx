import Page from '../../views/Training';
import { getSettings } from '../../lib/store';
import OpenBatches from '../../components/OpenBatches';
import QueryFlash from '../../components/QueryFlash';

export const metadata = {
  title: 'Software Training Programs',
  description: 'Data Science, Data Engineering, Data Analytics, DevOps, Python and Django training in Pune. Online, classroom, weekend and fast-track batches.',
};

export default async function Route() {
  return <Page settings={await getSettings()} batches={<><QueryFlash /><OpenBatches kind="course" back="/training" alt={false} /></>} />;
}
