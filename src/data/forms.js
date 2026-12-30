// The public enquiry forms. The form component renders these fields and the server action
// (src/app/actions/enquiry.js) saves exactly the same ones, so add or remove a field here only.
//
// kind = the value stored in public.enquiries.kind, whose database check allows only demo,
// internship and contact. The business area is stored in details.category.
const QUALIFICATIONS = ['BE / B.Tech', 'BCA', 'MCA', 'BCS', 'B.Sc', 'M.Sc', 'B.Com', 'B.Pharm', 'ME / M.Tech', 'PhD', 'Diploma', 'Other'];

export const CATEGORIES = ['Training', 'Internship', 'Research', 'Patent', 'Books'];

export const FORMS = {
  demo: {
    kind: 'demo', category: 'Training', topicLabel: 'Select course', submit: 'Submit registration', messageLabel: 'Additional requirements',
    reply: 'A counsellor will call you with batch dates and fees.',
    fields: [
      { name: 'qualification', label: 'Qualification', options: QUALIFICATIONS },
      { name: 'college', label: 'College / Institution', autoComplete: 'organization' },
      { name: 'year', label: 'Current year / semester', placeholder: 'Third year, semester 6' },
      { name: 'mode', label: 'Training mode', options: ['Online', 'Offline'] },
      { name: 'batch', label: 'Preferred batch', options: ['Weekday', 'Weekend', 'Fast-track'] },
      { name: 'start_date', label: 'Preferred start date', type: 'date' },
      { name: 'experience', label: 'Programming experience', options: ['None', 'Beginner', 'Intermediate', 'Advanced'] },
    ],
  },
  internship: {
    kind: 'internship', category: 'Internship', topicLabel: 'Internship domain', submit: 'Submit application', messageLabel: 'Anything else we should know?',
    reply: 'We will call you for a short orientation chat.',
    fields: [
      { name: 'duration', label: 'Duration', options: ['45 days', '2 months', '3 months', '6 months'] },
      { name: 'qualification', label: 'Qualification', options: QUALIFICATIONS },
      { name: 'college', label: 'College / Institution', autoComplete: 'organization' },
      { name: 'year', label: 'Current year / semester' },
      { name: 'start_date', label: 'Preferred start date', type: 'date' },
    ],
  },
  research: {
    kind: 'contact', category: 'Research', topicLabel: 'Service', submit: 'Send research enquiry', messageLabel: 'Additional requirements',
    topics: ['SCI/Scopus journal publication', 'IEEE conference publication', 'Scopus conference publication', 'Research paper writing', 'Research collaboration', 'IJEPA journal publication', 'Conference proceedings publication', 'Scopus-indexed book chapter'],
    reply: 'Our research team will get back to you.',
    fields: [
      { name: 'college', label: 'Institution', autoComplete: 'organization' },
      { name: 'designation', label: 'Qualification / designation' },
      { name: 'domain', label: 'Research domain' },
      { name: 'about', label: 'Research title, journal or conference' },
      { name: 'manuscript_status', label: 'Manuscript status', options: ['Idea stage', 'Research in progress', 'Draft ready', 'Ready to submit', 'Under revision'] },
      { name: 'publication_category', label: 'Preferred publication category', options: ['Not sure yet', 'SCI / SCIE', 'Scopus', 'Web of Science', 'ESCI', 'Conference', 'IJEPA', 'Book chapter'] },
      { name: 'manuscript_link', label: 'Link to manuscript (optional)', type: 'url', placeholder: 'https://drive.google.com/…', full: true, max: 500 },
    ],
  },
  patent: {
    kind: 'contact', category: 'Patent', topicLabel: 'Requirement', submit: 'Send patent enquiry', messageLabel: 'Message (please do not include confidential details)',
    topics: ['New filing', 'Available opportunity', 'Licensing', 'Consultation'],
    reply: 'We will contact you, and sign an NDA before you share any confidential details.',
    fields: [
      { name: 'college', label: 'College / Company', autoComplete: 'organization' },
      { name: 'patent_type', label: 'Patent category', options: ['Utility', 'Design'] },
      { name: 'about', label: 'Invention title', full: true },
      { name: 'domain', label: 'Technology domain' },
      { name: 'application_no', label: 'Existing application number (if any)' },
      { name: 'current_status', label: 'Current status', options: ['Idea stage', 'Prototype ready', 'Application filed', 'Published', 'Other'] },
    ],
  },
  book: {
    kind: 'contact', category: 'Books', topicLabel: 'I want to', submit: 'Send book enquiry', messageLabel: 'Chapter abstract or message',
    topics: ['Submit a chapter proposal', 'Register as a chapter author', 'Get the brochure or author guidelines', 'Publish my own book', 'Buy a published book', 'Contact the editorial coordinator'],
    reply: 'Our editorial coordinator will get back to you.',
    fields: [
      { name: 'college', label: 'College / Organisation', autoComplete: 'organization' },
      { name: 'about', label: 'Book or chapter title' },
    ],
  },
  contact: {
    kind: 'contact', topicLabel: 'Service', submit: 'Send message', messageLabel: 'Message', messageRequired: true,
    topics: CATEGORIES, reply: 'We reply within 24 hours.', fields: [],
  },
};

export const DETAIL_LABELS = Object.fromEntries(Object.values(FORMS).flatMap((f) => f.fields.map((x) => [x.name, x.label])));
