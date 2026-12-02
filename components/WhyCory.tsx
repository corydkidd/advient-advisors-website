'use client';

import { motion } from 'framer-motion';
import Ticks from './Ticks';

// Existing Catalia Health material, moved here from the case studies.
// Pfizer is named; other customers weren't public and stay unnamed.
const catalia = [
  'Social robots plus an AI conversation engine for patient engagement (2014–2024)',
  'Deployed by pharmaceutical leaders, including Pfizer, and integrated with major pharmacy chains',
  '3 US patents in AI conversation systems',
  'Secured $10M+ in VC/PE funding',
  'Full product lifecycle: R&D → clinical validation → commercial deployment',
];

export default function WhyCory() {
  return (
    <section id="why-cory" className="py-20 lg:py-24 bg-cream text-ink">
      <div className="container">
        <div className="max-w-[880px]">
          <motion.div
            className="flex items-center gap-3.5 mb-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Ticks />
            <span className="font-util text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold-kicker)]">
              Why Cory
            </span>
          </motion.div>

          <motion.p
            className="font-body font-normal text-ink leading-[1.42] text-[clamp(1.35rem,2.5vw,1.92rem)]"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Before AI was a boardroom topic, I spent{' '}
            <span className="italic font-medium text-[color:var(--gold-hl)]">
              25 years studying how people come to trust and rely on machines
            </span>
            .
          </motion.p>

          <motion.ul
            className="mt-10 space-y-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            <li className="relative pl-12 font-body text-lg text-ink/85 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.85em] before:w-7 before:h-px before:bg-gold">
              A PhD from the MIT Media Lab in human-robot interaction, and about 7,400
              research citations.
            </li>
            <li className="relative pl-12 font-body text-lg text-ink/85 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.85em] before:w-7 before:h-px before:bg-gold">
              Founder of Catalia Health, whose Mabu robot helped patients manage their care
              at home.
              <ul className="mt-4 space-y-1.5">
                {catalia.map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 font-util text-[14px] tracking-[0.01em] text-ink/65 leading-relaxed before:content-['→'] before:absolute before:left-0 before:text-[color:var(--gold-kicker)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
            <li className="relative pl-12 font-body text-lg text-ink/85 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.85em] before:w-7 before:h-px before:bg-gold">
              One finding from that research: people trusted a physical robot more than the
              same robot shown on a screen.
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
