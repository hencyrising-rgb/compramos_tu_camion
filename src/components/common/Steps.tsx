
import type { LucideIcon } from "lucide-react";
import IconBox from "./IconBox";

export type Step = {
  icon?: LucideIcon;
  image?: string;
  title: string;
  text: string;
};

type Props = {
  items: Step[];
  cols?: 3 | 4;
};

// Steps with a line connecting the icons/images
export default function Steps({ items, cols = 3 }: Props) {
  return (
    <div
      className={`relative grid grid-cols-1 gap-8 ${
        cols === 4
          ? "sm:grid-cols-2 lg:grid-cols-4"
          : "sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      <div className="absolute left-[12%] right-[12%] top-[28px] z-0 hidden h-px bg-[linear-gradient(90deg,rgba(241,118,18,0)_0%,#F17612_50%,rgba(241,118,18,0)_100%)] lg:block" />

      {items.map(({ icon, image, title, text }) => (
        <div key={title} className="relative text-center">
          <IconBox
            icon={icon}
            image={image}
            className="relative z-10 mx-auto size-[58px] rounded-xl border border-[#E7E7E8] bg-[#F5F5F5]"
            imageClassName="size-[28px]"
          />

          <h3 className="mt-4 text-[20px] font-semibold text-dark">
            {title}
          </h3>

          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray">
            {text}
          </p>
        </div>
      ))}
    </div>
  );
}
