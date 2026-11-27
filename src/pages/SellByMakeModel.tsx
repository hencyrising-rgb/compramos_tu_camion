import { Clock, CreditCard, ShieldOff } from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import ImageCard from "../components/common/ImageCard";
import FeatureGrid from "../components/common/FeatureGrid";
import Button from "../components/common/Button";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";

const manufacturers = [
  { name: "MAN", logo: "/images/brands/man.png", text: "Analyse the strength of its chassis and engine efficiency to provide you with an appraisal that reflects its true capabilities.", button: "Selling MAN truck" },
  { name: "Renault Trucks", logo: "/images/brands/renault.png", text: "Their balance between cost and performance makes their acquisition our priority. A trusted pillar across the Spanish transport sector.", button: "Selling Renault truck" },
  { name: "DAF", logo: "/images/brands/daf.png", text: "DAF's comfort and fuel efficiency are highly valuable assets. Share your vehicle's details with our team to understand the conditions.", button: "Explore Models" },
  { name: "Volvo", logo: "/images/brands/volvo.png", text: "We value its innovative efficiency technology, ensuring you get a competitive offer.", button: "Explore Models" },
];

const models = [
  { image: "/images/model-volvo-fh.jpg", title: "Volvo FH 500", text: "It's the undisputed leader on long-distance routes thanks to its reliability. Its fuel-saving system and 500 hp engine make it the model we're looking for most." },
  { image: "/images/model-actros.jpg", title: "Mercedes Actros", text: "This range stands out for its cutting-edge technology, optimized aerodynamics, and driver assistance systems. These are large vehicles with guaranteed resale value." },
  { image: "/images/model-scania.jpg", title: "Scania V8", text: "The legendary V8 engine is unique for its extreme power, exclusivity and performance under demanding conditions that our valuation is always high." },
  { image: "/images/model-daf-xf.jpg", title: "DAF XF", text: "A highly valued range. The spaciousness of its cab is its biggest competitive advantage. The most sought-after models are the DAF XF 480 and the DAF XF 530." },
];

const experience = [
  { icon: CreditCard, title: "Immediate payment", text: "Avoid unnecessary delays in your transaction. Once the offer is accepted, we make the payment immediately, providing instant liquidity." },
  { icon: ShieldOff, title: "No Guarantees", text: "We buy your vehicle as is, outright. You won't have to provide any guarantees or worry about claims after the sale." },
  { icon: Clock, title: "Transfer within 24 hours", text: "Our specialized agency handles the change of ownership quickly and efficiently. In less than a day, your truck will be legally transferred." },
];

const faqs = [
  { q: "Which truck brands do you buy?", a: "We consider trucks from a wide range of manufacturers, including Mercedes-Benz, Volvo, Scania, MAN, DAF, Renault Trucks and Iveco." },
  { q: "Do you buy older truck models?", a: "Yes. Share your truck's details and we will review it." },
  { q: "Can I sell my truck regardless of its mileage?", a: "Yes. Mileage is part of the valuation, but it does not stop you from requesting one." },
  { q: "Do you buy trucks with different body types and configurations?", a: "Yes. Tell us the body type and configuration in the valuation form." },
  { q: "How do you value different truck makes and models?", a: "We review make, model, registration year, mileage, condition and configuration." },
  { q: "What information should I provide about my truck?", a: "Make, model, registration year, mileage, condition and any mechanical issues." },
];

export default function SellByMakeModel() {
  return (
    <>
      {/* TODO: Set the page-specific hero image when the correct asset is available. */}
      <Hero
        tag="Sell by make & model"
        title="Sell Your Truck by Make and Model"
        text="Find your truck's make and model and request a valuation based on its specifications, condition and mileage."
        image=""
        badges={["All Major Brands", "Fair Valuation", "Fast Payment"]}
      />

      <Section>
        <ImageText
          tag="Truck valuation by brand"
          title="Find the Right Starting Point for Your Truck"
          text="Every truck has its own characteristics. The make, model, registration year, mileage, condition, and configuration can all help inform its valuation."
          image="/images/truck-tipper.jpg"
          button={{ label: "Request a Valuation" }}
        />
      </Section>

      <Section bg="light">
        <SectionTitle center tag="Explore truck brands" title="Find Your Truck Manufacturer" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {manufacturers.map(({ name, logo, text, button }) => (
            <div key={name} className="rounded-xl bg-white p-6 text-center">
              <img src={logo} alt={name} className="mx-auto h-12 object-contain" />
              <h3 className="mt-3 text-sm font-semibold text-dark">{name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray">{text}</p>
              <Button variant="outlineDark" href="#valuation" className="mt-5">{button}</Button>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle center tag="Popular models" title="The ranges and models we search for most" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => <ImageCard key={m.title} {...m} />)}
        </div>
      </Section>

      <CtaBanner withCall title="Need Help Valuing Your Truck?" text="Not sure where your truck fits? Share its details and our team can help you understand the next steps." />

      <Section>
        <SectionTitle center tag="Extensive experience" title="Extensive experience in appraising used trucks" />
        <FeatureGrid items={experience} cols={3} variant="gray" />
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
