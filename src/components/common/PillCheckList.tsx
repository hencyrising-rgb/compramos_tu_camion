
import { CircleCheck } from "lucide-react";

type Props = {
  items: string[];
  light?: boolean;
  className?: string;
};

export default function PillCheckList({
  items,
  light = false,
  className = "",
}: Props) {
  return (
    <ul
      className={`flex w-full flex-row flex-wrap items-center gap-2 sm:gap-3 md:gap-[15px] ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className={`flex w-fit max-w-full min-w-0 min-h-[40px] items-center gap-2 rounded-[30px] px-3 py-2 text-[11px] leading-4 sm:min-h-[44px] sm:px-4 sm:py-3 sm:text-sm sm:leading-5 md:px-[18px] md:py-[12px] md:text-[15px] lg:px-[20px] lg:py-[15px] xl:text-[18px] xl:leading-[18px] ${
            light
              ? "border border-[#FFFFFF1A] bg-[#FFFFFF0D] text-white"
              : "bg-light text-navy"
          }`}
        >
          <CircleCheck
            size={18}
            className="shrink-0 text-primary"
          />

          <span className="min-w-0 whitespace-normal break-words sm:whitespace-nowrap">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
