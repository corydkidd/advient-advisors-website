import Section from './Section';

// The usual approach set against mine, as a ledger table. Rows are worded
// individually rather than as matched pairs.
const rows = [
  {
    usual: 'Success is judged on launch day.',
    mine: 'I check whether people are still using it three months later.',
  },
  {
    usual: 'One training session, then the consultants leave.',
    mine: 'I train a few people on your team to be the champions others go to.',
  },
  {
    usual: 'AI is run as an IT project.',
    mine: "I plan the rollout around how people's days will change.",
  },
  {
    usual: 'Advice gets handed off for someone else to build.',
    mine: 'When something needs building, I build it with your team.',
  },
];

export default function Differentiation() {
  return (
    <Section id="differentiation" title="Why this works differently">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-ink font-ui text-web-ui text-left">
            <th scope="col" className="font-semibold py-3 pr-8 w-[42%] text-mute">
              The usual approach
            </th>
            <th scope="col" className="font-semibold py-3 text-ink">
              How I do it
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.mine} className="border-b border-rule-hair align-top">
              <td className="py-4 pr-8 text-[18px] leading-[1.55] text-slate">{row.usual}</td>
              <td className="py-4 text-[18px] leading-[1.55] text-ink">{row.mine}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
