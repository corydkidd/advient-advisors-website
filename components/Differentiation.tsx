'use client';

import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import Ticks from './Ticks';

// Each row pairs the usual approach with Advient's, framed around adoption.
const rows = [
  {
    traditional: 'Measure success at launch',
    advient: 'Measure whether people still use it in month three',
  },
  {
    traditional: 'Train once and leave',
    advient: 'Build champions inside your team',
  },
  {
    traditional: 'Treat AI as a technology project',
    advient: 'Treat it as a change in how people work',
  },
  {
    traditional: 'Advise and hand off',
    advient: "Build what's needed, alongside your team",
  },
];

export default function Differentiation() {
  return (
    <section id="differentiation" className="py-20 lg:py-24 bg-cream text-ink">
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
              Why it works
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-navy leading-[1.08]">
            Why This Works Differently
          </h2>
        </motion.div>

        <motion.div
          className="max-w-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Column headings (desktop) */}
          <div className="hidden md:grid grid-cols-2 gap-10 pb-4">
            <h3 className="font-util text-xs font-semibold uppercase tracking-[0.16em] text-ink/40">
              Traditional Consulting
            </h3>
            <div className="flex items-center gap-3.5">
              <Ticks />
              <h3 className="font-util text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                Advient Approach
              </h3>
            </div>
          </div>

          <ul>
            {rows.map((row) => (
              <li
                key={row.advient}
                className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-10 py-6 border-t border-navy/[0.12] last:border-b"
              >
                <p className="relative pl-7 font-body text-base text-ink/45 leading-relaxed">
                  <X className="absolute left-0 top-1 w-4 h-4 text-ink/30" aria-hidden="true" />
                  <span className="md:hidden font-util text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40 block mb-1">
                    Traditional consulting
                  </span>
                  {row.traditional}
                </p>
                <p className="relative pl-7 md:pl-8 md:border-l-2 md:border-gold font-body text-lg text-ink leading-relaxed">
                  <Check className="absolute left-0 md:left-2.5 top-1.5 w-4 h-4 text-gold" aria-hidden="true" />
                  <span className="md:hidden font-util text-[11px] font-semibold uppercase tracking-[0.14em] text-navy block mb-1">
                    Advient approach
                  </span>
                  {row.advient}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
