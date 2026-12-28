import React from 'react';
import Link from 'next/link';
import { ButtonLink, ConsultCta, Container, Eyebrow, H2, HeroPhoto, Ico, PaperCard, Photo, Section, SectionHead } from '../components/ui';
import { AUDIENCES, CORE_VALUES, SERVICES, WHY_US } from '../data/content';
import VantaBg from '../components/motion/VantaBg';
import { IJEPA } from '../data/site';
import { cn } from '../lib/utils';

const initials = (name) => String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '•';

const Home = ({ settings, upcoming }) => {
  const { stats, contact, testimonials } = settings;
  const shownStats = (stats || []).filter((s) => s.value && s.label).slice(0, 4);
  const reviews = (testimonials || []).filter((t) => t.quote && t.name);
  const achievements = (settings.achievements || []).filter((a) => a.value && a.label);

  return (
    <div>
      {/* Hero */}
      <section data-hero className="relative overflow-hidden border-b border-border bg-primary text-primary-foreground">
        <VantaBg variant="home" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/20" />
        <div className="hero-grid-bg relative">
          <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-24">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Build Skills. Advance Research. <span className="text-accent">Protect Innovation.</span>
              </h1>
              <p data-hero-item className="mt-5 max-w-xl text-base leading-relaxed opacity-90">
                BuildSoftTech is a technology training, research and innovation support platform dedicated to empowering students, researchers, faculty members and professionals through industry-oriented software training, internships, research publication assistance, patent services and academic book publishing.
              </p>
              <div data-hero-item className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/training" variant="accent">Explore Our Courses</ButtonLink>
                <ButtonLink href="/internship" variant="outline-light">Apply for Internship</ButtonLink>
                <ButtonLink href="/research" variant="outline-light">Explore Research Services</ButtonLink>
                <ButtonLink href="/patents" variant="outline-light">Explore Patents</ButtonLink>
                <ButtonLink href="/books" variant="outline-light">Explore Books</ButtonLink>
              </div>
            </div>
            <HeroPhoto src="/images/home.jpg" alt="Students learning together with laptops" inset="/images/home-library.jpg" insetAlt="Curved library shelves" />
          </Container>
        </div>
      </section>

      {shownStats.length === 4 && (
        <section className="border-b border-border bg-card">
          <Container className="grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
            {shownStats.map((s) => (
              <div key={s.label} className="text-center">
                <p data-count className="font-display text-4xl font-semibold tracking-tight text-primary">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </Container>
        </section>
      )}

      {/* Services: two wide cards, then three */}
      <Section id="services">
        <SectionHead title="Our services" text="Training, internships, research, patents and publishing, all in one place." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s, i) => (
            <Link key={s.title} href={s.href} className={cn('paper-card group flex flex-col overflow-hidden rounded-xl', i < 2 ? 'lg:col-span-3' : 'lg:col-span-2', i === 0 && 'sm:col-span-2')}>
              <Photo src={s.image} alt={s.alt} sizes="(min-width: 1024px) 50vw, 100vw" className={cn('rounded-none [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.03]', i < 2 ? 'aspect-[2/1]' : 'aspect-[16/10]')} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                {s.tags && <p className="mt-3 text-sm font-medium text-foreground">{s.tags.join(' · ')}</p>}
                <span className="mt-auto pt-4 text-sm font-semibold text-primary group-hover:underline">{s.more} <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* About (merged from the old About page) */}
      <Section id="about" tone="secondary">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Photo src="/images/about.jpg" alt="A team working around a shared table" className="aspect-[4/3]" />
          <div>
            <H2>About BuildSoftTech</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">BuildSoftTech is a Pune-based technology training, research and academic publication support organisation committed to empowering students, researchers, academicians and professionals.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground"><strong className="font-semibold text-foreground">Our mission</strong> is to bridge the gap between academic knowledge and industry requirements through practical software training, structured internships, research development, intellectual property support and academic publishing.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground"><strong className="font-semibold text-foreground">Our vision</strong> is to become a trusted name in India for skill development and ethical research support.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">Our focus is on quality, transparency, innovation and professional guidance.</p>
          </div>
        </div>
        <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {CORE_VALUES.map((v) => (
            <div key={v.title}>
              <dt className="font-display text-lg font-semibold tracking-tight">{v.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{v.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Why us */}
      <Section id="why">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <Photo src="/images/why.jpg" alt="Mentor explaining a point during a session" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[420px]" />
          <div>
            <H2>Why choose BuildSoftTech?</H2>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {WHY_US.map((w) => (
                <li key={w.text} className="flex items-center gap-4 border-b border-border py-4">
                  <Ico name={w.icon} size={24} className="shrink-0 text-accent" />
                  <span className="font-medium leading-snug">{w.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Audience and founder */}
      <Section id="audience" tone="secondary">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <H2>Who we work with</H2>
            <ul className="mt-6 grid gap-3">
              {AUDIENCES.map((a) => (
                <li key={a.text} className="flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3">
                  <Ico name={a.icon} size={20} className="shrink-0 text-accent" />
                  <span className="text-sm font-medium">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <PaperCard className="flex flex-col justify-center p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-primary font-display text-2xl font-semibold text-primary-foreground">SS</span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">Prof. Sandeep Shiravale</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">Founder</p>
              </div>
            </div>
            <blockquote className="mt-6 font-display text-xl leading-relaxed text-foreground">&ldquo;I started BuildSoftTech to give learners and researchers the practical guidance I wished I had: real skills, real projects and honest research mentoring.&rdquo;</blockquote>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">M.E. (Information Technology), Ph.D. research scholar. Assistant Professor since 2012, with 10 years of prior industry experience in networking. CCNA, Palo Alto Networks trainer and Fortinet certified. Research interests: blockchain, additive manufacturing and machine learning.</p>
          </PaperCard>
        </div>
      </Section>

      {/* IJEPA */}
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="hero-grid-bg">
          <Container className="grid items-center gap-8 py-14 md:grid-cols-[auto_1fr_auto]">
            <span className="grid h-16 w-16 place-items-center rounded-xl bg-accent font-display text-lg font-semibold text-accent-foreground">IJEPA</span>
            <div>
              <Eyebrow tone="accent">Our journal</Eyebrow>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Publish in our journal, IJEPA</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85">
                Open-access, peer-reviewed international journal with double-blind review and a DOI for every article. Editorial decisions are made independently of BuildSoftTech services.
              </p>
            </div>
            <ButtonLink href={IJEPA.url} variant="accent">Visit {IJEPA.label} ↗</ButtonLink>
          </Container>
        </div>
      </section>

      {upcoming}

      {reviews.length > 0 && (
        <Section>
          <SectionHead eyebrow="Testimonials" title="What our learners say" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((t, i) => (
              <PaperCard key={`${t.name}-${i}`} as="figure" className="flex flex-col">
                <blockquote className="flex-1 font-display text-lg leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{initials(t.name)}</span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{t.name}</span>
                    {t.role && <span className="block text-xs text-muted-foreground">{t.role}</span>}
                  </span>
                </figcaption>
              </PaperCard>
            ))}
          </div>
        </Section>
      )}

      {achievements.length > 0 && (
        <Section id="achievements" tone="secondary">
          <SectionHead title="Success stories and achievements" />
          <dl className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {achievements.map((a) => (
              <div key={a.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm text-muted-foreground">{a.label}</dt>
                <dd data-count className="font-display text-4xl font-semibold tracking-tight text-primary">{a.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <ConsultCta contact={contact} />
    </div>
  );
};

export default Home;
