import Section from "./Section";
import SectionTitle from "./SectionTitle";
import Button from "./Button";
import TruckCard from "./TruckCard";
import { recentPurchases } from "../../data/common";

type Props = {
  title: string;
  text?: string;
  bg?: "white" | "light";
};

export default function RecentPurchases({
  title,
  text,
  bg = "white",
}: Props) {
  return (
    <Section bg={bg} className=" pb-18 md:pb-[110px]">
      <SectionTitle
        tag="Recent purchases"
        title={title}
        text={text}
        action={
          <Button variant = "outlineDark" href="/get-a-free-valuation#valuation">
            I Want to Sell My Truck
          </Button>
        }
      />

      <div className="grid gap-[25px] sm:grid-cols-2 lg:grid-cols-4">
        {recentPurchases.map((truck) => (
          <TruckCard key={truck.title} {...truck} />
        ))}
      </div>
    </Section>
  );
}