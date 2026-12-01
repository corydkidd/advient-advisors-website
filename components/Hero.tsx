'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Ticks from './Ticks';
import { ASSESSMENT_URL, BOOKING_URL } from '@/lib/links';

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/10 bg-hero-gradient"
    >
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center py-16 lg:py-24">
          {/* Left Column - Content */}
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="flex items-center gap-3.5 font-util text-xs font-semibold uppercase tracking-[0.22em] text-gold"
              variants={heroVariants}
            >
              <Ticks />
              Advient Advisors
            </motion.div>

            <motion.h1
              className="font-display font-normal text-cream mt-7 leading-[1.04] tracking-[-0.005em] text-[clamp(2.5rem,4.8vw,4.1rem)]"
              variants={heroVariants}
            >
              The <span className="text-gold">human side of AI</span>, from strategy to everyday use
            </motion.h1>

            <motion.p
              className="font-body text-cream/80 max-w-[44ch] mt-6 leading-[1.5] text-[clamp(1.05rem,1.5vw,1.24rem)]"
              variants={heroVariants}
            >
              Advient helps leadership teams bring AI into everyday work in a way their people
              embrace, drawing on two decades of research into how people come to trust and
              rely on machines.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3.5 mt-9"
              variants={heroVariants}
            >
              <a
                href={ASSESSMENT_URL}
                className="inline-flex items-center justify-center px-7 py-4 bg-gold text-navy-deep font-util font-semibold text-sm tracking-[0.01em] rounded-sm transition-all duration-300 hover:bg-gold-soft hover:-translate-y-0.5"
              >
                Take the AI Priority Assessment
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-4 bg-transparent text-cream font-util font-semibold text-sm tracking-[0.01em] border border-white/20 rounded-sm transition-all duration-300 hover:border-cream"
              >
                Talk with Cory
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Portrait */}
          <motion.div
            className="hero-image order-first lg:order-last"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          >
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:ml-auto">
              {/* Frame with gold corner brackets */}
              <div className="relative p-2.5 border border-white/[0.12] rounded-[3px] bg-gradient-to-br from-white/[0.04] to-transparent">
                <Image
                  src="/images/cory-kidd-headshot.jpg"
                  alt="Dr. Cory Kidd"
                  width={500}
                  height={625}
                  className="w-full h-auto rounded-sm object-cover"
                  priority
                />

                {/* Gold corner brackets */}
                <div className="absolute -top-px -left-px w-6 h-6 border-t-[1.5px] border-l-[1.5px] border-gold" />
                <div className="absolute -bottom-px -right-px w-6 h-6 border-b-[1.5px] border-r-[1.5px] border-gold" />

                {/* Navy name plate */}
                <div className="absolute left-5 bottom-5 bg-navy-deep/85 backdrop-blur-[3px] border-l-2 border-gold px-[18px] py-3">
                  <div className="font-display text-lg text-cream leading-none">
                    Dr. Cory Kidd
                  </div>
                  <div className="font-util text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold mt-1.5">
                    Founder &amp; CEO
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
