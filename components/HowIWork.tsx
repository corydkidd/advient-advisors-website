import Section from './Section';
import { BOOKING_URL } from '@/lib/links';

// Each step: what I do (left) and what the client gets from it (right).
const steps: { title: string; body: React.ReactNode; outcome: string }[] = [
  {
    title: 'Assess',
    body: (
      <>
        I start with a readiness review to find where AI will help most. The AI Priority
        Assessment is available on request.{' '}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link">
          Book a call
        </a>{' '}
        and ask me about it.
      </>
    ),
    outcome: 'A short list of where AI will help your business most, and what it will take.',
  },
  {
    title: 'Adopt',
    body: 'I train your executives first. Then I work with a few internal champions and design the rollout around them, so people pick up the tools with some confidence.',
    outcome: 'Teams that use AI every day because it makes their work easier.',
  },
  {
    title: 'Build',
    body: 'Where a prototype or an integration is needed, I build it with your team.',
    outcome: 'Working systems where off-the-shelf tools fall short.',
  },
  {
    title: 'Stay with it',
    body: 'I stay in the work with your leadership team, bringing you new opportunities as the tools change and helping your people put them to use. The result is AI that keeps paying off long after launch.',
    outcome: 'Results you can still measure a year after launch.',
  },
];

export default function HowIWork() {
  return (
    <Section id="how-i-work" title="How I work">
      <div className="hidden lg:grid lg:grid-cols-[1.45fr_1fr] font-ui text-web-caption font-semibold text-ink pb-2 border-b-2 border-ink">
        <div>What I do</div>
        <div className="pl-12">What you get</div>
      </div>
      <ol>
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`split py-6 ${i === 0 ? 'border-t-2 border-ink lg:border-t-0' : 'border-t border-rule-hair'}`}
          >
            <div className="split-main">
              <h3 className="text-[24px] leading-[1.2] tracking-[-0.015em]">{step.title}</h3>
              <p className="mt-2 text-web-body text-slate">{step.body}</p>
            </div>
            <p className="split-aside lg:pt-9 text-[20px] leading-[1.45] text-ink">
              {step.outcome}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
