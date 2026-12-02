// Ledger table from the Advient 2026 system: Public Sans text, DM Mono figures
// right-aligned, a 2px head rule and 1px hairline rows. No boxes, no fills.
type Row = { label: string; figure: string };

export default function LedgerTable({
  head,
  figureHead,
  rows,
  note,
}: {
  head: string;
  figureHead: string;
  rows: Row[];
  note?: string;
}) {
  return (
    <div>
      <table className="w-full border-collapse font-ui text-[15px] text-ink">
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className="text-left font-semibold py-2.5">
              {head}
            </th>
            <th scope="col" className="text-right font-semibold py-2.5 pl-6">
              {figureHead}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-rule-hair">
              <td className="py-2.5 pr-4 leading-snug">{row.label}</td>
              <td className="py-2.5 pl-6 text-right figure text-steel whitespace-nowrap">
                {row.figure}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <p className="pt-3.5 font-body text-[13px] leading-[1.55] text-slate">{note}</p>
      )}
    </div>
  );
}
