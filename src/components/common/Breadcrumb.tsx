import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type Props = { items: { label: string; to?: string }[] }; // last item = current page (no link)

export default function Breadcrumb({ items }: Props) {
  return (
    <div className="py-[15px] px-[20px]">
      <nav className="inline-flex flex-wrap items-center gap-1 sm:gap-2.5 rounded-[10px] bg-[#F3F3F3] px-2 sm:px-5 py-2 sm:py-[15px] text-xs sm:text-sm lg:text-base lg:leading-[16px] text-[#3B3F45]">
        {items.map(({ label, to }, i) => (
          <span key={label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight size={14} />}
            {to ? <Link to={to} className="hover:text-primary">{label}</Link> : <span className="text-primary">{label}</span>}
          </span>
        ))}
      </nav>
    </div>
  );
}
