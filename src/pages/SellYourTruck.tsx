import { BarChart3, CircleCheck, FilePen, FileText, Handshake, MapPin, Phone, UserCheck, Eye, ShieldCheck } from "lucide-react";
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

const steps = [
  { icon: FilePen, title: "Share Your Truck Details", text: "Tell us about your truck, including its make, model, registration year and mileage. You can do this quickly online or by phone." },
  { icon: Phone, title: "Receive a Valuation", text: "Our team reviews the information you provide and contacts you to discuss your truck's valuation and answer any questions." },
  { icon: Handshake, title: "Complete the Sale", text: "If you agree to the offer, our team will guide you through the next steps, documentation, and collection arrangements." },
];

const guidance = [
  { icon: UserCheck, title: "Professional Guidance", text: "Our experienced team is available to answer your questions and explain each step of the selling process clearly." },
  { icon: Eye, title: "Clear and Transparent Process", text: "We explain how valuations are made and what to expect so there are no surprises during the sale." },
  { icon: ShieldCheck, title: "Support With the Sale", text: "From initial valuation to final collection, our team is available to support you throughout the entire selling journey." },
];

const simple = [
  { icon: BarChart3, title: "Fair Truck Valuation", text: "Receive an offer based on your truck's details and market considerations." },
  { icon: CircleCheck, title: "Straightforward Process", text: "Understand the next steps without unnecessary complications or delays." },
  { icon: FileText, title: "Paperwork Support", text: "Get guidance with the documentation needed for the sale of your vehicle." },
  { icon: MapPin, title: "Convenient Collection", text: "Discuss collection arrangements with our team at a time that suits you." },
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
      {/* TODO: Set the page-specific hero image when the correct asset is available. */}
      <Hero
        tag="Private truck sellers"
        title="Sell Your Truck Privately, Without the Hassle"
        text="Sell your used truck with confidence. Get a fair valuation, a straightforward selling process, and professional support from our team."
        image=""
        secondary={{ label: "How It Works", to: "/how-it-works" }}
        badges={["No Obligation", "Fair Valuation", "Professional Support"]}
      />

      <Testimonials />
      <ValuationSection />

      <Section>
        <SectionTitle center tag="The process" title="Sell Your Truck in Three Simple Steps" />
        <Steps items={steps} />
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-4">
          <div>
            <Tag>Why choose us</Tag>
            <h2 className="mt-3 text-2xl font-medium text-navy md:text-3xl">A More Straightforward Way to Sell Your Truck</h2>
            <p className="mt-3 text-sm">Selling a commercial vehicle can involve several steps. Our team helps you understand the process and guides you through the valuation and sale.</p>
            <Button href="#valuation" className="mt-6">Get a Free Valuation</Button>
          </div>
          <div className="lg:col-span-3">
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
