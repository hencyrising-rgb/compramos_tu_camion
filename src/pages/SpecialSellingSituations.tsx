import { BuildingComplex, HeartHandshake, Shield  } from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import PillCheckList from "../components/common/PillCheckList";
import bg from "../assets/hero-background/background3.png";
import truck from "../assets/truck3.png";
import team from "../assets/team.png";
import icon1 from "../assets/SVG (9).png"
import icon2 from "../assets/SVG (10).png"
import SituationCards from "../components/common/SituationCards";
import icon4 from "../assets/SVG (9).png";
import icon3 from "../assets/SVG (11).png";



const situations = [
  { image: icon3, title: "Retirement", text: "Planning to retire from the transport industry? Explore the steps involved in selling your truck as part of your transition.", button: "Discuss Your Sale" },
  { icon: BuildingComplex, title: "Business Closure", text: "Closing or restructuring your business? Get guidance on the information needed to discuss selling your commercial vehicle.", button: "Explore Options" },
  { icon: HeartHandshake, title: "Illness or Personal Circumstances", text: "If health or personal circumstances make managing your truck difficult, contact our team to discuss the selling process and available support.", button: "Contact Our Team" },
  { image:icon4, title: "Outstanding Debt or Vehicle Liens", text: "If your truck has an outstanding finance balance or lien, the available options depend on the specific situation. Contact our team before proceeding.", button: "Discuss Your Situation" },
];

const legal = [
  { image:icon2, title: "Forget about the DGT", text: "Selling heavy goods vehicles involves complex procedures. When you entrust the sale of your truck to us, you can forget about the DGT (Spanish Traffic Authority), cumbersome ownership transfers, canceling liens, and sales notifications." },
  { icon:Shield, title: "Guaranteed Security", text: "We guarantee a secure truck sale, with immediate payment via bank transfer or your preferred method. Zero risk of non-payment, bounced checks, installment payments, or fraud." },
  { image:icon1, title: "Legal support", text: "We work with specialized agencies in Spain to ensure all documentation is legally compliant, the specific circumstances. Simplify your processes and keep up-to-date with all regulations, giving you complete peace of mind." },
];

const faqs = [
  { q: "Can I sell a truck with mechanical problems?", a: "Yes. You can contact us even if your truck has mechanical faults. Share details of the problem and its current condition so we can assess it." },
  { q: "Can I sell a truck that is under an embargo?", a: "It depends on the situation. Contact our team to explain your circumstances and we will tell you what is possible." },
  { q: "Can I sell an inherited truck?", a: "Yes. Our team can explain the documentation usually needed in this situation." },
  { q: "Can I sell my truck if I am retiring from the transport business?", a: "Yes. We can help you understand the steps involved in selling your truck." },
  { q: "Can I sell a truck that is no longer in working condition?", a: "Tell us about its condition in the valuation form and our team will review the options with you." },
  { q: "What if I don't have all the truck documents?", a: "Contact us and explain what you have. We will tell you what is needed to move forward." },
];

export default function SpecialSellingSituations() {
  return (
    <>
      {/* TODO: Set the page-specific hero image when the correct asset is available. */}
      <Hero
        tag="Special selling situations"
        title="Selling Your Truck in a Difficult Situation?"
        text="Facing a difficult situation? Get professional guidance to sell your truck with confidence."
        image={bg}
        badges={["Flexible Solutions", "Expert Guidance", "Hassle-Free Process"]}
      />

      <Section className="mb-18 md:mb-[110px]">
        <ImageText
          imageLeft
          tag="Support when you need it"
          title="A Clearer Way Forward for Your Truck Sale"
          text="Selling a commercial vehicle can become more complicated when personal circumstances or business changes are involved. We help you understand the process, review your truck details, and discuss the next steps based on your situation."
          image={truck}
          button={{ label: "Get a truck appraisal now" }}
        />
      </Section>

      <Section bg="light" className="pb-18 md:pb-[110px]">
  <SectionTitle center tag="How we can help" title="Solutions for Different Selling Situations" />
  <SituationCards items={situations} />
</Section>

      <Section className="pb-18 md:pb-[110px]">
        <ImageText
          tag="Your business, your needs"
          title="Every Situation Deserves a Clear Explanation"
          text="You do not need to know every step before contacting us. Share the basic details of your truck and explain your circumstances. Our team can help you understand the information needed to assess your request."
          image={team}
        >
          <PillCheckList items={["Explain your circumstances to our team", "Understand the information needed for your valuation", "Discuss the documentation and next steps for your situation"]} />
        </ImageText>
      </Section>

      <CtaBanner withCall title="Need to Discuss Your Situation?" text="Contact our team to explain your circumstances and find out what information may be needed to review your truck sale." />

      <Section>
        <SectionTitle center tag="Secure and legal sale" title="Forget the Paperwork: 100% Secure and Legal Sale" />
        <FeatureGrid items={legal} cols={3} variant="gray" />
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
