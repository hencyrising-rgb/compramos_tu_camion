
import Container from "./Container";
import Tag from "./Tag";
import Button from "./Button";
import CheckList from "./CheckList";
import { PHONE_LINK } from "../../data/contact";
import { ctaBadges } from "../../data/common";
import Bg from "../../assets/bg4.png";

type Props = {
  title: string;
  text: string;
  primaryLabel?: string;
  withCall?: boolean;
};

export default function CtaBanner({
  title,
  text,
  primaryLabel = "Get a Free Valuation",
  withCall,
}: Props) {
  return (
 <section className="relative mx-2 overflow-hidden rounded-3xl bg-[#092B55] py-[80px] text-center">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
    style={{ backgroundImage: `url(${Bg})` }}
  />

  {/* Content */}
  <Container className="relative z-10">
        <Tag>Ready to get started?</Tag>

        <h2 className="mt-[15px] font-secondary text-2xl font-medium text-white md:text-[40px] md:leading-[40px]">
          {title}
        </h2>

        <p className="mx-auto mt-[20px] max-w-xl text-[16px] leading-[28px] text-white/80">
          {text}
        </p>

        <div className="mt-[20px] flex flex-wrap justify-center gap-[20px]">
          <Button href="#valuation">{primaryLabel}</Button>

          {withCall && (
            <Button variant="outline" href={PHONE_LINK}>
              Call Us Today
            </Button>
          )}
        </div>

        <CheckList items={ctaBadges} className="mt-5 justify-center" />
      </Container>
    </section>
  );
}
