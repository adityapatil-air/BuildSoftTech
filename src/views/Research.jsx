import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { ButtonLink, CheckList, Chips, Container, Eyebrow, H2, Ico, Note, PageHero, Photo, Section, SectionHead, Table } from '../components/ui';
import { COLLAB_AREAS, COLLAB_STEPS, CONFERENCE_SERVICES, IJEPA_AREAS, IJEPA_HIGHLIGHTS, JOURNAL_CATEGORIES, JOURNAL_SERVICES, PAPER_SERVICES, PROCEEDINGS_SERVICES, PUBLICATION_DISCLAIMER } from '../data/content';
import { IJEPA } from '../data/site';

const SUBNAV = [
  ['#ijepa', 'IJEPA journal'],
  ['#writing', 'Paper writing support'],
  ['#journal', 'SCI / Scopus journals'],
  ['#opportunities', 'Scopus opportunities'],
  ['#conference', 'Conferences'],
  ['#collaboration', 'Collaboration'],
];

const strong = (t) => <strong className="font-semibold text-foreground">{t}</strong>;
const dash = (t) => String(t || '').trim() || '—';
const ask = (topic) => `/research?topic=${encodeURIComponent(topic)}#enquiry`;
const enquire = (topic, about) => <ButtonLink variant="outline" className="whitespace-nowrap px-3 py-1.5 text-xs" href={`/research?topic=${encodeURIComponent(topic)}&about=${encodeURIComponent(about)}#enquiry`}>Submit paper enquiry</ButtonLink>;

const Research = ({ settings }) => {
  const journals = settings.journals.filter((j) => String(j.name || '').trim());
  const conferences = settings.conferences.filter((c) => String(c.name || '').trim());
  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Research' }]}
        title="Research and Publication Support"
        intro="Publish in our journal, IJEPA, or get guidance on research papers, SCI and Scopus journals, conferences and research collaboration."
        actions={<><ButtonLink href="#enquiry" variant="accent">Send a research enquiry</ButtonLink><ButtonLink href={IJEPA.url} variant="outline-light">Visit {IJEPA.label} ↗</ButtonLink></>}
        image={{ src: '/images/research.jpg', alt: 'Open books and handwritten notes on a library desk' }}
      />

      <Container className="pt-8">
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {SUBNAV.map(([href, label]) => <a key={href} href={href} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary">{label}</a>)}
        </nav>
      </Container>

      <Section id="ijepa">
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div>
            <Eyebrow tone="accent">Our publication initiative · Peer-reviewed</Eyebrow>
            <H2 className="mt-2">Publish Your Research in IJEPA</H2>
            <p className="mt-3 font-display text-xl font-semibold">{IJEPA.fullName} (IJEPA)</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">IJEPA is an open-access, peer-reviewed international journal providing a platform for students, research scholars, faculty members and academicians to publish original research and innovative applications.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={IJEPA.url} variant="accent">Submit Your Research Paper ↗</ButtonLink>
              <ButtonLink href={ask('Conference proceedings publication')}>Submit Conference Proposal</ButtonLink>
              <ButtonLink href={IJEPA.url} variant="outline">Visit IJEPA Website ↗</ButtonLink>
            </div>
          </div>
          <div className="rounded-xl bg-primary p-7 text-primary-foreground">
            <h3 className="font-display text-2xl font-semibold tracking-tight">Journal highlights</h3>
            <ul className="mt-4 space-y-3">
              {IJEPA_HIGHLIGHTS.map((t) => <li key={t} className="flex gap-3 leading-snug"><Ico name="check" size={20} className="mt-0.5 shrink-0 text-accent" /><span className="no-justify">{t}</span></li>)}
            </ul>
          </div>
        </div>
        <h3 className="mb-4 mt-12 font-display text-2xl font-semibold tracking-tight">Research areas</h3>
        <Chips items={IJEPA_AREAS} />
        <div className="mt-12 grid gap-8 rounded-xl border border-border bg-secondary p-7 lg:grid-cols-2 lg:gap-14 lg:p-9">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">Publish Your Conference Proceedings with IJEPA</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">We invite universities, colleges, conference organizers and academic institutions to submit proposals for publishing selected conference research papers as a dedicated special issue or conference proceedings collection in IJEPA, subject to editorial approval and independent peer review.</p>
          </div>
          <CheckList items={PROCEEDINGS_SERVICES} className="content-start gap-y-3.5" />
        </div>
        <p className="mt-6 leading-relaxed text-muted-foreground">IJEPA editorial decisions are independent. Using BuildSoftTech&rsquo;s paid research support does not influence them.</p>
      </Section>

      <Section id="writing" tone="secondary">
        <H2>Complete Research Paper Development and Publication Support</H2>
        <p className="mt-4 leading-relaxed text-muted-foreground">BuildSoftTech provides end-to-end academic research assistance to students, research scholars, academicians and faculty members across engineering, computer science, management, science, commerce, pharmacy, education and interdisciplinary domains. Our research support services focus on improving research quality, originality, technical contribution and publication readiness.</p>
        <h3 className="mt-10 font-display text-2xl font-semibold tracking-tight">Services offered</h3>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAPER_SERVICES.map((t, i) => (
            <li key={t} className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4">
              <span className="w-8 shrink-0 font-display text-2xl font-semibold text-accent">{i + 1}</span>
              <span className="no-justify font-medium leading-snug">{t}</span>
            </li>
          ))}
        </ol>
        <ButtonLink href={ask('Research paper writing')} className="mt-8">Ask about paper support</ButtonLink>
      </Section>

      <Section id="journal">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <H2>Publish Your Research in Reputed International Journals</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">We assist authors in identifying suitable journals based on research scope, quality, indexing status and publication requirements.</p>
            <div className="mt-6"><Table minWidth={360} head={['Category', 'Publication support']} rows={JOURNAL_CATEGORIES.map(([a, b]) => [strong(a), b])} /></div>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight lg:mt-2">Our services include</h3>
            <CheckList items={JOURNAL_SERVICES} className="mt-6" />
          </div>
        </div>
        <h3 className="mb-5 mt-12 font-display text-xl font-semibold tracking-tight">Service packages</h3>
        <Table
          minWidth={520}
          head={['Package', 'Includes', 'Fee']}
          rows={settings.researchPackages.map((p) => [strong(p.name), p.includes, <span key="f" className="whitespace-nowrap">{String(p.fee || '').trim() || 'On request'}</span>])}
        />
      </Section>

      <Section id="opportunities" tone="secondary">
        <SectionHead title="Scopus-Indexed Journals – Publication Opportunities" text="Every journal is listed only after its indexing is checked, with the date of that check." />
        <div className="mt-8">
          {journals.length > 0 ? (
            <Table
              minWidth={1180}
              head={['Journal', 'Subject area', 'Publisher', 'Quartile', 'Indexing status', 'First decision', 'Acceptance to publication', 'APC', 'Manuscripts', 'Enquiry']}
              rows={journals.map((j) => [
                <span key="n">{strong(j.name)}{j.issn && <span className="mt-0.5 block whitespace-nowrap text-xs text-muted-foreground">ISSN {j.issn}</span>}</span>,
                dash(j.subject), dash(j.publisher), dash(j.quartile),
                <span key="i">{dash(j.indexing)}{j.verifiedOn && <span className="mt-0.5 block text-xs text-muted-foreground">Checked {j.verifiedOn}</span>}</span>,
                dash(j.firstDecision), dash(j.publication), dash(j.apc), dash(j.status), enquire('SCI/Scopus journal publication', j.name),
              ])}
            />
          ) : (
            <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl leading-relaxed text-muted-foreground">We are verifying the current list. Send us your topic and we will suggest suitable journals with their status on that day.</p>
              <ButtonLink href={ask('SCI/Scopus journal publication')} className="shrink-0">Ask for journal options</ButtonLink>
            </div>
          )}
        </div>
        <Note tone="warn" className="mt-8 sm:p-6">
          <h3 className="font-display text-lg font-semibold tracking-tight">Important publication disclaimer</h3>
          {PUBLICATION_DISCLAIMER.map((t) => <p key={t} className="mt-3">{t}</p>)}
          <p className="mt-3"><a href="https://www.scopus.com/sources" target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-2">Open the official Scopus Sources list ↗</a></p>
        </Note>
      </Section>

      <Section id="conference">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <H2>International Conference Paper Publication Support</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">BuildSoftTech assists researchers, students and academicians in identifying suitable national and international conferences and preparing research papers for conference submission.</p>
            <CheckList items={CONFERENCE_SERVICES} className="mt-6" />
          </div>
          <Photo src="/images/conference.jpg" alt="Audience listening in a conference hall" className="aspect-[4/3]" />
        </div>
        <h3 className="mb-5 mt-12 font-display text-xl font-semibold tracking-tight">Upcoming conferences</h3>
        {conferences.length > 0 ? (
          <Table
            minWidth={900}
            head={['Conference', 'Country', 'Dates', 'Mode', 'Publication partner', 'Deadline', 'Enquiry']}
            rows={conferences.map((c) => [strong(c.name), dash(c.country), dash(c.dates), dash(c.mode), dash(c.partner), dash(c.deadline), enquire(/ieee/i.test(c.partner || c.name) ? 'IEEE conference publication' : 'Scopus conference publication', c.name)])}
          />
        ) : (
          <p className="rounded-xl border border-border bg-card p-6 leading-relaxed text-muted-foreground">Confirmed conferences will be listed here. <a href={ask('IEEE conference publication')} className="font-semibold text-primary underline underline-offset-2">Ask us</a> about current calls in your field.</p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Technical sponsorship, paper acceptance or proceedings publication does not guarantee Scopus indexing. BuildSoftTech is not affiliated with IEEE, Springer or any indexing agency.</p>
      </Section>

      <Section id="collaboration" tone="secondary">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Photo src="/images/collaboration.jpg" alt="Two people reviewing and writing on a document" className="aspect-[4/3]" />
          <div>
            <H2>Research Collaboration and Co-Authoring Opportunities</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Connect with researchers, academicians, professionals and subject experts to collaborate on interdisciplinary research projects.</p>
            <h3 className="mb-3 mt-6 font-display text-lg font-semibold tracking-tight">Areas of collaboration</h3>
            <Chips items={COLLAB_AREAS} />
          </div>
        </div>
        <h3 className="mt-12 font-display text-xl font-semibold tracking-tight">How it works</h3>
        <ol className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {COLLAB_STEPS.map((t, i) => (
            <li key={t} className="border-t border-border py-4">
              <span className="font-display text-xl font-semibold text-accent">{i + 1}</span>
              <p className="no-justify mt-1 text-base font-medium leading-snug">{t}</p>
            </li>
          ))}
        </ol>
        <Note className="mt-6"><strong className="font-semibold text-foreground">Ethical authorship:</strong> all authors must make genuine intellectual contributions. Authorship positions are not sold or guaranteed, and contributions should be agreed upon before the research begins.</Note>
        <ButtonLink href={ask('Research collaboration')} className="mt-6">Submit your research interest</ButtonLink>
      </Section>

      <Section id="enquiry">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <H2>Research enquiry</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Share your topic and what you need. We sign an NDA on request and keep your work confidential.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">To share a manuscript (PDF or DOCX), paste a Google Drive or Dropbox link in the form, or email it to <a href={`mailto:${settings.contact.researchEmail || settings.contact.email}`} className="font-semibold text-primary underline underline-offset-2">{settings.contact.researchEmail || settings.contact.email}</a>.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Looking for book chapters or ISBN publishing? See <a href="/books" className="font-semibold text-primary underline underline-offset-2">Books</a>.</p>
          </div>
          <EnquiryForm variant="research" />
        </div>
      </Section>
    </div>
  );
};

export default Research;
