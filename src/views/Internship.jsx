import React from 'react';
import Link from 'next/link';
import EnquiryForm from '../components/EnquiryForm';
import Roadmap from '../components/Roadmap';
import { Amount, ButtonLink, CheckList, H2, Ico, PageHero, PaperCard, Photo, Section, SectionHead } from '../components/ui';
import { COLORS, INTERNSHIP_DOMAINS, INTERNSHIP_RECEIVE, INTERNSHIP_STEPS, coursePhoto, projectPhoto } from '../data/content';
import { cn, safeUrl } from '../lib/utils';

const Internship = ({ settings, batches }) => {
  const plans = settings.internshipPlans;
  const projects = settings.internshipProjects.filter((p) => String(p.title || '').trim());
  const brochure = safeUrl(settings.downloads.internshipBrochure);
  const samples = [['Sample offer letter', settings.downloads.sampleOfferLetter], ['Sample certificate', settings.downloads.sampleCertificate]].filter(([, u]) => safeUrl(u));
  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Internship' }]}
        title="Build Your Career with Practical Industry-Oriented Internships"
        intro="Learn. Build. Implement. Showcase your skills."
        actions={<><ButtonLink href="#apply" variant="accent">Apply for internship</ButtonLink>{brochure ? <ButtonLink href={brochure} variant="outline-light">Download brochure</ButtonLink> : <ButtonLink href="#projects" variant="outline-light">See our projects</ButtonLink>}</>}
        image={{ src: '/images/internship.jpg', alt: 'Team planning a project with sticky notes on a wall' }}
      />

      <Section>
        <p className="text-lg leading-relaxed">BuildSoftTech provides structured internship programs designed to bridge the gap between academic learning and industry expectations. Our internship programs enable students to gain practical experience by working on real-world problems, developing software applications, analysing datasets and implementing technology-driven solutions under expert mentorship.</p>
        <H2 className="mt-14">Internship domains</H2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INTERNSHIP_DOMAINS.map((d, i) => (
            <li key={d.title} className="flex">
              <Link href={`/internship?domain=${encodeURIComponent(d.title)}#apply`} className="course-card group w-full" style={{ '--c': COLORS[i % COLORS.length] }}>
                <Photo src={coursePhoto(d.title)} sizes="(min-width: 1200px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[5/2] rounded-none [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.04]" />
                <span className="flex flex-1 items-center gap-3 bg-[var(--c)] px-5 py-4 text-white">
                  <Ico name={d.icon} size={26} className="shrink-0" />
                  <span className="font-display text-lg font-semibold leading-snug">{d.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="plans" tone="secondary">
        <SectionHead title="Duration of internship" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <PaperCard key={`${p.name}-${i}`} className={cn('flex flex-col gap-4', p.featured && 'border-2 border-accent')}>
              <div>
                <p className="font-display text-3xl font-semibold tracking-tight">{p.duration}</p>
                <h3 className="mt-1 text-base font-semibold text-muted-foreground">{p.name} internship</h3>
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
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <H2>What students receive</H2>
          <p className="text-base">Already have a certificate? <a href="/certificates" className="font-semibold text-primary underline underline-offset-2">Verify it here</a></p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-5">
          {INTERNSHIP_RECEIVE.map((r) => (
            <li key={r.text} className="paper-card group flex flex-col overflow-hidden rounded-xl">
              <Photo src={r.image} sizes="(min-width: 1024px) 240px, 50vw" className="aspect-[16/10] rounded-none [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.05]" />
              <span className="no-justify flex-1 p-4 text-base font-semibold leading-snug">{r.text}</span>
            </li>
          ))}
        </ul>
        {samples.length > 0 && <div className="mt-6 flex flex-wrap gap-3">{samples.map(([label, u]) => <ButtonLink key={label} href={safeUrl(u)} variant="outline">{label}</ButtonLink>)}</div>}
      </Section>

      {projects.length > 0 && (
        <Section id="projects" tone="secondary">
          <SectionHead title="Our internship projects" text="Projects you can work on in each domain." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article key={`${p.domain}-${p.title}`} className="paper-card group flex flex-col overflow-hidden rounded-xl">
                <Photo src={projectPhoto(p)} sizes="(min-width: 1200px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[2/1] rounded-none [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.04]" />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-base font-semibold text-accent">{p.domain}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold leading-snug tracking-tight">{p.title}</h3>
                  {p.description && <p className="no-justify mt-2 text-base leading-relaxed">{p.description}</p>}
                  {safeUrl(p.link) && <a href={safeUrl(p.link)} target="_blank" rel="noreferrer" className="mt-auto pt-4 text-base font-semibold text-primary hover:underline">View demonstration ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHead title="Your internship roadmap" text="Six steps, from your application to your certificate." />
        <div className="mt-10"><Roadmap steps={INTERNSHIP_STEPS} /></div>
      </Section>

      <Section id="apply" tone="secondary">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <H2>Internship registration</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Choose your domain and duration. Seats are limited per batch so every intern gets mentor time.</p>
          </div>
          <EnquiryForm variant="internship" options={INTERNSHIP_DOMAINS.map((d) => d.title)} plans={plans.map((p) => ({ name: p.name, duration: p.duration }))} />
        </div>
      </Section>
    </div>
  );
};

export default Internship;
