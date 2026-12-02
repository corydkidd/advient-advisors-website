import Section from './Section';
import { BOOKING_URL } from '@/lib/links';

export default function HowIWork() {
  return (
    <Section id="how-i-work" title="How I work">
      <div className="split">
        <ol className="split-main">
          <li className="border-t-2 border-ink pt-4 pb-8">
            <h3 className="text-[24px] leading-[1.2] tracking-[-0.015em]">Assess</h3>
            <p className="mt-2 text-web-body text-slate">
              I start with a readiness review to find where AI will help most. The AI
              Priority Assessment is available on request.{' '}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link">
                Book a call
              </a>{' '}
              and ask me about it.
            </p>
          </li>
          <li className="border-t border-rule-hair pt-4 pb-8">
            <h3 className="text-[24px] leading-[1.2] tracking-[-0.015em]">Adopt</h3>
            <p className="mt-2 text-web-body text-slate">
              I train your executives first. Then I work with a few internal champions and
              design the rollout around them, so people pick up the tools with some
              confidence.
            </p>
          </li>
          <li className="border-t border-rule-hair pt-4 pb-8">
            <h3 className="text-[24px] leading-[1.2] tracking-[-0.015em]">Build</h3>
            <p className="mt-2 text-web-body text-slate">
              Where a prototype or an integration is needed, I build it with your team.
            </p>
          </li>
          <li className="border-t border-rule-hair pt-4 pb-2">
            <h3 className="text-[24px] leading-[1.2] tracking-[-0.015em]">Stay with it</h3>
            <p className="mt-2 text-web-body text-slate">
              After launch I check in each month and help with whatever is slowing adoption
              down.
            </p>
          </li>
        </ol>
        <div className="split-aside">
          <p className="font-display font-medium text-[24px] leading-[1.35] tracking-[-0.01em] text-ink">
            Most clients work with me on a monthly advisory retainer.
          </p>
        </div>
      </div>
    </Section>
  );
}
