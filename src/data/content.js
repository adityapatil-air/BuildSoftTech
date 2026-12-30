// Page copy supplied by the client (content packs of Nov and Dec 2026). Lists live here;
// short prose lives in the page views. Anything the admin can edit is in defaults.js.

// Colour per course card, so visitors learn the map.
export const COLORS = ['#2547d0', '#0b7f7d', '#6d3be6', '#c2540a', '#127a4b', '#d61f6f', '#8a6300'];

/* ---------------------------------------------------------------- Home */

export const SERVICES = [
  { title: 'Software Training', text: 'Job-oriented software training for BE, B.Tech, BCA, MCA, BCS, B.Com and B.Pharm students. Online and offline training with practical sessions, live projects, mock interviews and placement assistance.', tags: ['Python', 'Data Science', 'Data Analytics', 'Data Engineering', 'DevOps', 'Web Development'], href: '/training', more: 'Explore courses', image: '/images/service-training.jpg', alt: 'Laptop with code open on a clean desk' },
  { title: 'Internship Programs', text: 'Industry-oriented internships with practical assignments, project development, mentor guidance and completion certificates.', href: '/internship', more: 'Apply for internship', image: '/images/service-internship.jpg', alt: 'Interns working together around a laptop' },
  { title: 'Research & Publication', text: 'Research manuscript development, SCI/Scopus journal guidance, IEEE conference publication support, author collaboration and IJEPA journal publication.', href: '/research', more: 'Explore research services', image: '/images/service-research.jpg', alt: 'Researcher writing notes by hand' },
  { title: 'Patent Services', text: 'Utility patent and design patent assistance, including patent documentation, application preparation and filing support.', href: '/patents', more: 'Explore patents', image: '/images/service-patents.jpg', alt: 'Close view of an electronic circuit board' },
  { title: 'Books & Book Chapters', text: 'ISBN book publishing, edited books, academic book chapters and upcoming international edited-book opportunities.', href: '/books', more: 'Explore books', image: '/images/service-books.jpg', alt: 'Library shelves filled with books' },
];

export const WHY_US = [
  { text: 'Experienced academic and technical mentors', icon: 'users' },
  { text: 'Practical, industry-oriented learning', icon: 'laptop' },
  { text: 'Online and classroom training options', icon: 'monitor' },
  { text: 'Live projects and hands-on assignments', icon: 'code' },
  { text: 'Research guidance across multiple disciplines', icon: 'flask' },
  { text: 'Transparent publication and patent processes', icon: 'shield' },
  { text: 'Student, researcher and faculty-focused services', icon: 'cap' },
  { text: 'Dedicated enquiry and registration support', icon: 'phone' },
];

export const AUDIENCES = [
  { text: 'BE / B.Tech students', icon: 'cap' },
  { text: 'BCA / MCA / BCS students', icon: 'code' },
  { text: 'B.Com and B.Pharm students', icon: 'school' },
  { text: 'Research scholars and PhD candidates', icon: 'flask' },
  { text: 'Faculty members and academicians', icon: 'presentation' },
  { text: 'Working professionals', icon: 'briefcase' },
  { text: 'Innovators, inventors and entrepreneurs', icon: 'bulb' },
];

export const CORE_VALUES = [
  { title: 'Integrity', text: 'Honest guidance and ethical research practice.' },
  { title: 'Practical learning', text: 'Every concept backed by hands-on projects.' },
  { title: 'Learner first', text: 'Small batches, doubt-solving and mentoring.' },
  { title: 'Quality', text: 'Original work and timely delivery.' },
  { title: 'Confidentiality', text: 'Your research ideas and data stay protected.' },
];

/* ------------------------------------------------------------ Training */

export const COURSES = [
  { title: 'Data Science with Python', duration: '4–6 months', summary: 'Python, statistics, data visualization, machine learning, deep learning, NLP and projects.', tags: ['Python', 'Statistics', 'NumPy', 'Pandas', 'Machine Learning', 'NLP'], icon: 'brain' },
  { title: 'Data Engineering', duration: '4 months', summary: 'SQL, Python, ETL/ELT pipelines, data warehousing and cloud.', tags: ['SQL', 'PySpark', 'Apache Spark', 'Airflow', 'Kafka', 'Cloud'], icon: 'database' },
  { title: 'Data Analytics', duration: '3 months', summary: 'Data visualization, business intelligence and reporting.', tags: ['Advanced Excel', 'SQL', 'Power BI', 'Tableau'], icon: 'chart' },
  { title: 'DevOps and Cloud Computing', duration: '3–4 months', summary: 'Linux, version control, CI/CD, containers and infrastructure as code.', tags: ['Linux', 'Git', 'Jenkins', 'Docker', 'Kubernetes', 'AWS', 'Terraform'], icon: 'infinity' },
  { title: 'Python Programming', duration: '6–8 weeks', summary: 'Python fundamentals, OOP, functions, data structures, file handling, database connectivity and mini projects.', tags: ['Python', 'OOP', 'Databases', 'Mini projects'], icon: 'terminal' },
  { title: 'Full Stack Web Development with Python and Django', duration: '3 months', summary: 'Front end, back end, REST APIs, databases and deployment.', tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'REST APIs'], icon: 'globe' },
];

// Photo for a course card, picked from its title so courses added in admin get one too.
const COURSE_PHOTOS = [
  [/data eng|etl|spark/i, 'data-engineering'],
  [/analytic|power bi|excel|tableau/i, 'data-analytics'],
  [/data sci|machine/i, 'data-science'],
  [/devops|cloud|aws/i, 'devops'],
  [/django|web|full.?stack/i, 'django'],
  [/python/i, 'python'],
];
export const coursePhoto = (title) => `/images/course-${(COURSE_PHOTOS.find(([re]) => re.test(title || '')) || [0, 'django'])[1]}.jpg`;

export const ELIGIBLE = ['BE / B.Tech', 'BCA', 'MCA', 'BCS', 'B.Sc', 'M.Sc', 'B.Com', 'B.Pharm', 'Other graduates'];

export const TRAINING_MODES = [
  { title: 'Online', text: 'Instructor-led live training', icon: 'monitor' },
  { title: 'Offline', text: 'Classroom training in Pune', icon: 'school' },
  { title: 'Weekend', text: 'Batches for busy weekdays', icon: 'calendar' },
  { title: 'Fast-track', text: 'Intensive programs', icon: 'zap' },
  { title: 'College & corporate', text: 'Customized training', icon: 'building' },
];

export const TRAINING_INCLUDES = [
  'Live instructor-led training sessions',
  'Practical coding and hands-on exercises',
  'Course-wise study materials and notes',
  'Recorded lectures for revision',
  'Assignments and assessments',
  'Individual and group projects',
  'Resume preparation and LinkedIn profile guidance',
  'Technical mock interviews',
  'HR interview preparation',
  'Placement assistance and interview opportunities where available',
  'Course completion certificate',
];

/* ---------------------------------------------------------- Internship */

export const INTERNSHIP_DOMAINS = [
  { title: 'Data Science', icon: 'flask' },
  { title: 'Data Analytics', icon: 'chart' },
  { title: 'Data Engineering', icon: 'database' },
  { title: 'Python Development', icon: 'terminal' },
  { title: 'Full Stack Web Development', icon: 'globe' },
  { title: 'DevOps and Cloud Computing', icon: 'cloud' },
];

export const INTERNSHIP_RECEIVE = [
  { text: 'Internship offer letter', image: '/images/receive-offer.jpg' },
  { text: 'Technical orientation and training', image: '/images/receive-orientation.jpg' },
  { text: 'Practical assignments', image: '/images/service-research.jpg' },
  { text: 'Individual or group projects', image: '/images/home.jpg' },
  { text: 'Mentor guidance', image: '/images/training.jpg' },
  { text: 'Weekly progress reviews', image: '/images/receive-review.jpg' },
  { text: 'Project demonstration and evaluation', image: '/images/why.jpg' },
  { text: 'Internship completion certificate', image: '/images/receive-certificate.jpg' },
  { text: 'Project documentation support', image: '/images/receive-docs.jpg' },
  { text: 'Letter of recommendation for eligible performers', image: '/images/collaboration.jpg' },
];

// Cover for a project card, picked from its title; otherwise the photo of its domain.
const PROJECT_PHOTOS = [
  [/news/i, 'project-news'],
  [/performance|marks|result/i, 'project-exam'],
  [/exam|test|quiz/i, 'project-online'],
  [/sales|dashboard|analytics/i, 'project-sales'],
  [/library|book/i, 'service-books'],
  [/ci\/cd|pipeline|deploy/i, 'project-code'],
];
export const projectPhoto = (p) => {
  const hit = PROJECT_PHOTOS.find(([re]) => re.test(p.title || ''));
  return hit ? `/images/${hit[1]}.jpg` : coursePhoto(p.domain);
};

export const INTERNSHIP_STEPS = [
  ['Apply online', 'Choose your domain'],
  ['Orientation call', 'Short screening chat'],
  ['Offer letter', 'Onboarding kit'],
  ['Learn and build', 'Weekly tasks and reviews'],
  ['Final review', 'Project demonstration'],
  ['Certificate', 'On completion'],
];

/* ------------------------------------------------------------ Research */

export const IJEPA_HIGHLIGHTS = [
  'Peer-reviewed publication process',
  'Open-access publishing',
  'Double-blind peer review, as per journal policy',
  'DOI for published articles, subject to registration',
  'Multidisciplinary research coverage',
  'Original research papers, review papers and application-oriented studies',
  'Submissions from students, academicians and researchers',
];

export const IJEPA_AREAS = [
  'Computer Science and Engineering', 'Artificial Intelligence and Machine Learning', 'Data Science and Big Data', 'Information Technology',
  'Electronics and Communication', 'Internet of Things', 'Cybersecurity and Blockchain', 'Interdisciplinary Engineering Applications',
];

export const PROCEEDINGS_SERVICES = [
  'Conference proceedings proposal evaluation',
  'Manuscript submission coordination',
  'Editorial and peer-review coordination',
  'DOI and publication processing, subject to applicable arrangements',
  'Dedicated proceedings or special-issue page',
];

export const PAPER_SERVICES = [
  'Research topic identification and finalization',
  'Literature survey and research gap identification',
  'Research problem formulation',
  'Research methodology and framework development',
  'Algorithm development and implementation guidance',
  'Data analysis and result interpretation',
  'Research paper writing and manuscript structuring',
  'Language editing and proofreading',
  'Plagiarism checking and similarity analysis',
  'Journal selection and publication guidance',
  'Manuscript formatting according to journal guidelines',
  'Submission and reviewer response assistance',
];

export const JOURNAL_CATEGORIES = [
  ['SCI / SCIE', 'Q1, Q2, Q3 and Q4'],
  ['Scopus', 'Q1, Q2, Q3 and Q4'],
  ['Web of Science', 'Suitable indexed journals'],
  ['ESCI', 'Suitable journals based on scope'],
];

export const JOURNAL_SERVICES = [
  'Journal identification and selection',
  'Scope and suitability assessment',
  'Current indexing verification',
  'Manuscript formatting',
  'Similarity check report',
  'Submission assistance',
  'Reviewer comments and revision support',
  'Publication status tracking',
];

export const PUBLICATION_DISCLAIMER = [
  'BuildSoftTech provides research guidance, manuscript development, journal selection, editing, formatting and submission assistance for journals that are indexed in Scopus at the time of verification.',
  'Journal acceptance and publication timelines depend entirely on the journal’s editorial policies, peer-review process, manuscript quality and reviewer recommendations.',
  'We do not guarantee acceptance, publication within a specified duration or continued Scopus indexing of any journal. Scopus indexing status may change over time, and authors are advised to verify the journal’s current status through the official Scopus Sources database before submission.',
  'Our responsibility is to provide professional publication assistance and facilitate submission to an appropriate journal that is verified as currently indexed at the time of selection.',
];

export const CONFERENCE_SERVICES = [
  'IEEE conference paper writing and formatting assistance',
  'Scopus-indexed conference identification',
  'Springer conference proceedings guidance',
  'Conference-specific manuscript formatting',
  'Plagiarism and similarity checking',
  'PDF eXpress compatibility assistance where applicable',
  'Camera-ready paper preparation',
  'Registration and presentation guidance',
  'Conference participation and publication follow-up',
];

export const COLLAB_AREAS = [
  'Artificial Intelligence and Machine Learning', 'Data Science and Analytics', 'Computer Networks and Cybersecurity', 'IoT and Blockchain',
  'Management and Finance', 'Sports Science and Physical Education', 'English Language and Literature', 'Pharmacy and Healthcare', 'Education and Social Sciences',
];

export const COLLAB_STEPS = [
  'Submit your research interest',
  'Share your qualifications and research experience',
  'Select a suitable research domain',
  'Discuss the proposed research contribution',
  'Agree on responsibilities and authorship',
  'Work collaboratively on the research manuscript',
  'Submit to a suitable journal or conference',
];

/* ------------------------------------------------------------- Patents */

export const UTILITY_FIELDS = [
  'Artificial Intelligence and Machine Learning', 'Internet of Things', 'Electronics and Communication', 'Computer Science and Information Technology', 'Robotics and Automation',
  'Healthcare Technology', 'Agricultural Technology', 'Renewable Energy', 'Mechanical Engineering', 'Smart Systems and Devices',
];

export const DESIGN_AREAS = [
  'Consumer product designs', 'Industrial product designs', 'Electronic device designs', 'Furniture and household products',
  'Packaging designs', 'Mechanical product appearance', 'Innovative product shapes and configurations',
];

// Availability values for a listed patent. 'open' and 'sold' are what older saved rows use.
export const PATENT_STATUS = { available: 'Available', reserved: 'Reserved', processing: 'Under processing', published: 'Published', granted: 'Granted', closed: 'Closed' };
export const patentStatus = (s) => (s === 'sold' ? 'closed' : PATENT_STATUS[s] ? s : 'available');
// A patent's member places: members = [{ price, taken }], first member first.
export const openPlaces = (row) => (row.members || []).flatMap((m, i) => (m.taken ? [] : [i + 1]));
// Place numbers for the table: runs of three or more are shortened, e.g. "1 to 7" or "1, 2, 4 to 6".
export const placeNumbers = (nums) => {
  const runs = [];
  nums.forEach((n) => { const last = runs[runs.length - 1]; if (last && last[1] === n - 1) last[1] = n; else runs.push([n, n]); });
  return runs.map(([a, b]) => (a === b ? a : b - a === 1 ? `${a}, ${b}` : `${a} to ${b}`)).join(', ');
};
// Starting prices for a patent whose places were never edited: 1st ₹ 10,000 down to 10th ₹ 1,000.
export const defaultMembers = () => Array.from({ length: 10 }, (_, i) => ({ price: `₹ ${10 - i},000`, taken: false }));
export const ordinal = (n) => `${n}${[11, 12, 13].includes(n % 100) ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'}`;

export const PATENT_STEPS = [
  ['Idea and NDA', 'Confidential discussion'],
  ['Search', 'Patentability report'],
  ['Drafting', 'Provisional or complete'],
  ['Filing', 'Indian Patent Office'],
  ['Publication', 'Patent Journal'],
  ['Examination', 'Examination report response'],
  ['Grant', 'Decided by the Patent Office'],
];

export const CERTIFICATE_LABELS = ['Patent Published', 'Patent Granted', 'Design Registered'];

/* --------------------------------------------------------------- Books */

export const CHAPTER_BENEFITS = [
  'Opportunity to contribute an original book chapter',
  'Editorial guidance',
  'Manuscript formatting support',
  'Chapter review and revision coordination',
  'Author information and publication updates',
  'Published book details, subject to publisher confirmation',
];

export const BOOK_SERVICES = [
  'Textbook publication',
  'Reference book publication',
  'Edited book publication',
  'Research-based book publication',
  'Thesis-to-book conversion',
  'Technical and professional book publication',
  'ISBN assistance',
  'Editing and proofreading',
  'Typesetting and formatting',
  'Cover page design',
  'Paperback and eBook publication',
  'Online book listing assistance',
];

/* ---------------------------------------------------------------- FAQs */

export const FAQS = [
  {
    group: 'Software training', items: [
      ['Who can join the courses?', 'Undergraduate and postgraduate students, fresh graduates and working professionals. Python Programming and Data Analytics start from the basics, so no programming background is needed.'],
      ['Are online and offline classes available?', 'Yes. You can choose online instructor-led classes or classroom training in Pune, with weekend and fast-track batches.'],
      ['Will students receive lecture recordings?', 'Yes. Recorded lectures are shared for revision.'],
      ['Is placement assistance provided?', 'Yes. We help with your resume, LinkedIn profile, mock interviews and interview opportunities where available. We do not guarantee a job.'],
      ['Can I attend a demo lecture before enrolling?', 'Yes. Watch the free demo lectures on the Training page, or register and ask for a live demo.'],
    ],
  },
  {
    group: 'Internship', items: [
      ['What is the minimum internship duration?', '45 days. You can also choose 2, 3 or 6 months.'],
      ['Will I receive an offer letter?', 'Yes, when you join the internship.'],
      ['Are projects included?', 'Yes. Every intern works on individual or group projects with mentor guidance and weekly reviews.'],
      ['Is a completion certificate provided?', 'Yes, after you complete the internship requirements. It carries an ID that can be verified on this website.'],
    ],
  },
  {
    group: 'Research and publication', items: [
      ['Do you support SCI and Scopus journals?', 'Yes. We help you choose a suitable journal, check its current indexing, format the manuscript, submit it and respond to reviewers. The journal decides on acceptance.'],
      ['Do you assist with IEEE conferences?', 'Yes, with paper formatting, similarity checks, PDF eXpress and camera-ready preparation. We are not affiliated with IEEE.'],
      ['Can faculty members participate in research collaboration?', 'Yes. Faculty, scholars and professionals can all join. Every author must make a genuine intellectual contribution.'],
      ['Is Scopus indexing guaranteed?', 'No. Indexing is decided by Scopus and can change. Check a journal’s current status in the official Scopus Sources list before you submit.'],
      ['Can conference proceedings be submitted to IJEPA?', 'Yes. Universities, colleges and conference organisers can send a proposal from the Research page. Publication is subject to editorial approval and independent peer review, and previously published work must be declared.'],
    ],
  },
  {
    group: 'Patents', items: [
      ['What is the difference between utility and design patents?', 'A utility patent protects how an invention works: a product, device, system or method. In India the look of a product (its shape, pattern or ornament) is protected separately through design registration.'],
      ['What documents are required?', 'Usually applicant and inventor details, a description of the invention, drawings or images, and signed forms. We share the exact list after the first discussion.'],
      ['What is the total patent filing cost?', 'It is the professional fee, plus the government fee and GST. The government fee depends on the type of applicant, the number of pages and claims, and the services requested. We give you a written breakdown before you pay.'],
      ['Is patent grant guaranteed?', 'No. The Patent Office alone decides whether a patent is granted.'],
    ],
  },
  {
    group: 'Books', items: [
      ['Can I publish a book with ISBN?', 'Yes. We help with editing, typesetting, cover design, ISBN and paperback or eBook publication.'],
      ['Can I contribute a chapter to an edited book?', 'Yes. See the open calls on the Books page and submit your chapter proposal there.'],
      ['Are Scopus-indexed book chapters available?', 'Some books may be considered for Scopus evaluation, but indexing is never guaranteed. It depends on the publisher’s submission and on Scopus.'],
      ['How can I purchase published books?', 'Contact us with the book title and we will share the price and how to order.'],
    ],
  },
];

export const POLICIES = [
  {
    id: 'ethics', title: 'Publication ethics policy', items: [
      'We follow COPE and ICMJE guidelines.',
      'We do not ghost-write papers, fabricate or manipulate data, or sell authorship.',
      'Authorship is given only for real contributions, documented in a contribution statement.',
      'We recommend only journals verified in Scopus, Web of Science or UGC-CARE lists, and avoid predatory and cloned journals.',
      'Clients are responsible for the originality of their ideas, data and results.',
    ],
  },
  {
    id: 'disclaimer', title: 'Disclaimer', items: [
      'BuildSoftTech provides guidance, training and editorial support. Acceptance is decided by journals, conferences and publishers; patent grants by the Patent Office.',
      'BuildSoftTech is not affiliated with IEEE, Springer, Elsevier, Bentham Science, IGI Global, CRC Press or any indexing agency. Names are used only to describe venues.',
      'Placement assistance does not guarantee employment.',
    ],
  },
  {
    id: 'privacy', title: 'Privacy policy', items: [
      'We collect name, contact details and uploaded documents only to deliver our services.',
      'We do not sell personal data. We share it only with payment gateways and partners needed to deliver the service.',
      'Manuscripts and invention details are kept confidential.',
      'Data is handled in line with India’s Digital Personal Data Protection Act, 2023. Email {email} to access or delete your data.',
    ],
  },
  {
    id: 'refund', title: 'Refund & cancellation policy', items: [
      'Training: full refund before the batch starts; [50%] within the first [7] days; none after that.',
      'Internship: refund within [3] days of joining, minus a registration fee of ₹[XXX].',
      'Research and patent services: refund for work not yet started. Government, publisher (APC) and registration fees are non-refundable.',
      'Refunds are processed within [7–10] working days.',
    ],
  },
  {
    id: 'terms', title: 'Terms & conditions', items: [
      'Fees are payable as per the agreed schedule.',
      'Course content and materials are for personal use only.',
      'Certificates are issued after meeting attendance and project requirements.',
      'BuildSoftTech may reschedule batches with prior notice.',
      'Disputes are subject to the jurisdiction of courts in Pune, Maharashtra.',
    ],
  },
];
