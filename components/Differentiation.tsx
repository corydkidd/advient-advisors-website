import Section from './Section';

// The usual approach set against mine, as a ledger table. Rows are worded
// individually rather than as matched pairs.
const rows = [
  {
    usual: 'Adoption is left to sort itself out after go-live.',
    mine: "I plan for adoption from the start, with the people who'll use it helping shape it.",
  },
  {
    usual: 'A round of training sessions, then the consultants move on.',
    mine: 'I work hands-on with your teams over months and build internal champions who keep it going.',
  },
  {
    usual: 'AI is run as an IT project.',
    mine: 'I treat it as a change in how the business works, led by the business, with IT as a partner.',
  },
  {
    usual: 'Advise, hand over a deck and leave.',
    mine: "Build what's needed, with or for your team.",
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
