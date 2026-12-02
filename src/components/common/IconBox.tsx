import { useContext } from "react";
import type { LucideIcon } from "lucide-react";
import { SectionBackgroundContext } from "../../data/SectionBackgroundContext";

type Props = {
  icon?: LucideIcon;
  image?: string;
  iconColor?: string;
  className?: string;
  imageClassName?: string;
};

export default function IconBox({
  icon: Icon,
  image,
  iconColor = "#092B55",
  className = "",
  imageClassName = "",
}: Props) {
  const sectionBg = useContext(SectionBackgroundContext);

  const iconBackground =
    sectionBg === "light" ? "bg-white" : "bg-[#F3F3F3]";

  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-[12px] ${iconBackground} ${className}`}
    >
      {image ? (
        <img
          src={image}
          alt="Icon"
          className={`size-[24px] object-contain ${imageClassName}`}
        />
      ) : Icon ? (
        <Icon
          size={24}
          color={iconColor}
          strokeWidth={1.25}
        />
      ) : null}
    </span>
  );
}