
import type { ReactNode } from "react";
import heroTagBackground from "../../assets/tag-background/hero-tag.png";
import tagbackground from "../../assets/tag-background/tag.png";
import ctatag from "../../assets/tag-background/cta-tag.png";

type Props = {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  hero?: boolean;
  cta?: boolean;
};

export default function Tag({
  children,
  className = "",
  dark = false,
  hero = false,
  cta = false,
}: Props) {
  const selectedImage = hero
    ? heroTagBackground
    : cta
      ? ctatag
      : dark
        ? tagbackground
        : undefined;

  return (
    <span
      style={
        selectedImage
          ? {
              backgroundImage: `url(${selectedImage})`,
              backgroundSize: "100% 100%",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }
          : undefined
      }
      className={`badge text-primary ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
      {children}
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
    </span>
  );
}
