
import Container from "./Container";
import Tag from "./Tag";
import Button from "./Button";
import CheckList from "./CheckList";

type Props = {
  tag: string;
  title: string;
  text: string;
  image: string;
  badges: string[];
  primaryLabel?: string;
  secondary?: { label: string; to?: string; href?: string };
};

export default function Hero({
  tag,
  title,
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

      {/* Hero Content */}
      <Container className="relative z-20 flex min-h-[520px] items-center pb-16 pt-32 lg:min-h-[910px]">
        <div className="max-w-[689px]">
          <Tag>{tag}</Tag>

          <h1 className="mt-[25px] font-secondary text-[32px] leading-[56px] text-white md:text-[48px]">
            {title}
          </h1>

          <p className="mt-[20px] text-[18px] leading-[28px] text-white/80 font-light">{text}</p>

          <div className="mt-[35px] flex flex-wrap gap-3">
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

          <CheckList items={badges} className="mt-5" />
        </div>
      </Container>
    </section>
  );
}
