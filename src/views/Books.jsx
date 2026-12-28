import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { ButtonLink, CheckList, H2, Note, PageHero, PaperCard, Photo, Section, SectionHead, StatusBadge, Table } from '../components/ui';
import { BOOK_SERVICES, CHAPTER_BENEFITS } from '../data/content';
import { safeUrl } from '../lib/utils';

const filled = (v) => String(v || '').trim();
const to = (topic, about) => `/books?topic=${encodeURIComponent(topic)}${about ? `&about=${encodeURIComponent(about)}` : ''}#enquiry`;

const FACTS = [
  ['publication', 'Publication'], ['contribution', 'Contribution'], ['fee', 'Chapter fee'], ['tentative', 'Tentative publication'],
  ['deadline', 'Submission deadline'], ['format', 'Chapter format'], ['indexing', 'Indexing'],
];

// A call for chapters. Brochure and guidelines download when the admin has added a link,
// and otherwise go to the form so the visitor can ask for them.
const ChapterCall = ({ call }) => {
  const request = to('Get the brochure or author guidelines', call.title);
  const themes = (call.themes || []).filter(filled);
  return (
    <PaperCard as="article" className="overflow-hidden p-0">
      <div className="bg-primary px-6 py-7 text-primary-foreground sm:px-8">
        <h3 className="max-w-3xl font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{call.title}</h3>
      </div>
      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-2">
        <dl className="divide-y divide-border text-sm">
          {FACTS.filter(([k]) => filled(call[k])).map(([k, label]) => (
            <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-muted-foreground">{label}</dt><dd className="text-right font-semibold">{call[k]}</dd></div>
          ))}
        </dl>
        {themes.length > 0 && (
          <div>
            <h4 className="font-display text-lg font-semibold tracking-tight">Suggested chapter themes</h4>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:font-semibold marker:text-accent">{themes.map((t) => <li key={t} className="pl-1">{t}</li>)}</ol>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-3 border-t border-border px-6 py-5 sm:px-8">
        <ButtonLink href={to('Submit a chapter proposal', call.title)}>Submit Chapter Proposal</ButtonLink>
        <ButtonLink href={to('Register as a chapter author', call.title)} variant="outline">Register as Chapter Author</ButtonLink>
        <ButtonLink href={safeUrl(call.brochureUrl) || request} variant="outline">{safeUrl(call.brochureUrl) ? 'Download Brochure' : 'Request Brochure'}</ButtonLink>
        <ButtonLink href={safeUrl(call.guidelinesUrl) || request} variant="outline">{safeUrl(call.guidelinesUrl) ? 'Download Author Guidelines' : 'Request Author Guidelines'}</ButtonLink>
        <ButtonLink href={to('Contact the editorial coordinator', call.title)} variant="outline">Contact Editorial Coordinator</ButtonLink>
      </div>
    </PaperCard>
  );
};

const Books = ({ settings, topic, about }) => {
  const calls = settings.chapterCalls.filter((c) => filled(c.title));
  const published = settings.publishedBooks.filter((b) => filled(b.title));
  const all = settings.authorBooks.filter((b) => filled(b.title));
  const books = [...all.filter((b) => b.status !== 'sold'), ...all.filter((b) => b.status === 'sold')];

  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Books' }]}
        title="Call for Book Chapters: Contribute to International Edited Books"
        intro="Students, research scholars, faculty members, academicians and industry professionals are invited to contribute original research chapters to upcoming edited books in science, engineering and technology."
        actions={<><ButtonLink href="#chapters" variant="accent">See open calls</ButtonLink><ButtonLink href="#publish" variant="outline-light">Publish your own book</ButtonLink></>}
        image={{ src: '/images/books.jpg', alt: 'Open book held up between tall library shelves' }}
      />

      <Section id="chapters">
        <SectionHead title={calls.length === 1 ? 'Featured upcoming book' : 'Upcoming edited books'} text="We provide assistance with chapter proposal preparation, manuscript development, editing, formatting and submission." />
        <div className="mt-10 space-y-8">
          {calls.map((c, i) => <ChapterCall key={`${c.title}-${i}`} call={c} />)}
          {calls.length === 0 && <p className="rounded-xl border border-border bg-card p-6 text-muted-foreground">No calls are open right now. Send us an enquiry and we will tell you when the next one starts.</p>}
        </div>
        <Note tone="warn" className="mt-6"><strong className="font-semibold">Indexing disclaimer:</strong> the book may be considered for Scopus evaluation, but indexing is not guaranteed. Indexing is subject to publisher submission, Scopus evaluation and the applicable indexing policy.</Note>
        <h3 className="mt-12 font-display text-2xl font-semibold tracking-tight">What authors will receive</h3>
        <CheckList items={CHAPTER_BENEFITS} cols={2} className="mt-5" />
      </Section>

      {books.length > 0 && (
        <Section id="authors" tone="secondary">
          <SectionHead title="More books taking authors" text="Every author writes and submits original content. The price covers editing, similarity check, typesetting, ISBN and publication." />
          <div className="mt-8">
            <Table
              minWidth={820}
              head={['Sr. no.', 'Book title', 'Contribution', 'Details', 'Price', 'Status', 'Enquiry']}
              rows={books.map((b, i) => {
                const sold = b.status === 'sold';
                return [
                  <span key="n" className="text-muted-foreground">{i + 1}</span>,
                  <strong key="t" className="font-semibold text-foreground">{b.title}</strong>,
                  <span key="r" className="whitespace-nowrap">{b.role || '—'}</span>,
                  <span key="d" className="whitespace-pre-line text-muted-foreground">{b.details || '—'}</span>,
                  <span key="p" className="whitespace-nowrap font-display font-semibold text-primary">{filled(b.price) || 'On request'}</span>,
                  <StatusBadge key="s" sold={sold} openLabel="Open" soldLabel="Full" />,
                  sold ? <span key="e" className="text-muted-foreground">—</span> : <ButtonLink key="e" variant="outline" className="whitespace-nowrap px-3 py-1.5 text-xs" href={to('Register as a chapter author', b.title)}>Enquire</ButtonLink>,
                ];
              })}
            />
          </div>
        </Section>
      )}

      {published.length > 0 && (
        <Section id="catalogue">
          <SectionHead title="Published books" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {published.map((b, i) => (
              <PaperCard key={`${b.title}-${i}`} className="flex flex-col p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {safeUrl(b.coverUrl) && <img src={safeUrl(b.coverUrl)} alt={`Cover of ${b.title}`} loading="lazy" className="mb-4 aspect-[3/4] w-full rounded-md bg-secondary object-contain" />}
                <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">{b.title}</h3>
                {b.authors && <p className="mt-1 text-sm text-muted-foreground">{b.authors}</p>}
                {b.isbn && <p className="mt-1 text-sm text-muted-foreground">ISBN {b.isbn}</p>}
                <p className="mt-3 font-display text-lg font-semibold text-primary">{filled(b.price) || 'Price on request'}</p>
                <div className="mt-auto pt-4"><ButtonLink href={safeUrl(b.buyUrl) || to('Buy a published book', b.title)} variant="outline" className="w-full">Buy this book</ButtonLink></div>
              </PaperCard>
            ))}
          </div>
        </Section>
      )}

      <Section id="publish">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Photo src="/images/publish-book.jpg" alt="Library aisle lined with books" className="aspect-[4/3]" />
          <div>
            <H2>Publish your own academic or professional book with ISBN</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">BuildSoftTech provides comprehensive book publication assistance for academicians, researchers, faculty members, students and professionals.</p>
            <CheckList items={BOOK_SERVICES} cols={2} className="mt-6" />
            <ButtonLink href={to('Publish my own book')} className="mt-8">Publish Your Book with BuildSoftTech</ButtonLink>
          </div>
        </div>
      </Section>

      <Section id="enquiry" tone="secondary">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <H2>Book enquiry</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Submit a chapter proposal, register as an author or ask about publishing your own book.</p>
          </div>
          <EnquiryForm key={`${topic}-${about}`} variant="book" defaults={{ topic, about }} />
        </div>
      </Section>
    </div>
  );
};

export default Books;
