import LedgerTable from './LedgerTable';
import { BOOKING_URL } from '@/lib/links';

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
            I help leadership teams bring AI into everyday work in a form their people want
            to use, drawing on 25 years of research into how people come to trust machines.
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

        {/* Where a photo would go, a ledger of real figures goes instead. */}
        <div className="split-aside lg:pt-3">
          <LedgerTable
            head="Background"
            figureHead="Figure"
            rows={[
              { label: 'Years studying how people trust machines', figure: '25' },
              { label: 'Research citations, approximate', figure: '7,400' },
              { label: 'US patents in AI conversation systems', figure: '3' },
              { label: 'Funding raised at Catalia Health', figure: '$10M+' },
            ]}
            note="Ph.D., MIT Media Lab, in human-robot interaction."
          />
        </div>
      </div>

      <p className="mt-16 lg:mt-20 pt-8 border-t border-rule-mid font-display font-medium text-ink text-[26px] leading-[1.3] tracking-[-0.015em] md:text-[30px] max-w-[30em]">
        AI sticks when the people using it trust it. Most of my work goes into earning
        that trust.
      </p>
    </section>
  );
}
