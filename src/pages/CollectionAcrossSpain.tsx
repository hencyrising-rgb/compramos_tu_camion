
import Hero from "../components/common/Hero";
import hero from "../assets/hero-background/background10.png";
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
import truck from "../assets/truck4.png";
import step1 from "../assets/step1.png";
import step2 from "../assets/Frame (9).png";
import step3 from "../assets/Frame (10).png";
import step4 from "../assets/Frame (11).png";
import image from "../assets/Frame (12).png";
import image2 from "../assets/Frame (13).png";
import image3 from "../assets/Frame (14).png";
import image4 from "../assets/Frame (15).png";




const why = [
  { image:image, title: "Secure Payment", text: "Clear payment terms and a reliable transaction process, so you know exactly what to expect at every stage." },
  { image:image2, title: "Professional Valuation", text: "An assessment based on your truck's condition, specifications and current market value." },
  { image:image3, title: "Paperwork Assistance", text: "Guidance through the documentation process, helping you avoid complications." },
  { image:image4, title: "Nationwide Coverage", text: "Support for sellers across our service areas in Spain, from the Mediterranean coast to Andalusia." },
];

const steps = [
  { image:step1, title: "Get your truck appraised", text: "Provide the make, model, year, mileage and other relevant vehicle information." },
  {image:step2, title: "Specify one for an evaluation", text: "If you accept the offer, our team will conduct a thorough evaluation of your truck at your home." },
  { image:step3, title: "Receive a personalized offer", text: "We will offer you a cost-effective deal tailored to the condition and potential of your truck." },
  { image:step4, title: "Get the best profit", text: "You will receive immediate cash payment, and you can leave the rest of the arrangements and procedures in our hands." },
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

      <Section className="mb-18 md:mb-[110px]">
        <ImageText
          tag="Our service area"
          title="Where to Sell Your Used Truck with Confidence"
          text={[
            "CompramosTuCamión.es provides a professional, transparent truck-buying service across the main regions of Spain. We offer straightforward valuations based on the actual condition, specifications and market value of your vehicle.",
            "Whether you are a private seller, a business owner or managing a fleet, our team is ready to guide you through the process from first contact to final transfer. No unnecessary delays, no hidden conditions.",
          ]}
          image={truck}
          button={{ label: "Get a Free Valuation" }}
        />
      </Section>

      <Section bg="light" className="pb-18 md:pb-[110px]">
        <SectionTitle center tag="Why choose us" title="Why Sell Your Truck to Us?" />
        <FeatureGrid items={why} cols={4} variant="white"  gapX="gap-[24px]" />
      </Section>
<Section className="mb-18 md:mb-[110px]">
  <SectionTitle
    center
    tag="Why sell directly to us?"
    title="Why Is Selling Your Truck with Us the Smartest Choice?"
  />

  <ComparisonTable
    columns={[
      "We Buy Your Truck",
      "Concessionaire",
      "Individuals",
    ]}
    rows={compareRows}
  />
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
