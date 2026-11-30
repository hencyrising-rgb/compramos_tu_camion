
import { MapPin } from "lucide-react";

type Props = {
  image: string;
  year?: number;
  category: string;
  brand: string;
  title: string;
  location: string;
};

export default function TruckCard({
  image,
  year,
  category,
  brand,
  title,
  location,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-[12px] border border-[#E7E7E8] bg-white">
      {/* Truck Image */}
      <div className="relative h-[220px] overflow-hidden sm:h-[240px]">
        <img
          src={image}
          alt={title}
          className="h-[255px] w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Year Badge */}
        {year && (
          <span className="absolute left-[10px] top-[10px] rounded-full bg-dark px-[10px] py-[6px] text-[10px] leading-[10px] font-medium text-white">
            {year}
          </span>
        )}

        {/* Category Badge */}
        <span className="absolute right-[10px] top-[10px] rounded-full bg-primary px-[10px] py-[6px] text-[10px] font-medium text-white">
          {category}
        </span>
      </div>

      {/* Truck Details */}
      <div className="p-[20px]">
        <p className="text-[12px] leading-[12px] text-[#6C6F73]">
          {brand}
        </p>

        <h3 className="mt-[10px] text-[14px] leading-[14px] font-semibold text-dark">
          {title}
        </h3>

        <p className="mt-[5px] flex items-center gap-1 text-[12px] leading-[12px] text-gray">
          <MapPin size={13} className="shrink-0 text-primary" />
          {location}
        </p>
      </div>
    </div>
  );
}
