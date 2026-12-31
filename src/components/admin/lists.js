// Admin-editable lists that share one table and editor (ListManager.jsx, RowEditor.jsx). To add a list: give it a
// default in src/data/defaults.js, describe it here, and use it on a page.
import { CERTIFICATE_LABELS, PATENT_STATUS, defaultMembers } from '../../data/content';

const LINK = 'Full address starting with https://';
const opts = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));
const same = (a) => a.map((v) => ({ value: v, label: v }));

const ICONS = ['brain', 'database', 'chart', 'infinity', 'flask', 'terminal', 'globe', 'code', 'cloud', 'sparkles', 'blocks', 'laptop'];
const FEATURED = { k: 'featured', label: 'Highlight this plan', check: true, only: true };
const INCLUDES = { k: 'features', label: 'Includes (one per line)', lines: true, full: true };

// One entry per editable list. cols: table columns after the title. filter: field for the
// dropdown above the table. min: rows that must remain (these lists cannot hide rows).
// Field types: options, lines (array, one per line), tags (array, commas), area, check, members (places with a price).
export const LISTS = {
  courses: {
    label: 'Course catalogue', icon: 'code', page: '/training', item: 'course', min: 1, cols: ['duration', 'fee', 'admission'],
    help: 'Course cards on the Training page. To run a batch students can enrol in, use Batches & students.',
    fields: [
      { k: 'title', label: 'Title', full: true }, { k: 'fee', label: 'Fee', ph: '₹ 24,999', hint: 'Empty shows “Fee on request”.' }, { k: 'duration', label: 'Duration', ph: '3 months' },
      { k: 'admission', label: 'Batch / admission status', ph: 'Admissions open, starts 15 Jan', hint: 'Optional. Shown on the course card.' }, { k: 'icon', label: 'Icon', options: same(ICONS), def: 'code' },
      { k: 'summary', label: 'What it covers', area: true, full: true }, { k: 'tags', label: 'Tools (comma separated)', tags: true, full: true },
      { k: 'syllabusUrl', label: 'Syllabus PDF link', hint: 'Optional. Adds a Download syllabus link.', ph: 'https://', full: true },
    ],
  },
  internshipPlans: {
    label: 'Internship plans', icon: 'briefcase', page: '/internship', item: 'plan', titleKey: 'name', min: 1, cols: ['duration', 'fee', 'featured'],
    help: 'Plans on the Internship page. An empty fee shows “Fee on request”.',
    fields: [{ k: 'name', label: 'Name' }, { k: 'duration', label: 'Duration' }, { k: 'fee', label: 'Fee', ph: '₹ 4,999', hint: 'Shown with “/ intern”.' }, FEATURED, INCLUDES],
  },
  patentPlans: {
    label: 'Patent plans', icon: 'lightbulb', page: '/patents', item: 'plan', titleKey: 'name', min: 1, cols: ['fee', 'featured'],
    help: 'Patent service plans. An empty fee shows “Fee on request”.',
    fields: [{ k: 'name', label: 'Name' }, { k: 'fee', label: 'Fee', ph: '₹ 4,999', hint: 'Shown with “+ govt. fee”.' }, FEATURED, INCLUDES],
  },
  researchPackages: {
    label: 'Research packages', icon: 'flask', page: '/research', item: 'package', titleKey: 'name', min: 1, cols: ['includes', 'fee'],
    help: 'The packages table on the Research page. An empty fee shows “On request”.',
    fields: [{ k: 'name', label: 'Package' }, { k: 'fee', label: 'Fee', ph: '₹ 9,999' }, { k: 'includes', label: 'Includes', area: true, full: true }],
  },
  authorBooks: {
    label: 'Author books', icon: 'book', page: '/books', item: 'book', cols: ['role', 'price', 'status'], filter: 'status',
    help: 'Books open to authors on the Books page. A book marked Sold out stays on the page as “Full”.',
    fields: [
      { k: 'title', label: 'Book title', full: true }, { k: 'price', label: 'Price to become an author', ph: '₹ 3,000', hint: 'Empty shows “Price on request”.' },
      { k: 'role', label: 'Author type', ph: 'Chapter author', hint: 'Optional.' }, { k: 'status', label: 'Status', options: opts({ open: 'Open', sold: 'Sold out' }) },
      { k: 'details', label: 'Details', area: true, full: true, ph: 'Publisher, ISBN, subject area, chapter topics, last date, what the price includes…' },
    ],
  },
  testimonials: {
    label: 'Testimonials', icon: 'star', page: '/', item: 'review', titleKey: 'name', cols: ['role', 'quote'],
    help: 'Reviews on the home page. Add only real reviews, with the learner’s permission. The section is hidden while this is empty.',
    fields: [{ k: 'name', label: 'Name' }, { k: 'role', label: 'Course or program', ph: 'Data Science, Batch 2026' }, { k: 'quote', label: 'Review', area: true, full: true }],
  },
  demoLectures: {
    cols: ['course', 'duration', 'videoUrl'], filter: 'course',
    label: 'Demo lectures', icon: 'code', page: '/training#demo', item: 'lecture',
    help: 'Free lectures on the Training page, grouped by course. Paste a YouTube address (public or unlisted). Until you do, the lecture shows as “Coming soon”.',
    fields: [
      { k: 'course', label: 'Course', ph: 'Python' }, { k: 'title', label: 'Lecture title' },
      { k: 'videoUrl', label: 'Video address', ph: 'https://youtu.be/…' }, { k: 'duration', label: 'Duration', ph: '12 min' },
      { k: 'description', label: 'Short description', full: true },
    ],
  },
  internshipProjects: {
    cols: ['domain', 'link'], filter: 'domain',
    label: 'Internship projects', icon: 'briefcase', page: '/internship#projects', item: 'project',
    help: 'Projects on the Internship page. Add a demonstration link when a completed project can be shown.',
    fields: [{ k: 'domain', label: 'Domain' }, { k: 'title', label: 'Project title' }, { k: 'description', label: 'Short description' }, { k: 'link', label: 'Demonstration link', hint: LINK }],
  },
  journals: {
    cols: ['issn', 'quartile', 'indexing', 'verifiedOn'], filter: 'indexing',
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
    cols: ['country', 'dates', 'mode', 'deadline'],
    label: 'Conferences', icon: 'book', page: '/research#conference', item: 'conference', titleKey: 'name',
    help: 'Add only conferences with confirmed publication arrangements.',
    fields: [
      { k: 'name', label: 'Conference name' }, { k: 'country', label: 'Country' }, { k: 'dates', label: 'Dates' },
      { k: 'mode', label: 'Mode', options: same(['Hybrid', 'Online', 'In person']) }, { k: 'partner', label: 'Publication partner' }, { k: 'deadline', label: 'Submission deadline' },
    ],
  },
  patentListings: {
    cols: ['type', 'field', 'members', 'status'], filter: 'status',
    label: 'Patent listings', icon: 'lightbulb', page: '/patents', item: 'patent or design',
    help: 'Utility patents and designs on the Patents page. For a design, set Type to Design: it appears in the design table. Visitors click a patent to see its member places. Use real patents and verified ownership or licensing information only.',
    fields: [
      { k: 'title', label: 'Title', full: true },
      { k: 'type', label: 'Type', options: opts({ utility: 'Utility patent', design: 'Design' }) }, { k: 'status', label: 'Availability', options: opts(PATENT_STATUS), alias: { open: 'available', sold: 'closed' } },
      { k: 'field', label: 'Field / product category' },
      { k: 'arrangement', label: 'What is offered', options: [{ value: '', label: 'Not stated' }, ...same(['Licensing', 'Assignment', 'Co-inventorship (genuine contribution)', 'New independent application'])] },
      { k: 'members', label: 'Member places and prices', members: true, max: 10, def: defaultMembers, full: true, hint: 'Untick “Available” when a place is filled: the others keep their number, and the website skips it. An empty price shows “On request”.' },
    ],
  },
  patentFees: {
    cols: ['utility', 'design'],
    label: 'Patent fee table', icon: 'lightbulb', page: '/patents#fees', item: 'fee row', titleKey: 'component',
    help: 'The two fee tables on the Patents page. An empty fee shows “On request”.',
    fields: [{ k: 'component', label: 'Component', full: true }, { k: 'utility', label: 'Utility patent fee' }, { k: 'design', label: 'Design patent fee' }],
  },
  patentCertificates: {
    cols: ['label', 'type', 'applicationNo'], filter: 'label',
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
    cols: ['publication', 'fee', 'deadline'],
    label: 'Chapter calls', icon: 'book', page: '/books#chapters', item: 'call',
    help: 'Calls for book chapters on the Books page.',
    fields: [
      { k: 'title', label: 'Book title', full: true }, { k: 'publication', label: 'Publisher' }, { k: 'contribution', label: 'Contribution' }, { k: 'fee', label: 'Chapter fee' }, { k: 'tentative', label: 'Tentative publication' },
      { k: 'deadline', label: 'Submission deadline' }, { k: 'format', label: 'Chapter format' }, { k: 'indexing', label: 'Indexing', full: true },
      { k: 'themes', label: 'Themes (one per line)', lines: true, full: true }, { k: 'brochureUrl', label: 'Brochure link', hint: LINK }, { k: 'guidelinesUrl', label: 'Author guidelines link', hint: LINK },
    ],
  },
  publishedBooks: {
    cols: ['authors', 'isbn', 'price'],
    label: 'Published books', icon: 'book', page: '/books', item: 'book',
    help: 'Books for sale on the Books page. The section is hidden while this is empty.',
    fields: [{ k: 'title', label: 'Book title', full: true }, { k: 'authors', label: 'Authors' }, { k: 'isbn', label: 'ISBN' }, { k: 'price', label: 'Price' }, { k: 'coverUrl', label: 'Cover image link', hint: LINK }, { k: 'buyUrl', label: 'Buy link', hint: 'Optional. Empty opens the enquiry form.' }],
  },
  achievements: {
    cols: ['value'],
    label: 'Achievements', icon: 'star', page: '/', item: 'achievement', titleKey: 'label',
    help: 'Shown on the home page. Enter only figures you can prove. The section is hidden while this is empty.',
    fields: [{ k: 'value', label: 'Number', ph: '120+' }, { k: 'label', label: 'What it counts', ph: 'Students trained' }],
  },
};

// Pages that are one form rather than a list.
export const FORMS = {
  home: { label: 'Top bar & numbers', icon: 'trending', keys: ['topbar', 'stats'], page: '/' },
  downloads: { label: 'Downloads', icon: 'fileText', keys: ['downloads'], page: '/internship' },
  contact: { label: 'Contact & social', icon: 'mail', keys: ['contact', 'social'], page: '/contact' },
};

const section = (id) => ({ href: `/admin/settings/${id}`, label: (LISTS[id] || FORMS[id]).label });

// Sidebar: single links, then groups that open and close.
export const NAV = [
  { href: '/admin', label: 'Overview', icon: 'layers', exact: true },
  { href: '/admin/enquiries', label: 'Enquiries', icon: 'mail' },
  { href: '/admin/students', label: 'Students', icon: 'users' },
  { label: 'Training', icon: 'graduation', items: [section('courses'), { href: '/admin/courses', label: 'Batches & students' }, section('demoLectures')] },
  { label: 'Internship', icon: 'briefcase', items: [{ href: '/admin/internships', label: 'Programs & applicants' }, section('internshipPlans'), section('internshipProjects')] },
  { label: 'Research', icon: 'flask', items: ['researchPackages', 'journals', 'conferences'].map(section) },
  { label: 'Patents', icon: 'lightbulb', items: ['patentListings', 'patentFees', 'patentPlans', 'patentCertificates'].map(section) },
  { label: 'Books', icon: 'book', items: ['authorBooks', 'publishedBooks', 'chapterCalls'].map(section) },
  { label: 'Website', icon: 'globe', items: ['home', 'achievements', 'testimonials', 'downloads', 'contact'].map(section) },
];
