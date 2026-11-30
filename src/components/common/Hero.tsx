
import Container from "./Container";
import Tag from "./Tag";
import Button from "./Button";
import CheckList from "./CheckList";

type Props = {
  tag: string;
  title: string;
  highlightText?: string;
  text: string;
  image: string;
  badges: string[];
  primaryLabel?: string;
  secondary?: { label: string; to?: string; href?: string };
};

export default function Hero({
  tag,
  title,
  highlightText,
  text,
  image,
  badges,
  primaryLabel = "Get a Free Valuation",
  secondary,
}: Props) {
  return (
    <section className="relative isolate m-2 overflow-hidden rounded-3xl bg-white">
      {/* Background Image */}
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 z-10 bg-transparent" />

      {/* Hero Content */}
      <Container className="relative z-20 flex min-h-[520px] items-start justify-center pb-10 pt-24 text-center md:items-center md:justify-start md:pb-16 md:pt-32 md:text-left lg:min-h-[910px]">
        <div className="mx-auto max-w-[360px] md:mx-0 md:max-w-[689px]">
          <Tag className="mt-[15px]">
            {tag}
          </Tag>

          <h1 className="mt-3 font-secondary text-[25px] leading-[1.3] text-white md:mt-[25px] md:text-[48px] md:leading-[56px]">
            <span className="block">{title}</span>

            {highlightText && (
              <span className="block text-[#F17612]">
                {highlightText}
              </span>
            )}
          </h1>

          <p className="mt-3 text-[13px] leading-[18px] font-light text-white/90 md:mt-[20px] md:text-[18px] md:leading-[28px] md:text-white/80">
            {text}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3 md:mt-[35px] md:justify-start">
            <Button href="#valuation">{primaryLabel}</Button>

            {secondary && (
              <Button
                variant="outline"
                to={secondary.to}
                href={secondary.href}
                className="px-[30px] py-[16px] text-[18px] leading-[18px]"
              >
                {secondary.label}
              </Button>
            )}
          </div>

          <CheckList
            items={badges}
            className="mt-3 justify-center gap-x-3 gap-y-2 [&_li]:text-[10px] [&_li]:leading-[14px] [&_svg]:size-3 md:mt-5 md:justify-start md:gap-x-4 md:gap-y-2 md:[&_li]:text-[16px] md:[&_li]:leading-[16px] md:[&_svg]:size-[18px]"
          />
        </div>
      </Container>
    </section>
  );
}
