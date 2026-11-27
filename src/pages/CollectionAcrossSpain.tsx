import { Banknote, Calendar, FilePen, Handshake, Map, Search, Wallet, FileText } from "lucide-react";
import Hero from "../components/common/Hero";
import hero from "../assets/Hero2.png";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import ComparisonTable from "../components/common/ComparisonTable";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";

const why = [
  { icon: Wallet, title: "Secure Payment", text: "Clear payment terms and a reliable transaction process, so you know exactly what to expect at every stage." },
  { icon: Search, title: "Professional Valuation", text: "An assessment based on your truck's condition, specifications and current market value." },
  { icon: FileText, title: "Paperwork Assistance", text: "Guidance through the documentation process, helping you avoid complications." },
  { icon: Map, title: "Nationwide Coverage", text: "Support for sellers across our service areas in Spain, from the Mediterranean coast to Andalusia." },
];

const steps = [
  { icon: FilePen, title: "Get your truck appraised", text: "Provide the make, model, year, mileage and other relevant vehicle information." },
  { icon: Calendar, title: "Specify one for an evaluation", text: "If you accept the offer, our team will conduct a thorough evaluation of your truck at your home." },
  { icon: Handshake, title: "Receive a personalized offer", text: "We will offer you a cost-effective deal tailored to the condition and potential of your truck." },
  { icon: Banknote, title: "Get the best profit", text: "You will receive immediate cash payment, and you can leave the rest of the arrangements and procedures in our hands." },
];

const compareRows = [
  { factor: "Payment security", values: ["Cash only and guaranteed", "Safe", "Risk of scams"] },
  { factor: "DGT Management", values: ["We'll take care of it", "They do it", "It's your responsibility"] },
  { factor: "Speed", values: ["Discharge (average of 48 hours)", "Media (usually several weeks)", "Leave (in some cases months)"] },
  { factor: "Final price", values: ["Competitive", "Low (commercial margins)", "Variable (subject to change)"] },
];

const faqs = [
  { q: "How can I sell my truck as a private owner?", a: "As a private owner, you can sell your truck by requesting a free valuation through our website. Our team will review your truck details and contact you to discuss the next steps of the sale." },
  { q: "What information do I need to request a valuation?", a: "We need the make, model, registration year, mileage and general condition of your truck." },
  { q: "How is my truck's value assessed?", a: "We review your truck's specifications, condition and relevant market considerations." },
  { q: "What documents are needed to sell my truck?", a: "The documents depend on your vehicle and situation. Our team will explain what applies to you." },
  { q: "How does payment work?", a: "Our team explains the payment terms when we discuss the offer, before you decide to proceed." },
  { q: "Can you arrange collection of my truck?", a: "Yes. We coordinate collection across Spain at a time that suits you." },
];

export default function CollectionAcrossSpain() {
  return (
    <>
      <Hero
        tag="Our coverage"
        title="Where Do We Buy Used Trucks in Spain?"
        text="Professional truck buying services across Spain, backed by more than 20 years of experience."
        image={hero}
        primaryLabel="Get a Truck Valuation"
        badges={["Nationwide Coverage", "Professional Valuation", "Trusted Truck Buyers"]}
      />

      <Section>
        <ImageText
          tag="Our service area"
          title="Where to Sell Your Used Truck with Confidence"
          text={[
            "CompramosTuCamión.es provides a professional, transparent truck-buying service across the main regions of Spain. We offer straightforward valuations based on the actual condition, specifications and market value of your vehicle.",
            "Whether you are a private seller, a business owner or managing a fleet, our team is ready to guide you through the process from first contact to final transfer. No unnecessary delays, no hidden conditions.",
          ]}
          image="/images/truck-road.jpg"
          button={{ label: "Get a Free Valuation" }}
        />
      </Section>

      <Section bg="light">
        <SectionTitle center tag="Why choose us" title="Why Sell Your Truck to Us?" />
        <FeatureGrid items={why} cols={4} variant="white" />
      </Section>

      <Section>
        <SectionTitle center tag="Why sell directly to us?" title="Why Is Selling Your Truck with Us the Smartest Choice?" />
        <ComparisonTable columns={["We Buy Your Truck", "Concessionaire", "Individuals"]} rows={compareRows} />
      </Section>

      <CtaBanner title="Need Help Identifying Your Truck?" text="Not sure which category matches your vehicle? Contact our team or request a valuation to discuss your truck's details." />

      <Section>
        <SectionTitle center tag="How it works" title="How Does Selling Your Truck Work?" />
        <Steps items={steps} cols={4} />
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
