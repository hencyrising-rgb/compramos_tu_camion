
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
    <section className="w-full overflow-hidden bg-white px-2.5 pt-2.5 sm:px-5 sm:pt-5">
      <div className="relative min-h-[620px] w-full overflow-hidden rounded-b-[20px] sm:h-[calc(100dvh-2rem)] sm:min-h-[640px] sm:max-h-[910px] sm:rounded-[20px]">
        {/* Background Image */}
        {image && (
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}

        {/* Background Overlay */}
        <div className="absolute inset-0 z-10 bg-transparent" />

        {/* Hero Content */}
        <Container className="relative z-20 flex min-h-[620px] w-full items-center justify-center py-16 text-center sm:h-full sm:min-h-0 sm:justify-start sm:py-16 sm:text-left">
          <div className="mx-auto w-full py-16 sm:mx-0 sm:max-w-2xl">
            <Tag hero className="mt-[15px] text-primary">
              {tag}
            </Tag>

            <h1 className="mt-3 font-secondary text-[25px] leading-[1.3] text-white sm:mt-[25px] sm:text-[36px] md:text-[48px] md:leading-[56px]">
              <span className="block">{title}</span>

              {highlightText && (
                <span className="block text-[#F17612]">
                  {highlightText}
                </span>
              )}
            </h1>

            <p className="mt-3 text-[13px] leading-[18px] font-light text-white/90 sm:mt-[20px] sm:text-base sm:leading-6 md:text-[18px] md:leading-[28px] md:text-white/80">
              {text}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-[35px] sm:justify-start sm:gap-[20px]">
              <Button href="/get-a-free-valuation#valuation">
                {primaryLabel}
              </Button>

              {secondary && (
                <Button
                  variant="outline"
                  to={secondary.to}
                  href={secondary.href}
                >
                  {secondary.label}
                </Button>
              )}
            </div>

            <CheckList
              items={badges}
              className="mt-3 justify-center gap-x-3 gap-y-2 [&_li]:text-[10px] [&_li]:leading-[14px] [&_svg]:size-3 sm:mt-5 sm:justify-start sm:gap-x-4 sm:gap-y-2 sm:[&_li]:text-[14px] sm:[&_li]:leading-[18px] md:[&_li]:text-[16px] md:[&_li]:leading-[16px] md:[&_svg]:size-[18px]"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
