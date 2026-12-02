
import type { ReactNode } from "react";
import Tag from "./Tag";

type Props = {
  tag?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
  action?: ReactNode;
};

export default function SectionTitle({
  tag,
  title,
  text,
  center,
  light,
  action,
}: Props) {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className={`max-w-[1000px] ${center ? "mx-auto text-center" : ""}`}>
        {tag && <Tag>{tag}</Tag>}

        <h2
          className={`mt-[15px] font-secondary text-xl leading-[40px] font-medium md:text-[40px] ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>

        {text && (
          <p
            className={`mt-[15px] text-[16px] leading-[28px] ${
              light ? "text-white/80" : "text-[#3B3F45] max-w-[884px]"
            }`}
          >
            {text}
          </p>
        )}
      </div>

      {action && (
        <div className="w-fit shrink-0 self-start lg:self-center">
          {action}
        </div>
      )}
    </div>
  );
}
