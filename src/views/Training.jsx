import React from 'react';
import DemoLectures from '../components/DemoLectures';
import EnquiryForm from '../components/EnquiryForm';
import { ButtonLink, CheckList, Chips, CourseCard, H2, Ico, PageHero, Section, SectionHead } from '../components/ui';
import { COLORS, COURSES, ELIGIBLE, TRAINING_INCLUDES, TRAINING_MODES, coursePhoto } from '../data/content';

const Training = ({ settings, batches, course }) => {
  const courses = settings.courses.filter((c) => String(c.title || '').trim());
  const lectures = settings.demoLectures.filter((l) => String(l.title || '').trim());
  return (
    <div>
      <PageHero
        crumbs={[{ label: 'Training' }]}
        title="Industry-Oriented Software Training Programs"
        intro="Professional, job-oriented software training for undergraduate and postgraduate students, fresh graduates and working professionals."
        actions={<><ButtonLink href="#courses" variant="accent">See all courses</ButtonLink>{lectures.length > 0 && <ButtonLink href="#demo" variant="outline-light">Watch free demo lectures</ButtonLink>}</>}
        image={{ src: '/images/training.jpg', alt: 'Mentor helping a student with code on a laptop' }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <H2>Practical from the first class</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Our training programs focus on practical implementation, industry-relevant tools, real-world projects and interview preparation to help learners develop the technical skills required to enter the IT industry.</p>
            <h3 className="mb-3 mt-8 font-display text-lg font-semibold tracking-tight">Who can join</h3>
            <Chips items={ELIGIBLE} />
          </div>
          <div>
            <H2>Training modes</H2>
            <ul className="mt-4">
              {TRAINING_MODES.map((m) => (
                <li key={m.title} className="flex items-center gap-4 border-b border-border py-3.5">
                  <Ico name={m.icon} className="shrink-0 text-accent" />
                  <span className="font-semibold">{m.title}</span>
                  <span className="ml-auto text-right text-sm text-muted-foreground">{m.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="courses" tone="secondary">
        <SectionHead title="Courses" text="Choose a course to register. Instalment options are available on most courses." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <CourseCard
              key={`${c.title}-${i}`}
              course={c}
              color={COLORS[i % COLORS.length]}
              icon={c.icon || COURSES[i]?.icon || 'code'}
              photo={coursePhoto(c.title)}
              href={`/training?course=${encodeURIComponent(c.title)}#enquiry`}
            />
          ))}
          <div className="flex flex-col justify-center rounded-xl border border-border bg-card p-8 sm:col-span-1 lg:[&:nth-child(3n+2)]:col-span-2">
            <h3 className="font-display text-2xl font-semibold tracking-tight">Not sure which course fits you?</h3>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">Tell us your background and goal. We will suggest a course and arrange a free demo class.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/contact?service=Training">Help me choose</ButtonLink>
              {settings.contact.phoneLink && <ButtonLink href={`tel:${settings.contact.phoneLink}`} variant="outline">Call {settings.contact.phoneDisplay}</ButtonLink>}
            </div>
          </div>
        </div>
      </Section>

      {batches}

      <section id="includes" className="scroll-mt-24 bg-primary text-primary-foreground">
        <div className="hero-grid-bg">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-14 lg:py-20">
            <div>
              <H2>Our training includes</H2>
              <p className="mt-6 font-display text-xl leading-relaxed text-accent">We don&rsquo;t just teach software. We prepare students to apply their skills in real-world IT environments.</p>
            </div>
            <ol className="grid gap-x-8 sm:grid-cols-2">
              {TRAINING_INCLUDES.map((t, i) => (
                <li key={t} className="flex gap-4 border-b border-primary-foreground/15 py-3.5 text-sm leading-relaxed">
                  <span className="w-6 shrink-0 font-display text-base font-semibold text-accent">{i + 1}</span>{t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {lectures.length > 0 && (
        <Section id="demo" tone="secondary">
          <SectionHead title="Watch free demo lectures before enrolling" text="See how we teach, then decide. Pick a course to view its sample lectures." />
          <DemoLectures lectures={lectures} />
        </Section>
      )}

      <Section id="enquiry">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <H2>Course enquiry and registration</H2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Tell us what you want to learn. A counsellor will call you with batch dates and fees.</p>
            <div className="mt-6"><CheckList items={['No payment needed to register', 'Ask for a live demo class', 'Weekday, weekend and fast-track batches']} /></div>
          </div>
          <EnquiryForm key={course || 'none'} variant="demo" options={courses.map((c) => c.title)} defaults={{ topic: course }} />
        </div>
      </Section>
    </div>
  );
};

export default Training;
