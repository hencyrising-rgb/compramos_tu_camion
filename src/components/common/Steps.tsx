
import type { LucideIcon } from "lucide-react";
import IconBox from "./IconBox";

export type Step = {
  icon?: LucideIcon;
  iconColor?: string;
  image?: string;
  title: string;
  text: string;
};

type Props = {
  items: Step[];
  cols?: 3 | 4;
};

// Steps with gradient lines connecting the icons/images
export default function Steps({ items, cols = 3 }: Props) {
  return (
    <div
      className={`relative grid grid-cols-1 gap-8 ${
        cols === 4
          ? "sm:grid-cols-2 lg:grid-cols-4"
          : "sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {items.map(({ icon, iconColor, image, title, text }, index) => (
        <div key={title} className="relative text-center">
          {/* Connecting gradient border */}
          {index !== items.length - 1 && (
            <div
              className="absolute left-[calc(50%+29px)] top-[28px] z-0 hidden h-px lg:flex"
              style={{ width: "calc(100% - 58px + 2rem)" }}
            >
              {/* Orange gradient */}
              <div
                className="h-full w-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(241, 118, 18, 0) 0%, #F17612 100%)",
                }}
              />

              {/* Gray border */}
              <div className="h-full w-1/2 bg-[#E7E7E8]" />
            </div>
          )}

          <IconBox
            icon={icon}
            iconColor={iconColor}
            image={image}
            className="relative z-10 mx-auto size-[58px] rounded-xl border border-[#E7E7E8] bg-[#F5F5F5]"
          
          />

          <h3 className="mt-[15px] text-[20px] font-medium text-dark leading-[20px]">
            {title}
          </h3>

          <p className="mx-auto mt-2 max-w-[420px] text-[16px] leading-[28px] text-[#3B3F45]">
            {text}
          </p>
          </div>
        
      ))}
    </div>
  );
}
