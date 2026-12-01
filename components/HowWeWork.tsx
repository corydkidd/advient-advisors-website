'use client';

import { motion } from 'framer-motion';
import Ticks from './Ticks';
import { ASSESSMENT_URL } from '@/lib/links';

const steps = [
  {
    title: 'Assess',
    description:
      'The AI Priority Assessment and a readiness review, to find where AI will help most.',
    link: { href: ASSESSMENT_URL, label: 'Take the assessment' },
  },
  {
    title: 'Adopt',
    description:
      'Executive training, internal champions and rollout design, so people take up the tools with confidence.',
  },
  {
    title: 'Build',
    description:
      "Prototypes and integration where they're needed, built alongside your team.",
  },
  {
    title: 'Stay with it',
    description:
      'A monthly advisory retainer that keeps adoption growing after launch.',
  },
];

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="py-20 lg:py-24 bg-cream text-ink">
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
            <span className="font-util text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold-kicker)]">
              Our approach
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-navy leading-[1.08]">
            How We Work
          </h2>
        </motion.div>

        {/* Four steps that read as one path: a shared gold rail with numbered stops */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:border-t lg:border-gold/60">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              className="relative pl-6 border-l border-gold/60 lg:pl-0 lg:border-l-0 lg:pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <span
                className="hidden lg:block absolute -top-[5px] left-0 w-[9px] h-[9px] rounded-full bg-gold"
                aria-hidden="true"
              />
              <div className="font-util text-xs font-semibold tracking-[0.18em] text-[color:var(--gold-kicker)] mb-3">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-2xl lg:text-[1.75rem] text-navy mb-3 leading-[1.1]">
                {step.title}
              </h3>
              <p className="font-body text-base text-ink/80 leading-relaxed">
                {step.description}
              </p>
              {step.link && (
                <a
                  href={step.link.href}
                  className="inline-block mt-4 font-util text-[13px] font-semibold tracking-[0.01em] text-[color:var(--gold-hl)] hover:text-navy transition-colors duration-300 after:content-['_→']"
                >
                  {step.link.label}
                </a>
              )}
            </motion.li>
          ))}
        </ol>

        <motion.p
          className="mt-14 pt-8 border-t border-navy/[0.12] font-body text-lg text-navy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Most clients work with us on a monthly advisory retainer.
        </motion.p>
      </div>
    </section>
  );
}
