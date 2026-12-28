import React from 'react';
import Link from 'next/link';
import { Faq, PageHero, Section } from '../components/ui';
import { FAQS } from '../data/content';

const Faqs = () => (
  <div>
    <PageHero crumbs={[{ label: 'FAQs' }]} eyebrow="FAQs" title="Frequently asked questions" intro="Quick answers about courses, internships, research, patents and books." />
    <Section className="max-w-4xl">
      <div className="space-y-12">
        {FAQS.map((g) => (
          <div key={g.group}>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{g.group}</h2>
            <div className="mt-5"><Faq items={g.items} /></div>
          </div>
        ))}
      </div>
      <p className="mt-12 text-sm text-muted-foreground sm:text-base">
        Still have a question? <Link href="/contact" className="font-semibold text-primary hover:underline">Contact us</Link> and we will reply within 24 hours.
      </p>
    </Section>
  </div>
);

export default Faqs;
