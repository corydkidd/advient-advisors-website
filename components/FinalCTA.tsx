import Section from './Section';
import { BOOKING_URL } from '@/lib/links';

export default function FinalCTA() {
  return (
    <Section id="talk" title="If you're planning an AI rollout, I'd like to hear about it">
      <div className="split">
        <div className="split-main">
          <p className="text-web-body text-slate max-w-[32em]">
            The first call is 30 minutes and there&apos;s no obligation. Tell me what
            you&apos;re working on and I&apos;ll tell you whether I can help.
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
