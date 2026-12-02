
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
  primary: "bg-primary text-white hover:bg-navy",

  outline:
    "border border-white/70 text-white hover:bg-white/10",

  outlineDark:
    "border border-[#0A0F16] text-[#0A0F16] hover:bg-navy hover:text-white",

  success: "bg-success text-white hover:opacity-90",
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
    rounded-[60px]
    px-[15px]
    py-2
    text-[12px]
    leading-[18.57px]
    font-medium
    transition-all
    duration-300
    md:px-[30px]
    md:py-4
    md:text-[18px]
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
