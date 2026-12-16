import Section from './Section';

// Every case is anonymous: no client names, and no revenue, headcount or
// location details that could identify a client.
type CaseStudy = {
  client: string;
  title: string;
  description: string;
  figures?: { figure: string; label: string }[];
  work: string[];
  outcome: string;
  people: string;
};

const caseStudies: CaseStudy[] = [
  {
    client: 'Mid-size pharma · commercial team',
    title: 'From readiness assessment to a working forecasting engine',
    description:
      "The commercial team's executives wanted AI, but nothing had moved past experiments.",
    work: [
      'Benchmarked how ready the team was',
      'Ran a leadership workshop to rank the use cases',
      'Wrote a phased roadmap',
      'Designed and shipped the top-ranked system, a market-optimization and demand-forecasting engine that draws on structured and unstructured data',
      'Added a geographic dashboard and automated alerts that surface demand shifts weeks earlier than the usual market signals',
    ],
    outcome:
      'The commercial team now sees demand shifts weeks earlier than the usual market signals show them.',
    people:
      'The leadership team ranked the use cases together, and the engine I built was the one at the top of their list.',
  },
  {
    client: 'Pharma market research firm',
    title: 'Growing a business on an early AI lead',
    description:
      'This firm moved on AI early and already had its own proprietary capability in daily use. The question was how to grow the business on it.',
    work: [
      'A six-week assessment across the leadership team',
      'A prioritized plan for scaling adoption',
      'A sharper go-to-market model for its AI-enabled products',
      "Shared measures tied to the company's own targets",
      'A 30/60/90-day roadmap the CEO could start on right away',
    ],
    outcome:
      'The leadership team has one plan for scaling adoption, measured against the company\'s own targets.',
    people:
      'Staff were already using the tool every day. My part was getting the whole leadership team working from the same plan.',
  },
  {
    client: 'Large maritime logistics company',
    title: 'Executive training and company-wide AI adoption',
    description:
      "Most of this company's people work at sea. Leadership wanted to use AI to stay lean rather than add headcount, and none of them had used it yet.",
    figures: [
      { figure: '165', label: 'shore-based staff onboarded' },
      { figure: '100%', label: 'of the 165 took part voluntarily' },
    ],
    work: [
      'Trained the senior leadership team myself',
      'Ran a workshop to find the high-value use cases',
      'Deployed an enterprise AI platform suited to a security-sensitive industry',
      'Set up governance and the program that drove adoption',
    ],
    outcome:
      'A leadership team that had never used AI now runs a governed, company-wide platform that staff chose to adopt.',
    people: 'I trained the senior team first, and nobody else was required to take part.',
  },
];

export default function CaseStudies() {
  return (
    <Section id="case-studies" title="Recent work">
      <p className="-mt-6 mb-10 font-ui text-web-ui text-slate">A few recent engagements, and what changed for each client.</p>
      <div>
        {caseStudies.map((study) => (
          <article key={study.title} className="border-t-2 border-ink pt-6 pb-14">
            <div className="split">
              <div className="split-main">
                <div className="font-ui text-web-caption text-mute">{study.client}</div>
                <h3 className="mt-2 text-[26px] leading-[1.2] tracking-[-0.015em] text-ink">
                  {study.title}
                </h3>
                <p className="mt-4 text-web-body text-ink">{study.description}</p>

                <h4 className="mt-7 font-ui text-web-caption font-semibold text-ink pb-2 border-b-2 border-ink">
                  What I did
                </h4>
                <ul>
                  {study.work.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 border-b border-rule-hair text-[18px] leading-[1.55] text-slate"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="split-aside">
                {study.figures && (
                  <div className="mb-8">
                    {study.figures.map((f) => (
                      <p key={f.label} className="py-3 border-b border-rule-hair first:pt-0">
                        <span className="block figure text-steel text-[44px] leading-none">
                          {f.figure}
                        </span>
                        <span className="block mt-2 font-ui text-web-ui text-ink">{f.label}</span>
                      </p>
                    ))}
                  </div>
                )}
                <h4 className="font-ui text-web-caption font-semibold text-ink">Outcome</h4>
                <p className="mt-1.5 text-[18px] leading-[1.55] text-ink">{study.outcome}</p>
                <p className="mt-6 text-[18px] leading-[1.55] text-slate">{study.people}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
