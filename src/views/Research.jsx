import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { ButtonLink, CheckList, Chips, Container, H2, Note, PageHero, Photo, Section, SectionHead, Table } from '../components/ui';
import { COLLAB_AREAS, COLLAB_STEPS, CONFERENCE_SERVICES, JOURNAL_CATEGORIES, JOURNAL_SERVICES, PUBLICATION_DISCLAIMER } from '../data/content';
import { IJEPA } from '../data/site';

const SUBNAV = [
  ['#journal', 'Journals'],
  ['#opportunities', 'Scopus opportunities'],
  ['#conference', 'Conferences'],
  ['#collaboration', 'Collaboration'],
  ['#ijepa', 'IJEPA journal'],
];

const strong = (t) => <strong className="font-semibold text-foreground">{t}</strong>;
const dash = (t) => String(t || '').trim() || '—';
const enquire = (topic, about) => <ButtonLink variant="outline" className="whitespace-nowrap px-3 py-1.5 text-xs" href={`/research?topic=${encodeURIComponent(topic)}&about=${encodeURIComponent(about)}#enquiry`}>Submit paper enquiry</ButtonLink>;

const Research = ({ settings, topic, about }) => {
  const journals = settings.journals.filter((j) => String(j.name || '').trim());
  const conferences = settings.conferences.filter((c) => String(c.name || '').trim());
  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Research' }]}
        title="Publish Your Research in Reputed International Journals"
        intro="We assist authors in identifying suitable journals based on research scope, quality, indexing status and publication requirements."
        actions={<><ButtonLink href="#enquiry" variant="accent">Send a research enquiry</ButtonLink><ButtonLink href={IJEPA.url} variant="outline-light">Visit {IJEPA.label} ↗</ButtonLink></>}
        image={{ src: '/images/research.jpg', alt: 'Open books and handwritten notes on a library desk' }}
      />

      <Container className="pt-8">
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {SUBNAV.map(([href, label]) => <a key={href} href={href} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary">{label}</a>)}
        </nav>
      </Container>

      <Section id="journal">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <H2>Journal publication support</H2>
            <div className="mt-6"><Table minWidth={360} head={['Category', 'Publication support']} rows={JOURNAL_CATEGORIES.map(([a, b]) => [strong(a), b])} /></div>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight lg:mt-2">Our services include</h3>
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
        <SectionHead title="Scopus-indexed journals: publication opportunities" text="Every journal is listed only after its indexing is checked, with the date of that check." />
        <div className="mt-8">
          {journals.length > 0 ? (
            <Table
              minWidth={1180}
              head={['Journal', 'Subject area', 'Publisher', 'Quartile', 'Indexing status', 'First decision', 'Acceptance to publication', 'APC', 'Manuscripts', 'Enquiry']}
              rows={journals.map((j) => [
                <span key="n">{strong(j.name)}{j.issn && <span className="mt-0.5 block whitespace-nowrap text-xs text-muted-foreground">ISSN {j.issn}</span>}</span>,
                dash(j.subject), dash(j.publisher), dash(j.quartile),
                <span key="i">{dash(j.indexing)}{j.verifiedOn && <span className="mt-0.5 block text-xs text-muted-foreground">Checked {j.verifiedOn}</span>}</span>,
                dash(j.firstDecision), dash(j.publication), dash(j.apc), dash(j.status), enquire('Journal publication', j.name),
              ])}
            />
          ) : (
            <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl leading-relaxed text-muted-foreground">We are verifying the current list. Send us your topic and we will suggest suitable journals with their status on that day.</p>
              <ButtonLink href="/research?topic=Journal%20publication#enquiry" className="shrink-0">Ask for journal options</ButtonLink>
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
            <H2>International conference paper publication support</H2>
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
            rows={conferences.map((c) => [strong(c.name), dash(c.country), dash(c.dates), dash(c.mode), dash(c.partner), dash(c.deadline), enquire('Conference publication', c.name)])}
          />
        ) : (
          <p className="rounded-xl border border-border bg-card p-6 leading-relaxed text-muted-foreground">Confirmed conferences will be listed here. <a href="/research?topic=Conference%20publication#enquiry" className="font-semibold text-primary underline underline-offset-2">Ask us</a> about current calls in your field.</p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Technical sponsorship, paper acceptance or proceedings publication does not guarantee Scopus indexing. BuildSoftTech is not affiliated with IEEE, Springer or any indexing agency.</p>
      </Section>

      <Section id="collaboration" tone="secondary">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Photo src="/images/collaboration.jpg" alt="Two people reviewing and writing on a document" className="aspect-[4/3]" />
          <div>
            <H2>Research collaboration and co-authoring opportunities</H2>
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
              <p className="mt-1 text-sm font-medium leading-relaxed">{t}</p>
            </li>
          ))}
        </ol>
        <Note className="mt-6"><strong className="font-semibold text-foreground">Ethical authorship:</strong> all authors must make genuine intellectual contributions. Authorship positions are not sold or guaranteed, and contributions should be agreed upon before the research begins.</Note>
        <ButtonLink href="/research?topic=Research%20collaboration#enquiry" className="mt-6">Submit your research interest</ButtonLink>
      </Section>

      <section id="ijepa" className="scroll-mt-24 bg-primary text-primary-foreground">
        <div className="hero-grid-bg">
          <Container className="grid items-center gap-8 py-14 md:grid-cols-[auto_1fr_auto]">
            <span className="grid h-16 w-16 place-items-center rounded-xl bg-accent font-display text-lg font-semibold text-accent-foreground">IJEPA</span>
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight">Our journal: IJEPA</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85">Open-access, peer-reviewed international journal. Submissions are handled by an independent editorial board through double-blind review. Using BuildSoftTech services does not influence editorial decisions.</p>
            </div>
            <ButtonLink href={IJEPA.url} variant="accent">Submit at {IJEPA.label} ↗</ButtonLink>
          </Container>
        </div>
      </section>

      <Section id="enquiry">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <H2>Research enquiry</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Share your topic and what you need. We sign an NDA on request and keep your work confidential.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Looking for book chapters or ISBN publishing? See <a href="/books" className="font-semibold text-primary underline underline-offset-2">Books</a>.</p>
          </div>
          <EnquiryForm key={`${topic}-${about}`} variant="research" defaults={{ topic, about }} />
        </div>
      </Section>
    </div>
  );
};

export default Research;
