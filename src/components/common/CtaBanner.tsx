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
  tag?: string;
  badges?: string[];
  primaryLabel?: string;
  withCall?: boolean; // show the "Call Us Today" button
};

// Dark blue "Ready to get started?" banner
export default function CtaBanner({
  title,
  text,
  tag = "Ready to get started?",
  badges = ctaBadges,
  primaryLabel = "Get a Free Valuation",
  withCall,
}: Props) {
  return (
    <section className="relative mx-2 overflow-hidden rounded-3xl bg-navy  text-center">
      <img src={Bg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <Container className="relative py-[80px] ">
        <Tag dark>{tag}</Tag>
        <h2 className="mt-[15px] mx-auto leading-[50px] text-2xl font-medium text-white md:text-[40px]">{title}</h2>
        <p className="mx-auto mt-[20px] max-w-[936px] text-[16px] text-white/80">{text}</p>
        <div className="mt-[20px] flex flex-wrap justify-center gap-3">
          <Button href="/get-a-free-valuation#valuation">{primaryLabel}</Button>
          {withCall && <Button variant="outline" href={PHONE_LINK}>Call Us Today</Button>}
        </div>
        <CheckList items={badges} className="mt-5 justify-center" />
      </Container>
    </section>
  );
}
