
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = {
  children: ReactNode;
  variant?: "primary" | "outline" | "outlineDark" | "success";
  to?: string;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

const styles = {
  primary:
    "bg-primary text-white hover:bg-navy text-[12px] px-[15px] py-2 md:px-[30px] md:py-4 md:text-[18px] leading-[18.57px] font-medium",

  outline:
    "border border-white/70  text-white hover:bg-white/10  py-[16px] px-[30px] text-[14px] leading-[14px] lg:text-[18px] lg:leading-[18px]",

  outlineDark:
    "text-navy hover:bg-navy hover:text-white py-[16px] px-[30px] text-[14px] leading-[14px] lg:text-[18px] lg:leading-[18px] border border-[#092B55]",

  success:
    "bg-success text-white hover:opacity-90 py-[16px] px-[30px] text-[14px] leading-[14px] lg:text-[18px] lg:leading-[18px]",
};

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  className = "",
  type = "button",
  onClick,
}: Props) {
  const cls = `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-full
    transition-all
    duration-300
    ${styles[variant]}
    ${className}
  `;

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={cls}
    >
      {children}
    </button>
  );
}
