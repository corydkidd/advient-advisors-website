import Section from './Section';

// The six-stage method, matching the "Week six" field guide. Each stage:
// what I do (left) and what the client gets from it (right). Stages are
// grouped by how they're offered.
type Stage = { title: string; body: string; outcome: string };
type Part = { title: string; intro: string; stages: Stage[] };

const parts: Part[] = [
  {
    title: 'The first engagement',
    intro:
      'Assess, Establish, Adopt, and Scale come as one engagement. It opens with the AI Priority Assessment, which I run with your organization over three to five weeks, depending on its size.',
    stages: [
      {
        title: 'Assess',
        body: 'A structured look at where your organization really stands. I interview your leadership team and people throughout the organization.',
        outcome: 'Four to six clearly defined opportunities, each with a first step for the next 90 days.',
      },
      {
        title: 'Establish',
        body: "People need a foundation before they'll trust a tool. I help you select a core AI platform and put it in place, form a governance group, write a short set of policies, and draft a statement of principles with your leadership.",
        outcome: 'A platform, rules, and principles in place before anyone is asked to change how they work.',
      },
      {
        title: 'Adopt',
        body: "AI goes into real work, team by team. I help you name champions in every department, build training around your company's own work, and write a short adoption plan for each tool. Where off-the-shelf tools fall short, I build prototypes or integrations with your team.",
        outcome: 'Teams that use AI every day because it makes their work easier.',
      },
      {
        title: 'Scale',
        body: "I help you roll it out across the organization and hold regular office hours. Adoption is tracked by each team's actual usage, and not by platform logins alone.",
        outcome: 'Use that spreads across the company, with numbers that show where it has taken hold.',
      },
    ],
  },
  {
    title: 'The monthly advisory retainer',
    intro: 'Measure and Sustain make up my monthly advisory retainer.',
    stages: [
      {
        title: 'Measure',
        body: 'I help your leadership agree on a shared definition of success, tied to the numbers your business already reports. You review it every month on a single page.',
        outcome: 'Results you can still measure a year after launch.',
      },
      {
        title: 'Sustain',
        body: 'I help you keep the work going on a steady rhythm, with quarterly priorities, a monthly working review, decisions recorded and shared, and a twelve-month plan your leadership owns. As the tools change, I bring you new opportunities and help your people put them to use.',
        outcome: 'AI that keeps paying off long after launch.',
      },
    ],
  },
];

export default function HowIWork() {
  return (
    <Section id="how-i-work" title="How I work">
      <div className="hidden lg:grid lg:grid-cols-[1.45fr_1fr] font-ui text-web-caption font-semibold text-ink pb-2 border-b-2 border-ink">
        <div>What I do</div>
        <div className="pl-12">What you get</div>
      </div>
      {parts.map((part, p) => (
        <div key={part.title} className={p > 0 ? 'mt-14' : ''}>
          <div
            className={`pt-6 pb-5 ${p === 0 ? 'border-t-2 border-ink lg:border-t-0' : 'border-t-2 border-ink'}`}
          >
            <h3 className="font-ui text-web-ui font-semibold text-ink">{part.title}</h3>
            <p className="mt-1.5 max-w-[40em] font-ui text-web-ui text-slate">{part.intro}</p>
          </div>
          <ol>
            {part.stages.map((stage) => (
              <li key={stage.title} className="split py-6 border-t border-rule-hair">
                <div className="split-main">
                  <h4 className="text-[24px] leading-[1.2] tracking-[-0.015em] text-ink">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-web-body text-slate">{stage.body}</p>
                </div>
                <p className="split-aside lg:pt-9 text-[20px] leading-[1.45] text-ink">
                  {stage.outcome}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </Section>
  );
}
