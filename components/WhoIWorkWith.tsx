import Section from './Section';

export default function WhoIWorkWith() {
  return (
    <Section id="who-i-work-with" title="Who I work with">
      <div className="split">
        <p className="split-main font-display font-medium text-[26px] leading-[1.35] tracking-[-0.015em] text-ink">
          Usually the CEO or the board, sometimes the CIO or COO, and PE operating partners
          and their portfolio companies.
        </p>
        <p className="split-aside text-web-body text-slate">
          Deepest experience in pharma, life sciences, healthcare and other regulated
          industries, where trust and regulation make adoption hardest.
        </p>
      </div>
    </Section>
  );
}
