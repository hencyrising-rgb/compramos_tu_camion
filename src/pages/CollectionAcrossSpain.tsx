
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
  { q: "In which areas of Spain does compramostucamion.es offer coverage?",
     a: "We offer comprehensive appraisal and purchase services for commercial vehicles throughout the Iberian Peninsula (Spain) . We travel directly to any province and autonomous community, including key logistics hubs such as Madrid, Catalonia (Barcelona), Andalusia (Seville), the Valencian Community, Galicia, and the Basque Country, for free vehicle inspection and collection.Our local service eliminates the need for the carrier or company to move the heavy vehicle out of their province, managing the entire process in person at their own base or branch." },
  { q: "Is it better to sell used trucks to specialized companies or to individuals?",
     a: "Selling used trucks to companies specializing in industrial sales is safer, faster, and more profitable than selling to private individuals. While selling to a private individual often involves months of waiting, haggling, the risk of non-payment, and external administrative costs, a specialized company offers an immediate technical valuation, handles 100% of the DGT (Spanish Traffic Authority) paperwork, and guarantees payment before you take possession of the truck.By selling to a professional like compramostucamion.es , you ensure that the vehicles civil liability is transferred instantly through a regulated sales contract, avoiding future claims for hidden defects, a very common problem in transactions between individuals." },
  { q: " Is it worth using Compramostucamion to sell used trucks in my area?",
     a: "Yes, using compramostucamion.es 's service in your area is worthwhile because it combines the advantages of a national network with the speed of local service. We come to your exact location to perform the physical inspection of the vehicle, eliminating mileage costs and the need to hire trailers to move the truck to a distant appraisal center.Furthermore, by understanding the export market and the demand in each autonomous community, we offer you a valuation tailored to the reality of your region, guaranteeing transparent treatment, immediate payment, and vehicle collection at no extra charge to you." },
  { q: "How is the truck collected once the offer has been accepted in my town?",
     a: "Once you confirm acceptance of our binding offer and immediate payment is processed via bank transfer (or OMF), our team coordinates the collection logistics from our headquarters. We dispatch an authorized driver or a car carrier directly to your base or workshop anywhere in Spain within an agreed timeframe of 24 to 48 hours, without you having to worry about any logistical costs." },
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
