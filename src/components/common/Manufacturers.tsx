import Section from "./Section";
import SectionTitle from "./SectionTitle";
import { brands } from "../../data/common";

export default function Manufacturers({ text }: { text?: string }) {
  return (
    <Section>
      <SectionTitle center tag="Manufacturers" title="We Buy Trucks From Leading Manufacturers" text={text} />
      <div className="grid grid-cols-2 gap-[16px] sm:grid-cols-4 lg:grid-cols-7">
        {brands.map(({ name, logo }) => (
          <div key={name} className="flex h-[142px] items-center justify-center rounded-xl border border-border bg-white p-4">
            <img src={logo} alt={name} className="max-h-[80px] object-contain grayscale" />
          </div>
        ))}
      </div>
    </Section>
  );
}
