import {
  CircleCheckBig,
  ChartNoAxesColumn,
  FileText,
  MapPin,
  UserCheck,
  Eye,
} from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";
import Tag from "../components/common/Tag";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import background from "../assets/background2.png";
import step3 from "../assets/step3.png"
import step2 from "../assets/SVG (6).png";
import step1 from "../assets/SVG (7).png";
import icon from "../assets/SVG (8).png";



const steps = [
  {
    image: step1,
    title: "Share Your Truck Details",
    text: "Tell us about your truck, including its make, model, registration year and mileage. You can do this quickly online or by phone.",
  },
  {
    image: step2,
    title: "Receive a Valuation",
    text: "Our team reviews the information you provide and contacts you to discuss your truck's valuation and answer any questions.",
  },
  {
    image: step3,
    title: "Complete the Sale",
    text: "If you agree to the offer, our team will guide you through the next steps, documentation, and collection arrangements.",
  },
];


const guidance = [
  { icon: UserCheck, title: "Professional Guidance", text: "Our experienced team is available to answer your questions and explain each step of the selling process clearly." },
  { icon: Eye, title: "Clear and Transparent Process", text: "We explain how valuations are made and what to expect so there are no surprises during the sale." },
  { image:icon, title: "Support With the Sale", text: "From initial valuation to final collection, our team is available to support you throughout the entire selling journey." },
];

const simple = [
  {
    icon: ChartNoAxesColumn,
    iconColor: "#F17612",
    title: "Fair Truck Valuation",
    text: "Receive an offer based on your truck's details and market considerations.",
  },
  {
    icon: CircleCheckBig,
    iconColor: "#092B55",
    title: "Straightforward Process",
    text: "Understand the next steps without unnecessary complications or delays.",
  },
  {
    icon: FileText,
    iconColor: "#F17612",
    title: "Paperwork Support",
    text: "Get guidance with the documentation needed for the sale of your vehicle.",
  },
  {
    icon: MapPin,
    iconColor: "#092B55",
    title: "Convenient Collection",
    text: "Discuss collection arrangements with our team at a time that suits you.",
  },
];

const faqs = [
  { q: "How can I sell my truck as a private owner?", a: "As a private owner, you can sell your truck by requesting a free valuation through our website. Our team will review your truck details and contact you to discuss the next steps of the sale." },
  { q: "What information do I need to request a valuation?", a: "We need the make, model, registration year, mileage and general condition of your truck." },
  { q: "How is my truck's value assessed?", a: "We review your truck's specifications, condition and relevant market considerations." },
  { q: "What documents are needed to sell my truck?", a: "The documents depend on your vehicle and situation. Our team will explain what applies to you." },
  { q: "How does payment work?", a: "Our team explains the payment terms when we discuss the offer, before you decide to proceed." },
  { q: "Can you arrange collection of my truck?", a: "Yes. We coordinate collection across Spain at a time that suits you." },
];

export default function SellYourTruck() {
  return (
    <>
     
      <Hero
        tag="Private truck sellers"
        title="Sell Your Truck Privately, Without the Hassle"
        text="Sell your used truck with confidence. Get a fair valuation, a straightforward selling process, and professional support from our team."
        image={background}
        secondary={{ label: "How It Works", to: "/how-it-works" }}
        badges={["No Obligation", "Fair Valuation", "Professional Support"]}
      />

      <Testimonials />
      <ValuationSection />

      <Section>
        <SectionTitle center tag="The process" title="Sell Your Truck in Three Simple Steps" />
        <Steps items={steps} />
      </Section>

      
<Section className="mb-18 md:mb-[110px]">
  <div className="grid grid-cols-1 items-center gap-[25px] lg:grid-cols-[449px_minmax(0,1fr)]">
  

    {/* Left Content */}
    <div>
      <Tag>Why choose us</Tag>

      <h2 className="mt-[15px] text-2xl leading-[36px] font-medium text-navy md:text-[40px] leading-[60px] font-secondary">
        A More Straightforward Way to Sell Your Truck
      </h2>

      <p className="mt-[20px] text-[16px] leading-[26px] text-gray">
        Selling a commercial vehicle can involve several steps. Our team helps
        you understand the process and guides you through the valuation and sale.
      </p>

      <Button href="/get-a-free-valuation#valuation" className="mt-[25px]">
        Get a Free Valuation
      </Button>
    </div>

    {/* Right Feature Cards */}
    <div className="min-w-0 ">
      <FeatureGrid items={guidance} cols={3} variant="plain" />
    </div>

  </div>
</Section>


      <CtaBanner title="Find Out What Your Truck Could Be Worth" text="Share your truck details to begin the valuation process. Our team will review your information and explain the next steps." />

      <Section>
        <SectionTitle center tag="A simpler way to sell" title="Selling Your Truck Should Be Simple" />
        <FeatureGrid items={simple} cols={4} variant="plain" />
      </Section>

      <Faq items={faqs} />
    </>
  );
}
