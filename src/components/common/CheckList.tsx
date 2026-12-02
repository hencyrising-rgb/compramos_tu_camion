import { CircleCheck } from "lucide-react";

type Props = {
  items: string[];
  className?: string;
};

export default function CheckList({ items, className = "" }: Props) {
  return (
    <ul className={`flex flex-wrap gap-x-[15px] gap-y-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-[5px] text-[14px] leading-[14px] md:text-[16px] md:leading-[16px] text-white"
        >
          <CircleCheck size={18} className="shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}