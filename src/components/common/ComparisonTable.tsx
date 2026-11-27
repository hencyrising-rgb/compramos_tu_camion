import { CircleCheck } from "lucide-react";

type Props = {
  columns: string[]; // first column = the highlighted one (us)
  rows: { factor: string; values: string[] }[];
};

export default function ComparisonTable({ columns, rows }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-sm">
        <thead>
          <tr>
            <th className="rounded-tl-lg bg-navy p-4 text-white">Factors</th>
            {columns.map((c, i) => (
              <th key={c} className={`p-4 ${i === 0 ? "bg-primary text-white" : "bg-light text-navy"}`}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ factor, values }) => (
            <tr key={factor}>
              <td className="border-b border-border p-4 text-navy">{factor}</td>
              {values.map((v, i) => (
                <td key={v} className={`border-b p-4 ${i === 0 ? "border-white/10 bg-navy text-white" : "border-border"}`}>
                  <span className="flex items-center gap-2">
                    <CircleCheck size={14} className={i === 0 ? "text-primary" : "text-success"} />
                    {v}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
