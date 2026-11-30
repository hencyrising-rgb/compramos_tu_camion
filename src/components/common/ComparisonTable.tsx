
import { CircleCheck } from "lucide-react";

type Props = {
  columns: string[];
  rows: { factor: string; values: string[] }[];
};

export default function ComparisonTable({ columns, rows }: Props) {
  return (
    <div className="rounded-[16px] border border-[#E7E7E8] bg-white p-5">
      <div
        className="overflow-x-auto overflow-y-hidden overscroll-x-contain xl:overflow-visible"
        role="region"
        aria-label="Truck comparison table"
        tabIndex={0}
      >
        <div className="grid min-w-[1050px] grid-cols-[1fr_1.06fr_1fr_1fr] gap-[30px]">
          {/* Factors column */}
          <div className="overflow-hidden rounded-[14px] border border-navy">
            <div className="flex h-[60px] items-center justify-center rounded-t-[12px] bg-navy px-4 text-[20px] font-semibold text-white">
              Factors
            </div>

            {rows.map(({ factor }) => (
              <div
                key={factor}
                className="flex min-h-[68px] items-center border-b border-[#E7E7E8] px-[14px] text-[16px] text-navy last:border-b-0"
              >
                {factor}
              </div>
            ))}
          </div>

          {/* Highlighted column */}
          <div className="relative z-10 rounded-[14px] bg-navy px-[10px] pb-[10px] pt-[10px] xl:-my-[33px]">
            <div className="flex h-[70px] items-center justify-center rounded-[14px] bg-primary px-3 text-center text-[22px] font-semibold text-white">
              {columns[0]}
            </div>

            {rows.map(({ factor, values }) => (
              <div
                key={factor}
                className="flex min-h-[78px] items-center gap-3 border-b border-white/20 px-[15px] text-[18px] leading-6 text-white last:border-b-0"
              >
                <CircleCheck
                  size={20}
                  fill="#00C820"
                  className="shrink-0 text-[#00C820]"
                />
                <span>{values[0]}</span>
              </div>
            ))}
          </div>

          {/* Other columns */}
          {columns.slice(1).map((column, columnIndex) => (
            <div key={column}>
              <div className="flex h-[60px] items-center justify-center rounded-[14px] bg-[#F3F3F3] px-3 text-center text-[20px] font-semibold text-[#111827]">
                {column}
              </div>

              {rows.map(({ factor, values }) => (
                <div
                  key={factor}
                  className="flex min-h-[72px] items-center gap-3 border-b border-[#E7E7E8] px-4 text-[16px] leading-[16px] text-navy last:border-b-0"
                >
                  <CircleCheck
                    size={20}
                    fill="#00C820"
                    className="shrink-0 text-[#00C820]"
                  />
                  <span>{values[columnIndex + 1]}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
