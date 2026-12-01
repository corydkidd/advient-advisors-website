'use client';

import { motion } from 'framer-motion';
import Ticks from './Ticks';

export default function WhoWeWorkWith() {
  return (
    <section
      id="who-we-work-with"
      className="py-20 lg:py-24 bg-navy-deep border-t border-white/10"
    >
      <div className="container">
        <motion.div
          className="max-w-[880px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3.5 mb-7">
            <Ticks />
            <span className="font-util text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Who we work with
            </span>
          </div>
          <p className="font-display text-cream leading-[1.15] text-[clamp(1.7rem,3.2vw,2.6rem)]">
            Leadership teams rolling out AI: CIOs, COOs, and PE operating partners and their
            portfolio companies.
          </p>
          <p className="mt-7 pt-7 border-t-2 border-gold max-w-[64ch] font-body text-lg text-cream/80 leading-relaxed">
            Deepest experience in pharma, life sciences and healthcare, where trust and
            regulation make adoption hardest.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
