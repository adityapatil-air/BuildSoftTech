import React from 'react';
import Link from 'next/link';
import EnquiryForm from '../components/EnquiryForm';
import { Amount, ButtonLink, CheckList, H2, Ico, PageHero, PaperCard, Section, SectionHead, StepCards } from '../components/ui';
import { INTERNSHIP_DOMAINS, INTERNSHIP_RECEIVE, INTERNSHIP_STEPS } from '../data/content';
import { FORMS } from '../data/forms';
import { cn, safeUrl } from '../lib/utils';

const DURATIONS = FORMS.internship.fields.find((f) => f.name === 'duration').options;

const Internship = ({ settings, batches, plan, domain }) => {
  const plans = settings.internshipPlans;
  const projects = settings.internshipProjects.filter((p) => String(p.title || '').trim());
  const chosen = plans.find((p) => p.name === plan);
  const duration = DURATIONS.find((d) => String(chosen?.duration || '').toLowerCase().startsWith(d.split(' ')[0]));
  const brochure = safeUrl(settings.downloads.internshipBrochure);
  const samples = [['Sample offer letter', settings.downloads.sampleOfferLetter], ['Sample certificate', settings.downloads.sampleCertificate]].filter(([, u]) => safeUrl(u));
  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Internship' }]}
        title="Build Your Career with Practical Industry-Oriented Internships"
        intro="Learn. Build. Implement. Showcase your skills."
        actions={<><ButtonLink href="#apply" variant="accent">Apply for internship</ButtonLink>{brochure ? <ButtonLink href={brochure} variant="outline-light">Download brochure</ButtonLink> : <ButtonLink href="#projects" variant="outline-light">See sample projects</ButtonLink>}</>}
        image={{ src: '/images/internship.jpg', alt: 'Team planning a project with sticky notes on a wall' }}
      />

      <Section>
        <div className="max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
          <p className="font-display text-xl leading-relaxed text-foreground sm:text-2xl">BuildSoftTech provides structured internship programs designed to bridge the gap between academic learning and industry expectations.</p>
          <p>Our internship programs enable students to gain practical experience by working on real-world problems, developing software applications, analysing datasets and implementing technology-driven solutions under expert mentorship.</p>
        </div>
        <h2 className="mt-14 font-display text-3xl font-semibold tracking-tight">Internship domains</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {INTERNSHIP_DOMAINS.map((d) => (
            <li key={d.title} className="flex">
              <Link href={`/internship?domain=${encodeURIComponent(d.title)}#apply`} className="paper-card flex w-full items-center gap-3 rounded-xl p-4 lg:flex-col lg:items-start">
                <Ico name={d.icon} className="shrink-0 text-accent" />
                <span className="text-sm font-semibold leading-snug">{d.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="plans" tone="secondary">
        <SectionHead title="Choose your duration" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <PaperCard key={`${p.name}-${i}`} className={cn('flex flex-col gap-4', p.featured && 'border-2 border-accent')}>
              <div>
                <p className="font-display text-3xl font-semibold tracking-tight">{p.duration}</p>
                <h3 className="mt-1 text-sm font-semibold text-muted-foreground">{p.name} internship</h3>
              </div>
              <Amount fee={p.fee} suffix="/ intern" />
              <div className="flex-1"><CheckList items={p.features || []} /></div>
              <ButtonLink href={`/internship?plan=${encodeURIComponent(p.name)}#apply`} variant={p.featured ? 'primary' : 'outline'}>Choose {p.name}</ButtonLink>
            </PaperCard>
          ))}
        </div>
      </Section>

      {batches}

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <H2>What students receive</H2>
            {samples.length > 0 && <div className="mt-6 flex flex-wrap gap-3">{samples.map(([label, u]) => <ButtonLink key={label} href={safeUrl(u)} variant="outline">{label}</ButtonLink>)}</div>}
            <p className="mt-6 text-sm text-muted-foreground">Already have a certificate? <a href="/certificates" className="font-semibold text-primary underline underline-offset-2">Verify it here</a>.</p>
          </div>
          <CheckList items={INTERNSHIP_RECEIVE} cols={2} className="gap-y-4" />
        </div>
      </Section>

      {projects.length > 0 && (
        <Section id="projects" tone="secondary">
          <SectionHead title="Sample internship projects" text="The kind of project you can build in each domain." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p) => (
              <PaperCard key={`${p.domain}-${p.title}`} className="flex flex-col p-5">
                <p className="text-sm font-medium text-muted-foreground">{p.domain}</p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
                {p.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
                {safeUrl(p.link) && <a href={safeUrl(p.link)} target="_blank" rel="noreferrer" className="mt-auto pt-4 text-sm font-semibold text-primary hover:underline">View demonstration ↗</a>}
              </PaperCard>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHead title="From application to certificate" />
        <div className="mt-10"><StepCards items={INTERNSHIP_STEPS} cols={3} /></div>
      </Section>

      <Section id="apply" tone="secondary">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <H2>Internship registration</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Choose your domain and duration. Seats are limited per batch so every intern gets mentor time.</p>
          </div>
          <EnquiryForm key={`${plan}-${domain}`} variant="internship" options={INTERNSHIP_DOMAINS.map((d) => d.title)} defaults={{ topic: domain, duration }} />
        </div>
      </Section>
    </div>
  );
};

export default Internship;
