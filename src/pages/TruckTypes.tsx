import {
  ChartNoAxesColumn,
  CircleQuestionMark,
  Star,
} from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import Tag from "../components/common/Tag";
import Button from "../components/common/Button";
import ImageText from "../components/common/ImageText";
import Steps from "../components/common/Steps";
import TruckTypeTabs from "../components/common/TruckTypeTabs";
import TruckLinkGrid from "../components/common/TruckLinkGrid";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import bg from "../assets/hero-background/background9.png";
import image from "../assets/image9.png";
import image2 from "../assets/image-5.png";
import step1 from "../assets/SVG (7).png";
import step3 from "../assets/step3.png";
import step2 from "../assets/search.png";

const info = [
  { icon: CircleQuestionMark, title: "No Need to Know Everything", text: "You can start by sharing the basic information you have about your truck. Our team can review the details with you." },
  { icon: ChartNoAxesColumn, title: "A Clearer Valuation", text: "The make, model, year, mileage, equipment, and vehicle condition can help inform the appraisal." },
  { icon: Star, title: "A Competitive Offer", text: "The valuation considers the truck's characteristics and relevant market factors. Final offers depend on the individual vehicle and its condition." },
];

const steps = [
  { image:step1, title: "Share Your Truck Details", text: "Provide the make, model, year, mileage, and other relevant vehicle information." },
  { image:step2, title: "Request a Valuation", text: "Our team reviews the information provided and follows up about your request." },
  { image:step3, title: "Discuss the Sale", text: "If you wish to proceed, discuss the offer, documentation, and arrangements for the transaction." },
];

const faqs = [
  {
    q: "What types of trucks do you buy?",
    a: "We buy a wide range of commercial vehicles, including tractor units, rigid trucks, tipper trucks, crane trucks, tankers, concrete mixer trucks and other specialist vehicles.",
  },
  {
    q: "Do you buy trucks of all makes and models?",
    a: "We consider trucks from different manufacturers, makes and models. Each vehicle is assessed individually based on its specifications, condition and market value.",
  },
  {
    q: "Can I sell an old or high-mileage truck?",
    a: "Yes. We consider older trucks and vehicles with high mileage. Their age and mileage are taken into account during the valuation.",
  },
  {
    q: "Do you buy trucks with mechanical faults or damage?",
    a: "Yes. You can submit details of trucks with mechanical problems or damage. We assess each vehicle based on its current condition.",
  },
  {
    q: "How is my truck's value calculated?",
    a: "We consider factors such as the truck's make, model, age, mileage, specifications, overall condition and current market demand.",
  },
  {
    q: "Can I sell more than one type of truck in a single enquiry?",
    a: "Yes. You can submit details of multiple trucks, even if they belong to different categories. Our team will review each vehicle individually.",
  },
  {
    q: "How do I get an offer for my truck?",
    a: "Complete our online valuation form with your truck's details and photographs. Our team will review the information and contact you to discuss a potential offer.",
  },
];

export default function TruckTypes() {
  return (
    <>
      <Hero
        tag="Explore truck types"
        title="We Buy All Types of Trucks"
        text="From heavy-duty transport vehicles to specialist commercial trucks, explore the vehicle categories we consider for valuation."
        image={bg}
        primaryLabel="Get a Truck Valuation"
        badges={["All Truck Types", "Expert Valuation", "Professional Support"]}
      />

      <Section className="mb-18 md:mb-[110px]">
        <ImageText
          imageLeft
          tag="Find your truck category"
          title="Every Truck Has Its Own Category"
          text="Truck configuration, intended use, equipment, and condition can help determine the right starting point for a valuation. Explore the categories below to find the type that best matches your vehicle."
          image={image}
          button={{ label: "Explore Truck Types", href: "#types" }}
        />
      </Section>

      <TruckTypeTabs />

      <Section className="mb-18 md:mb-[110px]">
        <SectionTitle center tag="Find your vehicle" title="Explore Specific Truck Types" />
        <TruckLinkGrid />
      </Section>

      <CtaBanner title="Need Help Identifying Your Truck?" text="Not sure which category matches your vehicle? Contact our team or request a valuation to discuss your truck's details." />

      <Section>
        <div className="grid gap-[30px] lg:grid-cols-2">
          <div>
            <Tag>Understanding your vehicle</Tag>
            <h2 className="mt-[15px] text-2xl font-medium text-navy md:text-[40px] leading-[40px]">How Do We Value Your Truck?</h2>
            <p className="mt-[15px] text-[16px] leading-[28px]">Different trucks have different configurations and uses. Sharing accurate vehicle details helps our team understand your truck and review your valuation request.</p>
            <img src={image2} alt="" className="mt-6 h-[220px] w-full rounded-[12px] object-cover md:h-[263px]" />
          </div>
          <div className="space-y-5">
            {info.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-5 rounded-[12px] bg-light p-5">
                <span className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Icon size={21} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-[20px] leading-[20px] font-medium text-dark">{title}</h3>
                  <p className="mt-4 text-[16px] leading-[28px] text-[#3B3F45]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionTitle center tag="Simple steps" title="Selling Your Truck Can Be Straightforward" />
        <Steps items={steps} />
        <div className="mt-8 text-center">
          <Button href="/get-a-free-valuation#valuation">Get a Truck Valuation</Button>
        </div>
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
