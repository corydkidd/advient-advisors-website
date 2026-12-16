import { BOOKING_URL } from '@/lib/links';
import Portrait from './Portrait';

export default function Hero() {
  return (
    <section id="hero" className="frame pt-14 lg:pt-20">
      <div className="split">
        <div className="split-main">
          <h1 className="font-display font-semibold text-ink text-[40px] leading-[1.12] tracking-[-0.02em] md:text-[52px] lg:text-web-hero">
            The <span className="text-oxblood">human side of AI</span>, from strategy to
            everyday use
          </h1>
          <p className="mt-7 max-w-[34em] text-web-body text-slate">
            I&apos;m an AI scientist by training, with a PhD from MIT, and I&apos;ve spent 25
            years building AI systems and getting people to use them. Now I help leadership
            teams do the same.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Talk with Cory
            </a>
          </div>
        </div>

        {/* Portrait, then four facts as a short ledger */}
        <div className="split-aside lg:pt-3">
          <Portrait />
          <h2 className="mt-8 font-ui text-[15px] font-semibold text-ink py-2.5 border-b-2 border-ink">
            Track record
          </h2>
          <ul className="font-ui text-[15px] leading-snug text-ink">
            <li className="py-3 border-b border-rule-hair">
              PhD in AI from MIT, computer science degree from Georgia Tech
            </li>
            <li className="py-3 border-b border-rule-hair">
              <span className="figure text-steel">16</span> years as founder and CEO of two AI
              companies
            </li>
            <li className="py-3 border-b border-rule-hair">
              AI shipped into hospitals, pharmacies, and pharma companies, including Pfizer
            </li>
            <li className="py-3 border-b border-rule-hair">
              <span className="figure text-steel">3</span> U.S. patents in AI conversation
              systems
            </li>
          </ul>
        </div>
      </div>

      <p className="mt-16 lg:mt-20 pt-8 border-t border-rule-mid font-display font-medium text-ink text-[26px] leading-[1.3] tracking-[-0.015em] md:text-[30px] max-w-[30em]">
        AI sticks when the people using it trust it. Most of my work goes into earning
        that trust.
      </p>
    </section>
  );
}
