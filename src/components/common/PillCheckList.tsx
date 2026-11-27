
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
    <ul className={`flex flex-col gap-[15px] ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex w-fit max-w-full items-start gap-2 whitespace-nowrap rounded-full px-3 py-3 text-xs leading-4 sm:px-4 sm:py-3 sm:text-sm sm:leading-5 md:px-[18px] md:py-[12px] md:text-[15px] lg:px-[20px] lg:py-[15px] lg:text-[18px] lg:leading-[18px] ${
  light ? "bg-white/10 text-white" : "bg-light text-navy"
}`}
        >
          <CircleCheck
            size={18}
            className="mt-[2px] shrink-0 text-primary"
          />

          <span className="min-w-0 whitespace-normal break-words">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
