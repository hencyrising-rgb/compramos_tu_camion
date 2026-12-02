import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { truckLinks } from "../../data/truckNav";

// 10 small photo links to the truck type pages
export default function TruckLinkGrid() {
  return (
    <div className="grid grid-cols-2 gap-2 md:gap-3 md:gap-[24px] md:grid-cols-3 lg:grid-cols-5">
      {truckLinks.map(({ title, image, to }) => (
        <Link key={title} to={to} className="rounded-[10px] border border-border bg-white p-2 md:p-[15px] transition hover:border-primary">
          <img src={image} alt={title} className="h-[147px] w-full rounded-lg object-cover" />
          <span className="mt-[15px] flex items-center justify-between text-[16px] leading-[20px] md:leading-[16px] font-medium text-navy">
            {title}
            <ChevronRight size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}
