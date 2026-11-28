
import type { LucideIcon } from "lucide-react";
import IconBox from "./IconBox";
import Button from "./Button";

export type Feature = {
  icon?: LucideIcon;
  image?: string;
  iconColor?: string;
  title: string;
  text: string;
  button?: string;
  titleClassName?: string;
};

type Props = {
  items: Feature[];
  cols?: 2 | 3 | 4;
  variant?: "gray" | "white" | "plain";
   titleClassName?: string;
};

const colClass = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const cardClass = {
  gray: "rounded-xl bg-[#F3F3F3] py-[35px] px-[25px]",
  white: "rounded-xl border border-border bg-white p-6 py-[35px] px-[25px]",
  plain: "",
};

export default function FeatureGrid({
  items,
  cols = 3,
  variant = "gray",
  titleClassName = "",
}: Props) {
  return (
    <div
      className={`grid grid-cols-1 gap-x-8 gap-y-[20px] ${colClass[cols]} ${
        cols === 4 ? "lg:[&>div:nth-child(even)]:mt-10" : ""
      }`}
    >
      {items.map(({ icon, image, iconColor, title, text, button }, index) => (
        <div
          key={title}
          className={`flex flex-col items-start ${cardClass[variant]}`}
        >
          {/* Icon or Image */}
          <IconBox
            icon={icon}
            image={image}
            iconColor={iconColor || (index % 2 === 0 ? "#F17612" : "#092B55")}
            className={
              variant === "plain"
                ? "mb-4 size-[58px] rounded-xl bg-[#F3F3F3] border-2 border-[#E7E7E8]"
                : variant === "white"
                  ? "size-[48px] bg-[#E7E7E8]"
                  : "size-[58px] bg-white"
            }
          />

          {/* Title */}
          <h3
  className={`${
    variant === "plain"
      ? "text-[18px] leading-[26px] font-semibold text-navy"
      : "mt-[20px] text-[20px] leading-[20px] font-semibold text-dark"
  } ${titleClassName}`}
>
  {title}
</h3>

          {/* Description */}
          <p
            className={
              variant === "plain"
                ? "mt-4 text-[16px] leading-[26px] text-gray"
                : "mt-[20px] text-[16px] leading-[28px] text-[#3B3F45]"
            }
          >
            {text}
          </p>

          {/* Button */}
          {button && (
            <Button
              variant="outlineDark"
              href="#valuation"
              className="mt-5 self-start"
            >
              {button}
            </Button>
          )}
{/* Orange Bottom Line */}
{variant === "plain" && cols === 4 && (
  <span className="mt-5 block h-[2px] w-8 bg-primary" />
)}
        </div>
      ))}
    </div>
  );
}
