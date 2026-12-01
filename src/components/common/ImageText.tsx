
import type { ReactNode } from "react";
import Tag from "./Tag";
import Button from "./Button";

type Props = {
  tag?: string;
  title: string;
  text: string | string[];
  image?: string;
  imageLeft?: boolean;
  dark?: boolean;
  darkTag?: boolean;
  button?: { label: string; to?: string; href?: string };
  children?: ReactNode;
  contentClassName?: string;
  imageClassName?: string;
};

export default function ImageText({
  tag,
  title,
  text,
  image,
  imageLeft,
  dark,
  darkTag = false,
  button,
  children,
  contentClassName = "",
  imageClassName = "",
}: Props) {
  return (
    <div className="flex w-full min-w-0 flex-col items-stretch gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 xl:gap-[69px]">
      {/* Content */}
      <div
        className={`order-1 w-full min-w-0 lg:flex-1 ${
          imageLeft ? "lg:order-2" : "lg:order-1"
        } ${contentClassName}`}
      >
        {tag && <Tag dark={darkTag}>{tag}</Tag>}

        <h2
          className={`mt-[15px] font-secondary text-2xl leading-tight font-medium sm:text-3xl md:text-[40px] md:leading-[60px] ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>

        {[text].flat().map((p) => (
          <p
            key={p}
            className={`mt-[15px] text-sm leading-7 sm:text-base ${
              dark ? "text-[#E7E7E8]" : "text-gray"
            }`}
          >
            {p}
          </p>
        ))}

        {children && <div className="mt-[20px]">{children}</div>}

        {button && (
          <Button
            to={button.to}
            href={button.to ? undefined : (button.href ?? "#valuation")}
            className="mt-[30px]"
          >
            {button.label}
          </Button>
        )}
      </div>

      {/* Image */}
      {image && (
        <img
          src={image}
          alt={title}
          className={`order-2 block aspect-[4/3] w-full min-w-0 rounded-2xl object-cover lg:h-[400px] lg-w-[600px] lg:flex-none xl:h-[470px] xl:w-[710px] xl:max-w-[710px] ${
            imageLeft ? "lg:order-1" : "lg:order-2"
          } ${imageClassName}`}
        />
      )}
    </div>
  );
}
