import React from 'react';
import Image from 'next/image';
import HeroNet from './HeroNet';
import Link from 'next/link';
import {
  Award, BarChart3, Blocks, BookMarked, BookOpen, Brain, Briefcase, Building2, CalendarDays, Check, ChevronDown, Clock, Cloud, Code2,
  Database, FileSearch, FlaskConical, Globe, GraduationCap, Heart, Infinity as InfinityIcon, Laptop, Lightbulb, Lock, Mail,
  MapPin, Monitor, PenLine, Phone, Presentation, School, ShieldCheck, Sparkles, Target, Terminal, Users, Zap,
} from 'lucide-react';
import { cn, safeUrl } from '../lib/utils';

// Shared building blocks for the public pages, in the editorial style of the Lovable design.

const ICONS = {
  award: Award, chart: BarChart3, blocks: Blocks, bookmark: BookMarked, book: BookOpen, brain: Brain, briefcase: Briefcase,
  building: Building2, calendar: CalendarDays, check: Check, cloud: Cloud, code: Code2, database: Database, search: FileSearch,
  flask: FlaskConical, globe: Globe, cap: GraduationCap, heart: Heart, infinity: InfinityIcon, laptop: Laptop, bulb: Lightbulb,
  lock: Lock, mail: Mail, pin: MapPin, monitor: Monitor, pen: PenLine, phone: Phone, presentation: Presentation,
  school: School, shield: ShieldCheck, sparkles: Sparkles, target: Target, terminal: Terminal, clock: Clock,
  users: Users, zap: Zap,
};

export const Ico = ({ name, size = 22, className }) => {
  const C = ICONS[name] || Sparkles;
  return <C width={size} height={size} strokeWidth={1.9} className={className} aria-hidden="true" />;
};

// The client's logo (Dec 2026), redrawn as a vector: code, research and idea tiles, cropped
// tight. Same drawing as public/logo-mark.svg and src/app/icon.svg. onDark lightens the two
// navy tiles so they stay visible on navy backgrounds.
export const LogoMark = ({ className = 'logo-mark', onDark }) => {
  const ink = onDark ? '#ffffff' : '#13243c';
  const navy = onDark ? '#a9c3ec' : '#1b3258';
  const glyph = onDark ? '#13243c' : '#ffffff';
  return (
  <svg className={className} viewBox="46 37 1166 1165" aria-hidden="true">
    <rect x="354" y="37" width="549" height="549" rx="88" fill="#e49b2b" />
    <path d="M540 239 466 313l73 73M717 239l74 74-74 73M662 202 594 422" fill="none" stroke="#fff" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="46" y="653" width="549" height="549" rx="88" fill={ink} />
    <g fill={glyph}>
      <path d="m350 755 91 88-39 37-87-85z" />
      <path d="m310 814 73 70-10 27c-45 5-75 40-75 82l3 14c-50 12-95 28-140 49l89-98a25 25 0 1 0-15-14l-88 97c10-55 32-115 54-172 45-15 75-32 109-55z" />
      <path fill="none" stroke={glyph} strokeWidth="19" d="M439 993a57 57 0 1 1-114 0 57 57 0 0 1 114 0z" />
      <path fill="none" stroke={glyph} strokeWidth="32" strokeLinecap="round" d="m441 1053 37 39" />
      <path fill="none" stroke={glyph} strokeWidth="20" d="m422 1035 18 18" />
    </g>
    <rect x="663" y="653" width="549" height="549" rx="88" fill={navy} />
    <g fill={glyph}>
      <path d="M937 818c-51 0-91 41-91 91 0 50 40 68 47 122h88c7-54 48-72 48-122 0-50-41-91-92-91z" />
      <rect x="892" y="1043" width="89" height="20" rx="9" />
      <path d="M900 1072h73c12 0 10 16-4 20-6 14-17 21-32 21s-26-7-32-21c-14-4-17-20-5-20z" />
      <path fill="none" stroke={glyph} strokeWidth="18" strokeLinecap="round" d="M937 750v35M823 798l25 26M1051 798l-25 26M776 910h37M1060 910h37M848 996l-25 25M1026 996l25 25" />
      <path fill="none" stroke={navy} strokeWidth="13" strokeLinecap="round" d="M879 908c0-34 24-58 56-58" />
    </g>
  </svg>
  );
};

export const Logo = ({ href = '/', sub = 'Software Training · Research · Innovation', onDark }) => (
  <Link className={cn('logo', onDark && 'on-dark')} href={href} aria-label="BuildSoftTech home">
    <LogoMark onDark={onDark} />
    <span>
      <span className="logo-text">Build<span className="s">Soft</span><span className="t">Tech</span></span>
      {sub && <span className="logo-sub">{sub}</span>}
    </span>
  </Link>
);

// Square icon tile in the editorial style (saffron on cream).
export const IconTile = ({ name, className }) => (
  <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary text-accent', className)}><Ico name={name} /></span>
);

// Plan / package price. An empty fee shows "Fee on request" rather than a made-up number.
export const Amount = ({ fee, suffix }) => (
  String(fee || '').trim()
    ? <p className="font-display text-3xl font-semibold tracking-tight text-primary">{fee} {suffix && <span className="font-sans text-sm font-medium text-muted-foreground">{suffix}</span>}</p>
    : <p className="font-display text-xl font-semibold text-primary">Fee on request</p>
);

export const waLink = (number, text) => {
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};

export const Container = ({ className, children }) => (
  <div className={cn('mx-auto max-w-7xl px-4 sm:px-6', className)}>{children}</div>
);

export const Eyebrow = ({ children, tone = 'muted', className }) => (
  <p className={cn('text-xs font-semibold uppercase tracking-[0.18em]', tone === 'accent' ? 'text-accent' : 'text-muted-foreground', className)}>
    {children}
  </p>
);

export const H2 = ({ children, className, id }) => (
  <h2 id={id} className={cn('font-display text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-tight', className)}>{children}</h2>
);

export const H3 = ({ children, className }) => (
  <h3 className={cn('font-display text-xl font-semibold tracking-tight text-foreground', className)}>{children}</h3>
);

const isExternal = (href = '') => /^(https?:|mailto:|tel:)/.test(href);

// variant: accent | primary | outline-light (on navy) | outline
export const ButtonLink = ({ href, children, variant = 'primary', className, newTab }) => {
  const cls = cn(
    'inline-flex items-center justify-center gap-1.5 rounded-md px-5 py-2.5 text-sm font-semibold transition hover:opacity-90',
    variant === 'accent' && 'bg-accent text-accent-foreground',
    variant === 'primary' && 'bg-primary text-primary-foreground',
    variant === 'outline-light' && 'border border-primary-foreground/30 hover:border-accent hover:bg-accent hover:text-accent-foreground hover:opacity-100',
    variant === 'outline' && 'border border-border bg-card text-foreground hover:bg-secondary hover:opacity-100',
    className,
  );
  if (isExternal(href)) {
    const ext = href.startsWith('http');
    return <a href={href} className={cls} target={ext || newTab ? '_blank' : undefined} rel={ext ? 'noreferrer' : undefined}>{children}</a>;
  }
  return <Link href={href} className={cls}>{children}</Link>;
};

export const TextLink = ({ href, children, className }) =>
  isExternal(href)
    ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cn('text-primary hover:underline', className)}>{children}</a>
    : <Link href={href} className={cn('text-primary hover:underline', className)}>{children}</Link>;

// Photo that fills its rounded frame. className sets the shape, e.g. aspect-[4/3].
export const Photo = ({ src, alt = '', className, sizes = '(min-width: 1200px) 560px, (min-width: 1024px) 50vw, 100vw', priority }) => (
  <div className={cn('relative overflow-hidden rounded-xl bg-secondary', className)}>
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
  </div>
);

// Hero photo on the right: thin saffron outline behind.
export const HeroPhoto = ({ src, alt }) => (
  <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
    <div className="relative">
      <span aria-hidden="true" className="absolute -right-3 -top-3 hidden h-full w-full rounded-2xl border border-accent/70 sm:block" />
      <Photo src={src} alt={alt} priority className="aspect-[4/3] rounded-2xl shadow-2xl" />
    </div>
  </div>
);

// Navy hero with the faint grid, used at the top of every inner page. image = { src, alt }.
export const PageHero = ({ eyebrow, title, intro, actions, children, crumbs, image }) => (
  <section className="relative overflow-hidden border-b border-border bg-primary text-primary-foreground">
    <HeroNet variant="page" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent" />
    <div className="hero-grid-bg relative">
      <Container className={cn('py-16 lg:py-20', image && 'grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14')}>
        <div>
        {crumbs && (
          <p className="mb-4 text-xs opacity-60">
            <Link href="/" className="hover:underline">Home</Link>
            {crumbs.map((c) => <React.Fragment key={c.label}> / {c.href ? <Link href={c.href} className="hover:underline">{c.label}</Link> : c.label}</React.Fragment>)}
          </p>
        )}
        {eyebrow && <div><Eyebrow tone="accent">{eyebrow}</Eyebrow></div>}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-[3.3rem]">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-95">{intro}</p>}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        {children}
        </div>
        {image && <HeroPhoto {...image} />}
      </Container>
    </div>
  </section>
);

export const Section = ({ children, className, id, tone }) => (
  <section id={id} className={cn(tone === 'secondary' && 'border-y border-border bg-secondary', 'scroll-mt-24')}>
    <Container className={cn('py-16 lg:py-20', className)}>{children}</Container>
  </section>
);

export const SectionHead = ({ eyebrow, title, text, id }) => (
  <div className="max-w-4xl">
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <H2 id={id} className={eyebrow ? 'mt-2' : ''}>{title}</H2>
    {text && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{text}</p>}
  </div>
);

export const PaperCard = ({ children, className, as: As = 'div', ...rest }) => (
  <As className={cn('paper-card rounded-xl p-6', className)} {...rest}>{children}</As>
);

export const Panel = ({ children, className }) => (
  <div className={cn('rounded-xl border border-border bg-secondary p-8', className)}>{children}</div>
);

export const Pill = ({ children, className }) => (
  <span className={cn('inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground', className)}>{children}</span>
);

export const CheckList = ({ items, cols = 1, className }) => (
  <ul className={cn('grid gap-2.5', cols === 2 && 'sm:grid-cols-2', cols === 3 && 'sm:grid-cols-2 lg:grid-cols-3', className)}>
    {items.filter((t) => String(t || '').trim()).map((t, i) => (
      <li key={`${i}-${t}`} className="flex items-start gap-2.5 text-base leading-relaxed text-foreground">
        <Check className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

export const DotList = ({ items, className }) => (
  <ul className={cn('space-y-2 text-sm text-muted-foreground', className)}>
    {items.map((t) => <li key={t}>• {t}</li>)}
  </ul>
);

export const Chips = ({ items }) => (
  <ul className="flex flex-wrap gap-2.5">
    {items.map((t) => <li key={t} className="rounded-lg border border-border bg-card px-4 py-2.5 text-base font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">{t}</li>)}
  </ul>
);

// Numbered step cards (01, 02 …) in the Lovable style.
export const StepCards = ({ items, cols = 4, pad = true }) => (
  <div className={cn('grid gap-5 sm:grid-cols-2', cols === 4 && 'lg:grid-cols-4', cols === 3 && 'lg:grid-cols-3')}>
    {items.map((it, i) => {
      const s = Array.isArray(it) ? { title: it[0], text: it[1] } : typeof it === 'string' ? { title: it } : it;
      return (
      <PaperCard key={s.title}>
        <span className="font-display text-2xl font-semibold text-accent">{pad ? String(i + 1).padStart(2, '0') : i + 1}</span>
        {s.label && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</p>}
        <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">{s.title}</h3>
        {s.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>}
      </PaperCard>
      );
    })}
  </div>
);

// Vertical timeline (internship phases, workflow).
export const Timeline = ({ items }) => (
  <ol className="relative space-y-6 border-l border-border pl-8">
    {items.map((it, i) => {
      const s = Array.isArray(it) ? { title: it[0], text: it[1] } : typeof it === 'string' ? { title: it } : it;
      return (
      <li key={s.title} className="relative">
        <span className="absolute -left-[45px] grid h-7 w-7 place-items-center rounded-full bg-primary font-display text-xs font-semibold text-primary-foreground">{i + 1}</span>
        {s.label && <p className="text-xs font-semibold uppercase tracking-wider text-accent">{s.label}</p>}
        <h3 className="font-display text-lg font-semibold tracking-tight">{s.title}</h3>
        {s.text && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>}
      </li>
      );
    })}
  </ol>
);

export const FeatureCards = ({ items, cols = 3 }) => (
  <div className={cn('grid gap-5 sm:grid-cols-2', cols === 3 && 'lg:grid-cols-3')}>
    {items.map((f) => (
      <PaperCard key={f.title}>
        <h3 className="font-display text-lg font-semibold tracking-tight">{f.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
      </PaperCard>
    ))}
  </div>
);

export const Faq = ({ items }) => (
  <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
    {items.map((it) => {
      const q = Array.isArray(it) ? { q: it[0], a: it[1] } : it;
      return (
      <details key={q.q} className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
          {q.q}
          <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{q.a}</p>
      </details>
      );
    })}
  </div>
);

// Closing call to action: a navy band.
export const CtaBand = ({ title, text, actions }) => (
  <section className="bg-primary text-primary-foreground">
    <div className="hero-grid-bg">
      <Container className="flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight">{title}</h2>
          {text && <p className="mt-3 text-sm leading-relaxed opacity-95 sm:text-base">{text}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </Container>
    </div>
  </section>
);

// Plain bordered notice for disclaimers and notes.
export const Note = ({ children, tone = 'default', className }) => (
  <div className={cn('note rounded-lg border px-5 py-4 text-sm leading-relaxed', tone === 'warn' ? 'border-accent/40 bg-accent/10 text-foreground' : 'border-border bg-card text-muted-foreground', className)}>
    {children}
  </div>
);

// Simple data table in the paper style.
// `empty` is shown under the headings while there are no rows.
export const Table = ({ head, rows, empty, minWidth = 640 }) => (
  <div className="paper-card overflow-x-auto rounded-xl">
    <table className="w-full border-collapse text-sm" style={{ minWidth }}>
      <thead>
        <tr className="bg-secondary text-left text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
          {head.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {rows.map((r, i) => <tr key={i} className="align-top">{r.map((c, j) => <td key={j} className="px-4 py-3">{c}</td>)}</tr>)}
        {rows.length === 0 && empty && <tr><td colSpan={head.length} className="px-4 py-6"><div className="no-justify sticky left-4 w-fit max-w-[calc(100vw-4rem)] text-base leading-relaxed text-muted-foreground">{empty}</div></td></tr>}
      </tbody>
    </table>
  </div>
);

// Standard closing band: free consultation + WhatsApp (when set in admin) or phone.
export const ConsultCta = ({ contact, title = 'Take the next step towards your career and research goals!', text = 'Talk to us about training, internships, research, patents or books. The first consultation is free.' }) => {
  const wa = waLink(contact?.whatsapp);
  return (
    <CtaBand
      title={title}
      text={text}
      actions={(
        <>
          <ButtonLink href="/contact" variant="accent">Book free consultation</ButtonLink>
          {wa
            ? <ButtonLink href={wa} variant="outline-light">WhatsApp us</ButtonLink>
            : contact?.phoneLink && <ButtonLink href={`tel:${contact.phoneLink}`} variant="outline-light">Call {contact.phoneDisplay}</ButtonLink>}
        </>
      )}
    />
  );
};

// Colourful course card (client request): coloured header with icon and duration.
export const CourseCard = ({ course, color, icon, href, photo }) => {
  const tags = (course.tags || []).map((t) => String(t).trim()).filter(Boolean);
  const fee = String(course.fee || '').trim();
  return (
    <article className="course-card" style={{ '--c': color }}>
      {photo && <Photo src={photo} sizes="(min-width: 1200px) 370px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-video rounded-none" />}
      <div className="course-top">
        <div className="row"><Ico name={icon} size={26} />{course.duration && <span className="meta">{course.duration}</span>}</div>
        <h3>{course.title}</h3>
      </div>
      <div className="course-body">
        {course.summary && <p>{course.summary}</p>}
        {tags.length > 0 && <div className="course-tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>}
        {(course.admission || safeUrl(course.syllabusUrl)) && (
          <p className="flex flex-wrap justify-between gap-2">
            {course.admission && <span>{course.admission}</span>}
            {safeUrl(course.syllabusUrl) && <a href={safeUrl(course.syllabusUrl)} target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-2">Download syllabus</a>}
          </p>
        )}
        <div className="course-foot">
          {fee ? <span className="price">{fee}</span> : <span className="price muted">Fee on request</span>}
          <Link href={href} aria-label={`Enrol in ${course.title}`}>Enrol now</Link>
        </div>
      </div>
    </article>
  );
};

export const StatusBadge = ({ sold, openLabel = 'Available', soldLabel = 'Sold' }) => (
  <span className={cn('inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider', sold ? 'bg-secondary text-muted-foreground' : 'bg-accent text-accent-foreground')}>
    {sold ? soldLabel : openLabel}
  </span>
);
