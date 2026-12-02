import Section from './Section';
import { BOOKING_URL } from '@/lib/links';

export default function FinalCTA() {
  return (
    <Section id="talk" title="Already using AI? Let's talk about getting more from it.">
      <div className="split">
        <div className="split-main">
          <p className="text-web-body text-slate max-w-[32em]">
            Most companies I talk to have the tools in place and uneven use across teams. If
            that sounds familiar, book a call and we can work out where to go next.
          </p>
          <div className="mt-8">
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
        <div className="split-aside font-ui text-web-ui text-slate">
          Or email me at{' '}
          <a href="mailto:cory@advientadvisors.com" className="link">
            cory@advientadvisors.com
          </a>
          .
        </div>
      </div>
    </Section>
  );
}
