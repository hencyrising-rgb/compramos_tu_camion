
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
  className?: string;
};

type Props = {
  items: Feature[];
  cols?: 2 | 3 | 4;
  variant?: "gray" | "white" | "plain";
  titleClassName?: string;
  gapX?: string;
};

const colClass = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const cardClass = {
  gray: "rounded-xl bg-[#F3F3F3] px-[30px] py-[30px]",
  white:
    "min-h-[285px] self-start rounded-[12px] border border-[#E7E7E8] bg-white px-[29px] py-[29px]",
  plain: "",
};

export default function FeatureGrid({
  items,
  cols = 3,
  variant = "gray",
  titleClassName = "",
  gapX = "",
}: Props) {
  return (
    <div
      className={`grid grid-cols-1 items-start ${gapX} ${colClass[cols]} ${
        cols === 4 ? "lg:[&>div:nth-child(even)]:mt-10" : ""
      }`}
    >
      {items.map(
        (
          {
            icon,
            image,
            iconColor,
            title,
            text,
            button,
            titleClassName: itemTitleClass,
            className: itemClassName,
          },
          index,
        ) => (
          <div
            key={title}
            className={`flex self-start flex-col items-start ${cardClass[variant]} ${itemClassName || ""}`}
          >
            {/* Icon or Image */}
            <IconBox
              icon={icon}
              image={image}
              iconColor={
                iconColor || (index % 2 === 0 ? "#F17612" : "#092B55")
              }
              className={
                variant === "plain"
                  ? "mb-[20px] size-[58px] rounded-xl border-2 border-[#E7E7E8] bg-[#F3F3F3]"
                  : variant === "white"
                    ? "size-[58px] rounded-[10px] border border-[#E7E7E8] bg-[#F3F3F3]"
                    : "size-[58px] bg-white"
              }
            />

            {/* Title */}
            <h3
              className={`${
                variant === "plain"
                  ? "text-[18px] leading-[22px] md:text-[20px] md:leading-[20px] font-semibold text-navy"
                  : "mt-[20px] text-[20px] leading-[26px] font-semibold text-[#111827]"
              } ${titleClassName} ${itemTitleClass || ""}`}
            >
              {title}
            </h3>

            {/* Description */}
            <p
              className={
                variant === "plain"
                  ? "mt-[20px] text-[16px] leading-[28px] text-[#3B3F45]"
                  : "mt-[12px] text-[16px] leading-[28px] text-[#3B3F45]"
              }
            >
              {text}
            </p>

            {/* Button */}
            {button && (
              <Button
                variant="outlineDark"
                href="/get-a-free-valuation#valuation"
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
        ),
      )}
    </div>
  );
}
