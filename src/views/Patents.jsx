import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import PatentInventory from '../components/PatentInventory';
import { Amount, ButtonLink, CheckList, Chips, Container, H2, Note, PageHero, PaperCard, Photo, Section, SectionHead, StepCards, Table } from '../components/ui';
import { DESIGN_AREAS, PATENT_STEPS, UTILITY_FIELDS } from '../data/content';
import { cn, safeUrl } from '../lib/utils';

const filled = (v) => String(v || '').trim();

const FeeTable = ({ title, rows, k }) => (
  <div>
    <h3 className="mb-4 font-display text-xl font-semibold tracking-tight">{title}</h3>
    <Table
      minWidth={340}
      head={['Component', 'Fee']}
      rows={rows.map((r) => {
        const total = /^total/i.test(r.component);
        const cls = total ? 'font-semibold text-foreground' : '';
        return [<span key="c" className={cls}>{r.component}</span>, <span key="f" className={cn('whitespace-nowrap', cls)}>{filled(r[k]) || 'On request'}</span>];
      })}
    />
  </div>
);

const Certificate = ({ c }) => {
  const file = safeUrl(c.fileUrl);
  const isImage = /\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(file);
  const facts = [['Application no.', c.applicationNo], ['Publication no.', c.publicationNo], ['Applicant', c.applicant], ['Type', c.type], ['Filed', c.filingDate], ['Published', c.publicationDate], ['Granted', c.grantDate]].filter(([, v]) => filled(v));
  return (
    <PaperCard className="flex flex-col overflow-hidden p-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {isImage && <a href={file} target="_blank" rel="noreferrer"><img src={file} alt={`Certificate: ${c.title}`} loading="lazy" className="aspect-[4/3] w-full bg-secondary object-contain" /></a>}
      <div className="flex flex-1 flex-col p-5">
        <span className="self-start rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{c.label}</span>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight">{c.title}</h3>
        <dl className="mt-3 space-y-1 text-sm">
          {facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
        </dl>
        {file && !isImage && <a href={file} target="_blank" rel="noreferrer" className="mt-4 text-sm font-semibold text-primary hover:underline">View certificate ↗</a>}
      </div>
    </PaperCard>
  );
};

const Patents = ({ settings }) => {
  // Only what visitors see goes to the browser; older saved prices and numbers stay in the admin data.
  const listed = settings.patentListings.filter((p) => filled(p.title)).map(({ title, field, type, status, arrangement, members }) => ({
    title, field, type, status, arrangement, members: Array.isArray(members) ? members.map((m) => ({ price: m.price, taken: Boolean(m.taken) })) : [],
  }));
  const design = listed.filter((p) => p.type === 'design');
  const utility = listed.filter((p) => p.type !== 'design');
  const certificates = settings.patentCertificates.filter((c) => filled(c.title));
  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Patents' }]}
        title="Patent and Design Protection for Your Ideas"
        intro="Assistance for innovators, students, researchers, faculty members and entrepreneurs with utility patents and design registration in India."
        actions={<><ButtonLink href="#utility" variant="accent">Utility patents</ButtonLink><ButtonLink href="#design" variant="outline-light">Design patents</ButtonLink><ButtonLink href="#enquiry" variant="outline-light">Send an enquiry</ButtonLink></>}
        image={{ src: '/images/patents.jpg', alt: 'Engineer drawing technical plans at a workbench' }}
      />

      <Section id="utility">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <H2>Protect your innovation through utility patent filing</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">BuildSoftTech provides assistance to innovators, students, researchers, faculty members and entrepreneurs in documenting and protecting their novel inventions through the Indian patent filing process.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">Our utility patent support covers inventions involving technical products, devices, systems, methods and technological improvements.</p>
            <h3 className="mb-3 mt-6 font-display text-lg font-semibold tracking-tight">Fields covered</h3>
            <Chips items={UTILITY_FIELDS} />
          </div>
          <Photo src="/images/utility-patent.jpg" alt="Electronic prototyping board" className="aspect-[4/3]" />
        </div>
        {utility.length > 0 && (
          <div id="listed" className="scroll-mt-24 pt-14">
            <h3 className="mb-5 font-display text-2xl font-semibold tracking-tight">Available utility patent opportunities</h3>
            <PatentInventory rows={utility} kind="utility" />
          </div>
        )}
        <Note className="mt-6">An opportunity may involve licensing, assignment, legitimate co-inventorship or a new independent application. We confirm which one applies, in writing, before you pay. An inventor’s name on an existing patent cannot be bought: only people who contributed to the invention can be named as inventors.</Note>
      </Section>

      <Section id="design" tone="secondary">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Photo src="/images/design-patent.jpg" alt="Designer drawing a plan on paper" className="aspect-[4/3]" />
          <div>
            <H2>Protect the unique appearance of your product</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Design patent support is suitable for protecting the visual appearance and aesthetic features of eligible products under Indian design registration provisions.</p>
            <h3 className="mb-3 mt-6 font-display text-lg font-semibold tracking-tight">Areas covered</h3>
            <Chips items={DESIGN_AREAS} />
          </div>
        </div>
        <h3 className="mb-5 mt-14 font-display text-2xl font-semibold tracking-tight">Available design registration opportunities</h3>
        {design.length > 0 ? <PatentInventory rows={design} kind="design" /> : (
          <p className="rounded-xl border border-border bg-card p-6 leading-relaxed text-muted-foreground">No designs are listed right now. <a href="/patents?type=Design#enquiry" className="font-semibold text-primary underline underline-offset-2">Tell us about your product</a> to register a new design.</p>
        )}
      </Section>

      <Section id="process">
        <SectionHead title="How a patent moves in India" />
        <div className="mt-10"><StepCards items={PATENT_STEPS} cols={4} /></div>
        <Note className="mt-8">Applications are filed through a registered patent agent. Publication usually takes about 18 months from filing, or about one month with early publication. Grant is decided solely by the Patent Office; no service provider can guarantee it.</Note>
      </Section>

      <Section id="fees" tone="secondary">
        <SectionHead title="Fee structure" text="Government fees are separate from our professional charges. They depend on the applicant category, the number of claims and pages, and the filing or examination services needed." />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <FeeTable title="Utility patent" rows={settings.patentFees} k="utility" />
          <FeeTable title="Design patent" rows={settings.patentFees} k="design" />
        </div>
        <h3 className="mt-14 font-display text-xl font-semibold tracking-tight">Service plans</h3>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {settings.patentPlans.map((p, i) => (
            <PaperCard key={`${p.name}-${i}`} className={cn('flex flex-col gap-4', p.featured && 'border-2 border-accent')}>
              <h4 className="font-display text-xl font-semibold tracking-tight">{p.name}</h4>
              <Amount fee={p.fee} suffix="+ govt. fee" />
              <CheckList items={p.features || []} />
            </PaperCard>
          ))}
        </div>
      </Section>

      {certificates.length > 0 && (
        <Section id="certificates">
          <SectionHead title="Certificate gallery" text="A published application is not the same as a granted patent, so each certificate is labelled." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{certificates.map((c, i) => <Certificate key={`${c.title}-${i}`} c={c} />)}</div>
        </Section>
      )}

      <section id="enquiry" className="scroll-mt-24">
        <Container className="grid gap-10 py-16 lg:grid-cols-[1fr_1.5fr] lg:py-20">
          <div>
            <H2>Patent enquiry</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Tell us about your invention in general terms and what you need.</p>
            <Note tone="warn" className="mt-6">
              <strong className="font-semibold">Keep your invention confidential.</strong> Do not describe how it works in this form. We sign a non-disclosure agreement (NDA) first, and only then ask for your abstract, drawings or design images.
            </Note>
          </div>
          <EnquiryForm variant="patent" />
        </Container>
      </section>
    </div>
  );
};

export default Patents;
