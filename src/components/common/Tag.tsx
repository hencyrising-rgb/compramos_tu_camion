
import type { ReactNode } from "react";

export default function Tag({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-primary/20 bg-[#F17612]/10 px-[15px] py-[10px] text-[10px] md:text-[14px] leading-[14px] font-medium uppercase tracking-[1.2px] text-primary ${className}`}>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
      {children}
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
    </span>
  );
}
