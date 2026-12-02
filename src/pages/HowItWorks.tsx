import { ClipboardCheck, FileText,  Truck, UserCheck  } from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import PillCheckList from "../components/common/PillCheckList";
import Faq from "../components/common/Faq";
import bg from "../assets/hero-background/background6.png";
import handshake from "../assets/step3.png";
import call from "../assets/SVG (6).png";
import document from "../assets/document2.png";


const steps = [
  { icon: FileText, title: "Tell Us About Your Truck", text: "Fill in our valuation form with your truck's basic details, including its make, model, year, mileage and condition. Add a few photos to help us understand your vehicle better." },
  { image: call, title: "Get a Professional Offer", text: "Our team reviews the information you provide and assesses your truck based on its specifications, condition and current market value. We'll get in touch with you to discuss our offer." },
  { image: handshake, title: "We Handle the Next Steps", text: "Once you accept our offer, we'll guide you through the required paperwork and arrange a convenient collection for your truck. Our team will support you throughout the process." },
];

const why = [
  { icon: ClipboardCheck, title: "Professional Truck Valuation", text: "We assess your truck's condition, specifications and relevant details to provide a professional valuation based on the vehicle." },
  { icon: UserCheck, title: "Clear and Transparent Terms", text: "Understand the offer, selling conditions and next steps with clear communication throughout the process." },
  { icon: FileText, title: "Paperwork and Documentation", text: "We guide you through the required paperwork and administrative procedures involved in the vehicle transfer." },
  { icon: Truck, title: "Collection Arrangements", text: "We coordinate the collection process with you, helping make the final stage of selling your truck straightforward." },
];

const faqs = [
  {
    q: "How long does it take to sell my truck?",
    a: "The time may vary depending on your truck's details, condition and documentation. Once we review your information, our team will guide you through the next steps.",
  },
  {
    q: "Is the truck valuation free?",
    a: "Yes. You can request a free valuation without any obligation to accept our offer.",
  },
  {
    q: "What information do I need to provide to get a valuation?",
    a: "You'll need to share your truck's make, model, registration year, mileage and condition. Recent photographs can also help us assess your vehicle.",
  },
  {
    q: "What happens after I receive the valuation?",
    a: "Our team will contact you to discuss the offer. If you decide to accept it, we'll guide you through the paperwork and arrange the collection.",
  },
  {
    q: "Do I need to deliver my truck, or can you collect it?",
    a: "We can arrange collection at an agreed location. Contact our team to discuss the collection arrangements for your vehicle.",
  },
  {
    q: "When will I receive payment for my truck?",
    a: "Payment arrangements will be discussed and confirmed before completing the sale. Our team will explain the process so you know what to expect.",
  },
];
export default function HowItWorks() {
  return (
    <>
      {/* TODO: Set the page-specific hero image when the correct asset is available. */}
      <Hero
        tag="Simple and transparent process"
        title="Sell Your Truck in 3 Simple Steps"
        text="Selling your truck doesn't have to be complicated. Share your details, receive a professional valuation and complete the sale with support from our team."
        image={bg}
        badges={["No Obligation", "Fast Process", "Anywhere in Spain"]}
      />

      <Section className="mb-18 md:mb-[110px]">
        <SectionTitle center tag="How it works" title="Three Steps to Sell Your Truck" text="From the first enquiry to collection, we make selling your truck straightforward." />
        <Steps items={steps} />
      </Section>

      <Section bg="light" className="pb-18 md:pb-[110px]">
        <SectionTitle center tag="Sell with confidence" title="A Straightforward Way to Sell Your Truck" text="We focus on making every step clear, convenient and professional, so you know what to expect from the beginning." />
        <FeatureGrid items={why} cols={4} variant="plain" />
      </Section>

    <Section className="">
  <ImageText
    tag="Get started"
    title="Help Us Understand Your Truck"
    text="To provide a more accurate valuation, share as much information as possible about your vehicle."
    image={document}
    button={{ label: "Get a Free Valuation" }}
  >
    <PillCheckList
      items={[
        "Truck make and model",
        "Registration year",
        "Mileage",
        "Vehicle condition",
        "Mechanical issues, if any",
        "Recent photographs",
        "Your contact details",
      ]}
    />
  </ImageText>
</Section>

      <Faq items={faqs} />
    </>
  );
}
