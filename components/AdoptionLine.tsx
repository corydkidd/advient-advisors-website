'use client';

import { motion } from 'framer-motion';

// One line under the hero: what changes when people embrace AI.
export default function AdoptionLine() {
  return (
    <section
      id="adoption"
      className="bg-navy-deep py-14 lg:py-16 border-b border-white/10"
    >
      <div className="container">
        <motion.p
          className="max-w-[880px] flex items-baseline gap-4 font-body text-cream leading-[1.42] text-[clamp(1.2rem,2.1vw,1.6rem)] before:content-[''] before:w-9 before:h-px before:bg-gold before:self-center before:shrink-0"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          When people trust the tools, AI stops being a pilot and becomes part of how the
          work gets done.
        </motion.p>
      </div>
    </section>
  );
}
