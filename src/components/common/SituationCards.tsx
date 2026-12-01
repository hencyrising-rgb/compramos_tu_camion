import type { Feature } from "./FeatureGrid";

type Props = {
  items: Feature[];
};

export default function SituationCards({ items }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 md:gap-[25px] sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, image, iconColor, title, text, button }, index) => (
        // Cell: on desktop the even cards are pushed down 40px and the odd
        // cards get 40px at the bottom, so every card ends up the same height.
        <div key={title} className="lg:odd:pb-10 lg:even:pt-10">
          <div className="flex h-full flex-col items-start rounded-xl bg-white p-[30px]">
            {/* Icon */}
            <div className="flex size-[58px] shrink-0 items-center justify-center rounded-lg border border-[#E7E7E8] bg-[#F3F3F3]">
              {Icon ? (
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  color={iconColor || (index % 2 === 0 ? "#F17612" : "#092B55")}
                />
              ) : image ? (
                <img src={image} alt="" className="size-5 object-contain" />
              ) : null}
            </div>

            {/* Title */}
            <h3 className="mt-[20px] text-[20px] leading-[28px] font-semibold text-dark">
              {title}
            </h3>

            {/* Description */}
            <p className="mt-[15px] text-[16px] leading-[28px] text-[#3B3F45]">
              {text}
            </p>

            {/* Button (always pinned to the bottom of the card) */}
            {button && (
              <div className="mt-auto pt-[22px]">
                <a
                  href="/get-a-free-valuation#valuation"
                  className="inline-flex h-[50px] items-center justify-center rounded-full border border-navy px-[30px] text-[18px] leading-[18px] font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  {button}
                </a>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
