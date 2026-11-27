
import type { LucideIcon } from "lucide-react";

type Props = {
  icon?: LucideIcon;
  image?: string;
  className?: string;
  imageClassName?: string;
};

export default function IconBox({
  icon: Icon,
  image,
  className = "",
  imageClassName = "",
}: Props) {
  return (
    <span
      className={`flex size-10 items-center justify-center rounded-[12px] bg-[#F3F3F3]  ${className}`}
    >
      {image ? (
        <img
          src={image} 
          alt="Icon"
          className={`size-[28px] object-contain ${imageClassName}`}
        />
      ) : Icon ? (
        <Icon size={28} />
      ) : null}
    </span>
  );
}
