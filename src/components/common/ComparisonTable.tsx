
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
        <div className="grid min-w-[1050px] grid-cols-[1fr_1.06fr_1fr_1fr] gap-[35px]">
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
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.0034 1.38281C13.526 1.4284 15.9299 2.4625 17.6977 4.26257C19.4656 6.06265 20.4561 8.48481 20.4561 11.0078C20.4561 13.5308 19.4656 15.953 17.6977 17.7531C15.9299 19.5531 13.526 20.5872 11.0034 20.6328C8.48083 20.5872 6.07696 19.5531 4.30912 17.7531C2.54128 15.953 1.55078 13.5308 1.55078 11.0078C1.55078 8.48481 2.54128 6.06265 4.30912 4.26257C6.07696 2.4625 8.48083 1.4284 11.0034 1.38281ZM9.00456 14.1344L6.64742 11.7752C6.45448 11.5816 6.34614 11.3194 6.34614 11.0461C6.34614 10.7727 6.45448 10.5105 6.64742 10.3169C6.84161 10.1247 7.10383 10.0168 7.37709 10.0168C7.65035 10.0168 7.91256 10.1247 8.10675 10.3169L9.76723 11.9795L13.9001 7.84662C14.0937 7.65368 14.3559 7.54534 14.6292 7.54534C14.9026 7.54534 15.1648 7.65368 15.3584 7.84662C15.5511 8.04037 15.6592 8.30251 15.6592 8.57577C15.6592 8.84902 15.5511 9.11116 15.3584 9.30491L10.4953 14.168C10.3966 14.2662 10.2791 14.3434 10.1498 14.3951C10.0204 14.4468 9.88202 14.4718 9.74281 14.4687C9.60359 14.4655 9.46643 14.4343 9.33958 14.3769C9.21272 14.3195 9.09877 14.237 9.00456 14.1344Z" fill-rule="evenodd" clip-rule="evenodd" fill="#00BA00"/>
</svg>

                <span>{values[0]}</span>
              </div>
            ))}
          </div>

          {/* Other columns */}
          {columns.slice(1).map((column, columnIndex) => (
            <div key={column}>
              <div className="flex h-[60px] items-center justify-center rounded-[14px] bg-[#F3F3F3] px-3 text-center text-[20px] font-semibold text-[#0A0F16]">
                {column}
              </div>

              {rows.map(({ factor, values }) => (
                <div
                  key={factor}
                  className="flex min-h-[72px] items-center gap-3 border-b border-[#E7E7E8] px-4 text-[16px] leading-[16px] text-navy last:border-b-0"
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.0034 1.38281C13.526 1.4284 15.9299 2.4625 17.6977 4.26257C19.4656 6.06265 20.4561 8.48481 20.4561 11.0078C20.4561 13.5308 19.4656 15.953 17.6977 17.7531C15.9299 19.5531 13.526 20.5872 11.0034 20.6328C8.48083 20.5872 6.07696 19.5531 4.30912 17.7531C2.54128 15.953 1.55078 13.5308 1.55078 11.0078C1.55078 8.48481 2.54128 6.06265 4.30912 4.26257C6.07696 2.4625 8.48083 1.4284 11.0034 1.38281ZM9.00456 14.1344L6.64742 11.7752C6.45448 11.5816 6.34614 11.3194 6.34614 11.0461C6.34614 10.7727 6.45448 10.5105 6.64742 10.3169C6.84161 10.1247 7.10383 10.0168 7.37709 10.0168C7.65035 10.0168 7.91256 10.1247 8.10675 10.3169L9.76723 11.9795L13.9001 7.84662C14.0937 7.65368 14.3559 7.54534 14.6292 7.54534C14.9026 7.54534 15.1648 7.65368 15.3584 7.84662C15.5511 8.04037 15.6592 8.30251 15.6592 8.57577C15.6592 8.84902 15.5511 9.11116 15.3584 9.30491L10.4953 14.168C10.3966 14.2662 10.2791 14.3434 10.1498 14.3951C10.0204 14.4468 9.88202 14.4718 9.74281 14.4687C9.60359 14.4655 9.46643 14.4343 9.33958 14.3769C9.21272 14.3195 9.09877 14.237 9.00456 14.1344Z" fill-rule="evenodd" clip-rule="evenodd" fill="#00BA00"/>
</svg>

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
