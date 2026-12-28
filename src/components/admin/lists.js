// Admin-editable lists that share one editor (ListEditor.jsx). To add a list: give it a
// default in src/data/defaults.js, describe it here, and use it on a page.
import { CERTIFICATE_LABELS, PATENT_STATUS } from '../../data/content';

const LINK = 'Full address starting with https://';
const opts = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));
const same = (a) => a.map((v) => ({ value: v, label: v }));

export const LISTS = {
  demoLectures: {
    label: 'Demo lectures', icon: 'code', page: '/training#demo', item: 'lecture',
    help: 'Free lectures on the Training page, grouped by course. Paste a YouTube address (public or unlisted). Until you do, the lecture shows as “Coming soon”.',
    fields: [
      { k: 'course', label: 'Course', ph: 'Python' }, { k: 'title', label: 'Lecture title' },
      { k: 'videoUrl', label: 'Video address', ph: 'https://youtu.be/…' }, { k: 'duration', label: 'Duration', ph: '12 min' },
      { k: 'description', label: 'Short description', full: true },
    ],
  },
  internshipProjects: {
    label: 'Internship projects', icon: 'briefcase', page: '/internship#projects', item: 'project',
    help: 'Sample projects on the Internship page. Add a demonstration link when a completed project can be shown.',
    fields: [{ k: 'domain', label: 'Domain' }, { k: 'title', label: 'Project title' }, { k: 'description', label: 'Short description' }, { k: 'link', label: 'Demonstration link', hint: LINK }],
  },
  journals: {
    label: 'Journals', icon: 'book', page: '/research#opportunities', item: 'journal', titleKey: 'name',
    help: 'Add a journal only after checking it in Scopus Sources, and update the check date regularly. Do not promise acceptance or a fixed publication time.',
    fields: [
      { k: 'name', label: 'Official journal title' }, { k: 'issn', label: 'ISSN (print / online)' }, { k: 'subject', label: 'Subject area' }, { k: 'publisher', label: 'Official publisher' },
      { k: 'quartile', label: 'Scopus quartile', options: [{ value: '', label: 'Not stated' }, ...same(['Q1', 'Q2', 'Q3', 'Q4'])] },
      { k: 'indexing', label: 'Current indexing status', options: same(['Verification pending', 'Active']) },
      { k: 'verifiedOn', label: 'Checked on', ph: '28 Dec 2026' }, { k: 'firstDecision', label: 'Submission to first decision (typical)' },
      { k: 'publication', label: 'Acceptance to publication (typical)' }, { k: 'apc', label: 'Publication charges (APC)' }, { k: 'status', label: 'Manuscript status', ph: 'Open for submissions' },
    ],
  },
  conferences: {
    label: 'Conferences', icon: 'book', page: '/research#conference', item: 'conference', titleKey: 'name',
    help: 'Add only conferences with confirmed publication arrangements.',
    fields: [
      { k: 'name', label: 'Conference name' }, { k: 'country', label: 'Country' }, { k: 'dates', label: 'Dates' },
      { k: 'mode', label: 'Mode', options: same(['Hybrid', 'Online', 'In person']) }, { k: 'partner', label: 'Publication partner' }, { k: 'deadline', label: 'Submission deadline' },
    ],
  },
  patentListings: {
    label: 'Patent listings', icon: 'lightbulb', page: '/patents', item: 'patent or design',
    help: 'Utility patents and designs on the Patents page. Use real application details and verified ownership or licensing information only.',
    fields: [
      { k: 'title', label: 'Title', full: true },
      { k: 'type', label: 'Type', options: opts({ utility: 'Utility patent', design: 'Design' }) }, { k: 'status', label: 'Availability', options: opts(PATENT_STATUS), alias: { open: 'available', sold: 'closed' } },
      { k: 'applicationNo', label: 'Application number' }, { k: 'field', label: 'Field / product category' },
      { k: 'arrangement', label: 'What is offered', options: [{ value: '', label: 'Not stated' }, ...same(['Licensing', 'Assignment', 'Co-inventorship (genuine contribution)', 'New independent application'])] },
      { k: 'price', label: 'Total price', ph: '₹ 45,000', hint: 'Empty shows “On request”.' },
      { k: 'serviceFee', label: 'Professional fee' }, { k: 'govFee', label: 'Government fee' }, { k: 'gst', label: 'GST' }, { k: 'otherFee', label: 'Other charges' },
    ],
  },
  patentFees: {
    label: 'Patent fee table', icon: 'lightbulb', page: '/patents#fees', item: 'fee row', titleKey: 'component',
    help: 'The two fee tables on the Patents page. An empty fee shows “On request”.',
    fields: [{ k: 'component', label: 'Component', full: true }, { k: 'utility', label: 'Utility patent fee' }, { k: 'design', label: 'Design patent fee' }],
  },
  patentCertificates: {
    label: 'Certificate gallery', icon: 'award', page: '/patents', item: 'certificate',
    help: 'Real certificates only, with the owner’s permission. A published application is not a granted patent, so choose the right label. The gallery is hidden while this is empty.',
    fields: [
      { k: 'title', label: 'Title', full: true }, { k: 'label', label: 'Label', options: same(CERTIFICATE_LABELS) }, { k: 'type', label: 'Patent type', options: same(['Utility', 'Design']) },
      { k: 'applicationNo', label: 'Application number' }, { k: 'publicationNo', label: 'Publication number' }, { k: 'applicant', label: 'Applicant (if permitted)' },
      { k: 'filingDate', label: 'Filing date' }, { k: 'publicationDate', label: 'Publication date' }, { k: 'grantDate', label: 'Grant date' },
      { k: 'fileUrl', label: 'Certificate image or PDF', hint: `${LINK}. An address ending in .jpg or .png shows as a picture.`, full: true },
    ],
  },
  chapterCalls: {
    label: 'Chapter calls', icon: 'book', page: '/books#chapters', item: 'call',
    help: 'Calls for book chapters on the Books page.',
    fields: [
      { k: 'title', label: 'Book title', full: true }, { k: 'publication', label: 'Publisher' }, { k: 'contribution', label: 'Contribution' }, { k: 'fee', label: 'Chapter fee' }, { k: 'tentative', label: 'Tentative publication' },
      { k: 'deadline', label: 'Submission deadline' }, { k: 'format', label: 'Chapter format' }, { k: 'indexing', label: 'Indexing', full: true },
      { k: 'themes', label: 'Themes (one per line)', lines: true, full: true }, { k: 'brochureUrl', label: 'Brochure link', hint: LINK }, { k: 'guidelinesUrl', label: 'Author guidelines link', hint: LINK },
    ],
  },
  publishedBooks: {
    label: 'Published books', icon: 'book', page: '/books', item: 'book',
    help: 'Books for sale on the Books page. The section is hidden while this is empty.',
    fields: [{ k: 'title', label: 'Book title', full: true }, { k: 'authors', label: 'Authors' }, { k: 'isbn', label: 'ISBN' }, { k: 'price', label: 'Price' }, { k: 'coverUrl', label: 'Cover image link', hint: LINK }, { k: 'buyUrl', label: 'Buy link', hint: 'Optional. Empty opens the enquiry form.' }],
  },
  achievements: {
    label: 'Achievements', icon: 'star', page: '/', item: 'achievement', titleKey: 'label',
    help: 'Shown on the home page. Enter only figures you can prove. The section is hidden while this is empty.',
    fields: [{ k: 'value', label: 'Number', ph: '120+' }, { k: 'label', label: 'What it counts', ph: 'Students trained' }],
  },
};
