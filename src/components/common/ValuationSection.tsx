
import Section from "./Section";
import Tag from "./Tag";
import PillCheckList from "./PillCheckList";
import ValuationForm from "./ValuationForm";
import { valuationPoints } from "../../data/common";
import bgimage from "../../assets/background.png";

export default function ValuationSection({
  title = "Fill Out Our Form And Receive An Appraisal In Minutes!",
}: {
  title?: string;
}) {
  return (
    <Section
      bg="navy"
      id="valuation"
      className="mt-18 md:mt-[110px] bg-cover bg-center bg-no-repeat pb-18 md:pb-[110px]"
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Tag dark>GET YOUR TRUCK VALUED</Tag>

          <h2 className="mt-[15px] text-2xl font-medium text-white md:text-[40px] md:leading-[60px] font-secondary">
            {title}
          </h2>

          <p className="mt-[25px] text-[16px] leading-[28px] text-[#E7E7E8]">
            Get a fair offer for your truck with our quick and simple valuation
            process. Share a few details about your vehicle, and our team will
            assess its value and guide you through the next steps. Selling your
            truck is easy, transparent, and hassle-free.
          </p>

          <div className="mt-6">
            <PillCheckList items={valuationPoints} light />
          </div>
        </div>

        <ValuationForm />
      </div>
    </Section>
  );
}
