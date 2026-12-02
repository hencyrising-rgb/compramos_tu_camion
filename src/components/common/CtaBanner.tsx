
import { CircleCheck, UserRound, MapPin } from "lucide-react";
import Container from "./Container";
import Tag from "./Tag";
import Button from "./Button";
import { PHONE_LINK } from "../../data/contact";
import { ctaBadges } from "../../data/common";
import Bg from "../../assets/bg4.png";

type Props = {
  title: string;
  text: string;
  tag?: string;
  badges?: string[];
  primaryLabel?: string;
  withCall?: boolean;
};

const badgeIcons = [CircleCheck, UserRound, MapPin];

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
    <section className="relative mx-2 overflow-hidden rounded-3xl bg-navy text-center">
      <img
        src={Bg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />

      <Container className="relative py-[80px]">
        <Tag dark>{tag}</Tag>

        <h2 className="mx-auto mt-[15px] max-w-[936px] text-2xl leading-[50px] font-medium text-white md:text-[40px]">
          {title}
        </h2>

        <p className="mx-auto mt-[20px] max-w-[936px] text-[16px] text-white/80">
          {text}
        </p>

        <div className="mt-[20px] flex flex-wrap justify-center gap-3">
          <Button href="/get-a-free-valuation#valuation">
            {primaryLabel}
          </Button>

          {withCall && (
            <Button variant="outline" href={PHONE_LINK}>
              Call Us Today
            </Button>
          )}
        </div>

        {/* Badges with Icons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-[15px] gap-y-3">
          {badges.map((badge, index) => {
            const Icon = badgeIcons[index];

            return (
              <div
                key={badge}
                className="flex items-center gap-[5px] text-sm text-white md:text-[16px] leading-[16px]"
              >
                {Icon && (
                  <Icon
                    size={18}
                    strokeWidth={2}
                    className="shrink-0 text-[#FF7917]"
                  />
                )}

                <span>{badge}</span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
