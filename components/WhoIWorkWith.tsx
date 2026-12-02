import Section from './Section';

export default function WhoIWorkWith() {
  return (
    <Section id="who-i-work-with" title="Who I work with">
      <div className="split">
        <p className="split-main font-display font-medium text-[26px] leading-[1.35] tracking-[-0.015em] text-ink">
          The people leading an AI rollout. Usually that&apos;s a CIO or COO, or a PE
          operating partner and the portfolio companies they oversee.
        </p>
        <p className="split-aside text-web-body text-slate">
          My deepest experience is in pharma, life sciences and healthcare, where trust and
          regulation make adoption hardest.
        </p>
      </div>
    </Section>
  );
}
