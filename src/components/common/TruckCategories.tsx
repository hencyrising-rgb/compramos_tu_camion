import Section from "./Section";
import SectionTitle from "./SectionTitle";
import ImageTile from "./ImageTile";
import { truckCategories } from "../../data/common";

// "We Buy Different Types of Trucks" – 8 tiles, used on every truck type page
export default function TruckCategories() {
  return (
    <Section className="pb-18 md:pb-[110px]">
      <SectionTitle center tag="Explore our categories" title="We Buy Different Types of Trucks" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:grid-cols-4">
        {truckCategories.map((c) => <ImageTile key={c.title} {...c} />)}
      </div>
    </Section>
  );
}
