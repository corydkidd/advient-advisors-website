'use client';

import { motion } from 'framer-motion';
import Ticks from './Ticks';

// Every case is anonymous: no client names, and no revenue, headcount or location
// details that could identify a client.
// PEOPLE_SIDE_PLACEHOLDER marks cases where the existing text doesn't support a
// people-side line yet; it renders visibly so it can be filled in on the preview.
const PEOPLE_SIDE_PLACEHOLDER = '[Cory: people-side line]';

type CaseStudy = {
  category: string;
  company: string;
  title: string;
  description: string;
  leadResult?: string;
  deliverables: string[];
  outcome: string;
  peopleSide: string;
};

const caseStudies: CaseStudy[] = [
  {
    category: 'PHARMACEUTICAL AI STRATEGY',
    company: 'Mid-Size Pharma — Commercial',
    title: 'From Readiness Assessment to Shipped Forecasting Engine',
    description:
      'A mid-size pharma commercial team had executive appetite for AI but no path from experimentation to production.',
    deliverables: [
      'Benchmarked readiness',
      'Facilitated a leadership workshop to prioritize use cases',
      'Delivered a phased roadmap',
      'Architected and shipped the top-priority system: a market-optimization and demand-forecasting engine integrating structured and unstructured data',
      'Interactive geographic dashboard and automated alerts — surfacing demand shifts weeks earlier than traditional market signals',
    ],
    outcome:
      'Assessment converted into a build engagement, then ongoing operational support.',
    peopleSide:
      'Leaders set the priorities together, so the first system built was the one they ranked highest.',
  },
  {
    category: 'PHARMA AI GO-TO-MARKET',
    company: 'Pharma Market Research',
    title: 'Scaling an Early AI Head Start into Commercial Growth',
    description:
      'A pharma market research firm was an early mover on AI, with a proprietary, differentiated capability in daily use ahead of its peers. The priority was converting that head start into commercial scale.',
    deliverables: [
      'Ran a focused six-week assessment across the leadership team',
      'Delivered a prioritized plan to scale adoption',
      'Sharpened the go-to-market model for its AI-enabled products',
      "Put a shared measurement framework in place tied to the company's own targets",
      'Packaged the work as a 30/60/90-day roadmap the CEO could act on immediately',
    ],
    outcome: 'The CEO extended the work into an ongoing monthly advisory engagement.',
    peopleSide:
      'The capability was already in daily use; the work gave the whole leadership team one plan and one set of measures for taking it further.',
  },
  {
    category: 'MARITIME ENTERPRISE AI',
    company: 'Maritime Shipping Company',
    title: 'Executive Training & Organization-Wide AI Adoption',
    description:
      'A maritime shipping company, with most of its workforce at sea, wanted to stay lean by using AI instead of adding headcount — but no one in leadership had used it.',
    leadResult: '~165 shore-based staff onboarded at 100% voluntary participation',
    deliverables: [
      'Trained the senior leadership team directly',
      'Ran a workshop to surface high-value use cases',
      'Deployed an enterprise-grade AI platform for a security-sensitive industry',
      'Stood up the governance layer and built the adoption engine',
    ],
    outcome:
      'The fixed-fee program converted into an ongoing advisory retainer and a materially expanded mandate the following year.',
    peopleSide:
      'Leaders learned the tools first, and the rollout stayed voluntary: everyone who joined chose to.',
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 lg:py-24 bg-navy">
      <div className="container">
        <motion.div
          className="max-w-3xl mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3.5 mb-5">
            <Ticks />
            <span className="font-util text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Recent work
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-cream leading-[1.08] mb-4">
            Recent Projects
          </h2>
          <p className="font-body text-lg text-cream/80 leading-relaxed">
            Client work, shared anonymously. Each case ends with what helped people take
            up the tools.
          </p>
        </motion.div>

        <div>
          {caseStudies.map((study, index) => {
            const isPlaceholder = study.peopleSide === PEOPLE_SIDE_PLACEHOLDER;
            return (
              <motion.article
                key={study.title}
                className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 lg:gap-10 py-8 border-t border-white/[0.14] last:border-b last:border-white/[0.14]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <div className="font-util text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gold lg:pt-1.5">
                  {study.category}
                </div>

                <div>
                  <h3 className="font-display text-2xl text-cream leading-[1.15] mb-2">
                    {study.title}
                  </h3>
                  <div className="font-util text-[11.5px] font-medium uppercase tracking-[0.1em] text-cream/55 mb-4">
                    {study.company}
                  </div>

                  <p className="font-body text-[1.02rem] text-cream/90 leading-relaxed max-w-[64ch] mb-5">
                    {study.description}
                  </p>

                  {study.leadResult && (
                    <p className="font-display text-xl lg:text-2xl text-gold leading-[1.2] max-w-[40ch] mb-6 pl-4 border-l-2 border-gold">
                      {study.leadResult}
                    </p>
                  )}

                  <div className="mb-5">
                    <h4 className="font-util text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/50 mb-3">
                      Deliverables:
                    </h4>
                    <ul className="space-y-2 max-w-[64ch]">
                      {study.deliverables.map((item, i) => (
                        <li
                          key={i}
                          className="relative pl-5 font-body text-[0.95rem] text-cream/85 leading-relaxed before:content-['→'] before:absolute before:left-0 before:text-gold"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="inline-block font-util text-[13px] font-medium tracking-[0.01em] text-gold before:content-['→_']">
                    {study.outcome}
                  </span>

                  <div className="mt-5 max-w-[64ch]">
                    <h4 className="font-util text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/50 mb-1.5">
                      The people side:
                    </h4>
                    <p
                      className={
                        isPlaceholder
                          ? 'inline-block font-util text-[13px] text-gold border border-dashed border-gold/70 px-2 py-1'
                          : 'font-body italic text-[0.98rem] text-cream/90 leading-relaxed'
                      }
                    >
                      {study.peopleSide}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
