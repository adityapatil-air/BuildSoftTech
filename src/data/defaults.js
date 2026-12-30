// Default values for everything the admin can change from /admin.
// The live values come from the settings store (src/lib/store.js); these are used when
// nothing has been saved yet, and to fill in any field a saved copy is missing.
//
// SETTINGS_VERSION 2 = the Nov 2026 redesign. Settings saved by the earlier design (no
// version) had a different shape, so only their contact details are carried over.
import { SITE } from './site';
import { COURSES, defaultMembers } from './content';

export const SETTINGS_VERSION = 2;

export const DEFAULT_SETTINGS = {
  version: SETTINGS_VERSION,
  contact: {
    email: SITE.email,
    researchEmail: SITE.researchEmail,
    phoneDisplay: SITE.phoneDisplay,
    phoneLink: SITE.phoneLink,
    whatsapp: '',
    address: SITE.address,
    hours: SITE.hours,
    mapQuery: '',
  },
  social: { linkedin: '', youtube: '', instagram: '', facebook: '' },
  topbar: { pill: 'New', text: 'Weekend batches open', linkLabel: 'Enrol now', link: '/training' },
  // Counts shown under the home page hero. Replace with real numbers when available.
  stats: [
    { value: '6', label: 'Job-ready courses' },
    { value: '6', label: 'Internship domains' },
    { value: '45+', label: 'Day internships' },
    { value: '20+ yrs', label: 'Team experience' },
  ],
  courses: COURSES.map((c) => ({ title: c.title, duration: c.duration, summary: c.summary, tags: c.tags, icon: c.icon, fee: '', admission: '', syllabusUrl: '' })),
  // Free demo lectures on /training. Without a video address the lecture shows as "Coming soon".
  demoLectures: [
    { course: 'Python', title: 'Introduction to Python', duration: '', description: 'What Python is used for, and writing your first program.', videoUrl: '' },
    { course: 'Python', title: 'Functions and OOP', duration: '', description: 'Organise code with functions, classes and objects.', videoUrl: '' },
    { course: 'Data Science', title: 'Introduction to Data Science', duration: '', description: 'How a data science project runs from question to result.', videoUrl: '' },
    { course: 'Data Science', title: 'Pandas and DataFrames', duration: '', description: 'Load, clean and explore a dataset with Pandas.', videoUrl: '' },
    { course: 'Data Engineering', title: 'Introduction to ETL', duration: '', description: 'Extract, transform and load, explained with an example.', videoUrl: '' },
    { course: 'Data Engineering', title: 'Data Pipelines', duration: '', description: 'How data moves reliably from source to warehouse.', videoUrl: '' },
    { course: 'Data Analytics', title: 'Introduction to Excel Analytics', duration: '', description: 'Turn a plain sheet into useful answers.', videoUrl: '' },
    { course: 'Data Analytics', title: 'Power BI Dashboard', duration: '', description: 'Build an interactive dashboard step by step.', videoUrl: '' },
    { course: 'DevOps', title: 'Introduction to DevOps', duration: '', description: 'What DevOps teams do and the tools they use.', videoUrl: '' },
    { course: 'DevOps', title: 'Docker Fundamentals', duration: '', description: 'Images, containers and running your first one.', videoUrl: '' },
    { course: 'Django', title: 'Introduction to Django', duration: '', description: 'How a Django project is put together.', videoUrl: '' },
    { course: 'Django', title: 'Creating First Web Application', duration: '', description: 'From an empty folder to a working page.', videoUrl: '' },
  ],
  internshipPlans: [
    { name: 'Short-term', duration: '45 days', fee: '', features: ['Training', '1 project', 'Completion certificate'], featured: false },
    { name: 'Standard', duration: '2 months', fee: '', features: ['Training', '2 projects', 'Completion certificate', 'Recommendation letter on merit'], featured: true },
    { name: 'Advanced', duration: '3 months', fee: '', features: ['Training', 'Industry-level project', 'Certificate and recommendation letter on merit', 'Interview preparation'], featured: false },
    { name: 'Extended', duration: '6 months', fee: '', features: ['Training', 'Industry-level project', 'Certificate and recommendation letter on merit', 'Interview preparation'], featured: false },
  ],
  // Projects on /internship. Add a demo link once a completed project can be shown.
  internshipProjects: [
    { domain: 'Data Science', title: 'Student Performance Prediction', description: 'Predict results from attendance and marks.', link: '' },
    { domain: 'Data Science', title: 'Fake News Detection', description: 'Classify news articles as real or fake.', link: '' },
    { domain: 'Data Analytics', title: 'Sales Analytics Dashboard', description: 'Track sales by region, product and month.', link: '' },
    { domain: 'Python', title: 'Library Management System', description: 'Issue, return and search books.', link: '' },
    { domain: 'Django', title: 'Online Examination Portal', description: 'Timed tests with automatic scoring.', link: '' },
    { domain: 'DevOps', title: 'Automated CI/CD Pipeline', description: 'Test and deploy an app on every change.', link: '' },
  ],
  // Files offered on the website, as links (Google Drive, Dropbox …). Empty = button not shown.
  downloads: { internshipBrochure: '', sampleOfferLetter: '', sampleCertificate: '' },
  // Only verified journals and confirmed conferences. Empty = the page invites an enquiry instead.
  journals: [],
  conferences: [],
  researchPackages: [
    { name: 'Editing & Formatting', includes: 'Language editing, formatting, plagiarism report', fee: '' },
    { name: 'Complete Support', includes: 'Above + journal selection, submission, revision support', fee: '' },
    { name: 'Research Mentoring', includes: 'End-to-end guidance from topic to final revision', fee: '' },
  ],
  patentPlans: [
    { name: 'Provisional Filing', fee: '', features: ['Patentability search', 'Provisional draft', 'Filing'], featured: false },
    { name: 'Complete Filing & Publication', fee: '', features: ['Complete specification', 'Filing', 'Early publication'], featured: true },
    { name: 'End-to-End Grant Support', fee: '', features: ['Everything in Complete', 'Examination request', 'FER response + hearing'], featured: false },
  ],
  // Fee table on /patents, one column per service. Empty = "On request".
  patentFees: [
    { component: 'Patent search and consultation', utility: '', design: '' },
    { component: 'Patent drafting', utility: '', design: 'Not applicable' },
    { component: 'Documentation and drawings', utility: '', design: '' },
    { component: 'Professional filing charges', utility: '', design: '' },
    { component: 'Government filing fee', utility: 'At actuals', design: 'At actuals' },
    { component: 'Additional examination / publication services', utility: 'As applicable', design: 'As applicable' },
    { component: 'GST', utility: 'As applicable', design: 'As applicable' },
    { component: 'Total estimated price', utility: '', design: '' },
  ],
  // Certificates on /patents, shown with the owner's permission. Empty = section hidden.
  patentCertificates: [],
  // Calls for book chapters on /books.
  chapterCalls: [
    {
      title: 'Emerging Trends in Machine Learning, Data Science and Internet of Things – Part 3',
      publication: 'Bentham Science', contribution: 'Research book chapter', fee: '₹14,000', tentative: 'May 2027',
      deadline: 'To be announced', format: 'Publisher-prescribed template', indexing: 'Subject to publisher and Scopus evaluation',
      themes: ['Artificial Intelligence and Machine Learning', 'Deep Learning and Neural Networks', 'Generative AI and Large Language Models', 'Data Science and Big Data Analytics', 'Internet of Things and Smart Applications', 'Edge and Fog Computing', 'Blockchain and Distributed Systems', 'Cybersecurity and Privacy', 'Smart Healthcare and Intelligent Systems', 'AI Applications in Industry 5.0'],
      brochureUrl: '', guidelinesUrl: '',
    },
  ],
  // Published books for sale on /books. Empty = section hidden.
  publishedBooks: [],
  // Verifiable achievements on the home page (students trained, papers supported …). Empty = hidden.
  achievements: [],
  // "Become an author" books on /books. status: 'open' or 'sold'. Empty list = page shows a contact note.
  // Placeholder rows, hidden from the website until the client enters real details in admin.
  authorBooks: [
    { title: 'Advances in Machine Learning Applications', role: 'Chapter author', details: 'Edited book with ISBN. Topics: ML in healthcare, finance and agriculture.', price: '₹ 3,000', status: 'open', hidden: true },
    { title: 'Data Science for Engineers', role: 'Co-author', details: 'Reference book with ISBN, print and e-book.', price: '₹ 5,000', status: 'open', hidden: true },
    { title: 'Internet of Things: Concepts and Case Studies', role: 'Chapter author', details: 'Edited book with ISBN. Topics: smart cities, sensors, edge computing.', price: '₹ 3,000', status: 'open', hidden: true },
    { title: 'Blockchain Technology and Industry 4.0', role: 'Chapter author', details: 'Edited book with ISBN. Topics: supply chain, security, smart contracts.', price: '₹ 3,500', status: 'open', hidden: true },
    { title: 'Python Programming for Beginners', role: 'Co-author', details: 'Textbook with ISBN for UG students.', price: '₹ 4,500', status: 'open', hidden: true },
    { title: 'Cyber Security: Threats and Defences', role: 'Chapter author', details: 'Edited book with ISBN.', price: '₹ 3,000', status: 'open', hidden: true },
    { title: 'Cloud Computing and DevOps Practices', role: 'Co-author', details: 'Reference book with ISBN.', price: '₹ 5,000', status: 'open', hidden: true },
    { title: 'Artificial Intelligence in Education', role: 'Chapter author', details: 'Edited book with ISBN.', price: '₹ 3,000', status: 'open', hidden: true },
    { title: 'Renewable Energy Systems and Smart Grids', role: 'Chapter author', details: 'Edited book with ISBN.', price: '₹ 3,500', status: 'open', hidden: true },
    { title: 'Research Methodology for Engineering Scholars', role: 'Co-author', details: 'Textbook with ISBN for PG and Ph.D. scholars.', price: '₹ 4,000', status: 'open', hidden: true },
  ],
  // Patents listed on /patents. type: 'utility' (default) or 'design'. status: see PATENT_STATUS in content.js. Empty list = table hidden.
  // Placeholder rows, hidden as above.
  patentListings: [
    { title: 'Smart irrigation system using IoT soil-moisture sensors', applicationNo: '', date: '12 Jan 2026', field: 'Agriculture, IoT', price: '₹ 15,000', status: 'open', hidden: true },
    { title: 'Blockchain-based academic certificate verification system', applicationNo: '', date: '28 Jan 2026', field: 'Blockchain', price: '₹ 18,000', status: 'open', hidden: true },
    { title: 'Machine-learning model for early crop disease detection', applicationNo: '', date: '10 Feb 2026', field: 'AI, Agriculture', price: '₹ 15,000', status: 'open', hidden: true },
    { title: 'Wearable health monitoring band with fall detection', applicationNo: '', date: '02 Mar 2026', field: 'Healthcare, IoT', price: '₹ 20,000', status: 'open', hidden: true },
    { title: 'Solar-powered smart street light with traffic sensing', applicationNo: '', date: '19 Mar 2026', field: 'Energy', price: '₹ 12,000', status: 'open', hidden: true },
    { title: 'AI-based attendance system using face recognition', applicationNo: '', date: '05 Apr 2026', field: 'AI, Education', price: '₹ 15,000', status: 'open', hidden: true },
    { title: 'Smart waste bin with fill-level alert and route planning', applicationNo: '', date: '22 Apr 2026', field: 'Smart city', price: '₹ 12,000', status: 'open', hidden: true },
    { title: 'Secure cloud file sharing using attribute-based encryption', applicationNo: '', date: '08 May 2026', field: 'Cloud, Security', price: '₹ 18,000', status: 'open', hidden: true },
    { title: 'Drone-based pesticide spraying control system', applicationNo: '', date: '26 May 2026', field: 'Agriculture, Robotics', price: '₹ 20,000', status: 'open', hidden: true },
    { title: 'NLP chatbot for student counselling and admission queries', applicationNo: '', date: '11 Jun 2026', field: 'AI, Education', price: '₹ 15,000', status: 'open', hidden: true },
  ],
  // Real reviews only, shared with the learner's permission. Empty = section hidden.
  testimonials: [],
  updatedAt: null,
};

const list = (saved, key) => (Array.isArray(saved?.[key]) ? saved[key] : DEFAULT_SETTINGS[key]);
const filled = (saved, key) => (Array.isArray(saved?.[key]) && saved[key].length ? saved[key] : DEFAULT_SETTINGS[key]);

// Placeholder rows saved before Dec 2026 were marked "(sample)" in the title. Drop the mark and
// the made-up number, and keep them off the website until an admin chooses to show them.
const SAMPLE = /\s*\(sample\)\s*$/i;
const tidy = (rows) => rows.map((r) => (SAMPLE.test(r?.title || '')
  ? { ...r, title: r.title.replace(SAMPLE, ''), hidden: r.hidden ?? true, ...(/^SAMPLE-/i.test(r.applicationNo || '') ? { applicationNo: '' } : {}) }
  : r));

// Built-in entries the client dropped in Dec 2026 (AI, blockchain) may still be in a saved copy.
// Only these exact titles go, so anything an admin adds later is kept.
const RETIRED = ['Artificial Intelligence and Generative AI', 'Introduction to Generative AI', 'Building an AI Application', 'AI-Based Student Assistant', 'Certificate Verification System'];
const current = (rows) => rows.filter((r) => !RETIRED.includes(r?.title)).map((r) => {
  if (r?.domain === 'Machine Learning' && r.title === 'Fake News Detection') return { ...r, domain: 'Data Science', description: 'Classify news articles as real or fake.' };
  if ((r?.label === 'Job-ready courses' && r.value === '7') || (r?.label === 'Internship domains' && r.value === '10')) return { ...r, value: '6' };
  return r;
});

// Every patent has ten member places; the starting prices stay until an admin saves others.
const withMembers = (rows) => rows.map((r) => (Array.isArray(r.members) ? r : { ...r, members: defaultMembers() }));

// What visitors get: every list without the rows an admin has hidden.
export const publicSettings = (settings) => Object.fromEntries(
  Object.entries(settings).map(([k, v]) => [k, Array.isArray(v) ? v.filter((r) => !r?.hidden) : v]),
);

// Shallow-merge each section so a partially saved settings object still renders.
export function mergeSettings(saved) {
  if (!saved || typeof saved !== 'object') return DEFAULT_SETTINGS;
  if (saved.version !== SETTINGS_VERSION) {
    // Earlier design: keep the phone and address the admin set. Email and office hours
    // changed with the client's new content, so the old values are not carried over.
    const old = saved.contact || {};
    const contact = { ...DEFAULT_SETTINGS.contact };
    ['phoneDisplay', 'phoneLink', 'address'].forEach((k) => { if (old[k]) contact[k] = old[k]; });
    return { ...DEFAULT_SETTINGS, contact, updatedAt: saved.updatedAt || null };
  }
  const contact = { ...DEFAULT_SETTINGS.contact, ...(saved.contact || {}) };
  return {
    version: SETTINGS_VERSION,
    contact,
    social: { ...DEFAULT_SETTINGS.social, ...(saved.social || {}) },
    topbar: { ...DEFAULT_SETTINGS.topbar, ...(saved.topbar || {}) },
    stats: current(list(saved, 'stats')),
    courses: current(filled(saved, 'courses')),
    internshipPlans: filled(saved, 'internshipPlans'),
    researchPackages: filled(saved, 'researchPackages'),
    patentPlans: filled(saved, 'patentPlans'),
    testimonials: list(saved, 'testimonials'),
    ...Object.fromEntries(['journals', 'conferences', 'patentFees', 'patentCertificates', 'chapterCalls', 'publishedBooks', 'achievements'].map((k) => [k, list(saved, k)])),
    demoLectures: current(list(saved, 'demoLectures')),
    internshipProjects: current(list(saved, 'internshipProjects')),
    downloads: { ...DEFAULT_SETTINGS.downloads, ...(saved.downloads || {}) },
    authorBooks: tidy(list(saved, 'authorBooks')),
    patentListings: withMembers(tidy(list(saved, 'patentListings'))),
    updatedAt: saved.updatedAt || null,
  };
}
