import { Award, Eye, CircleCheckBig , Map, Search, Truck, ClipboardCheck, Users, Zap } from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import CtaBanner from "../components/common/CtaBanner";
import TruckLinkGrid from "../components/common/TruckLinkGrid";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import { defaultFaqs } from "../data/common";
import PillCheckList from "../components/common/PillCheckList";
import bg from "../assets/hero-background/background7.png"
import image from "../assets/img5.png";
import truck from "../assets/truck6.png";
import file from "../assets/Container (7).png";
import message from "../assets/Container (8).png";
const stats = [
  ["20+", "Years of Experience"],
  ["Spain", "Nationwide Coverage"],
  ["All", "Types of Trucks"],
];

const expertise = [
  { icon: Truck, title: "Commercial Vehicle Knowledge", text: "Experience evaluating different types of trucks and commercial vehicles across a wide range of makes, models and configurations." },
  { icon: ClipboardCheck, title: "Professional Valuations", text: "Consideration of vehicle condition, specifications, equipment and relevant market factors when assessing each truck." },
  { icon: Users, title: "Individual and Fleet Sales", text: "Support for individual truck owners, transport professionals and businesses managing fleets of commercial vehicles." },
  { icon: Map, title: "Nationwide Service", text: "Support for truck sellers across Spain, subject to the company's service and collection arrangements for each vehicle." },
];

const values = [
  { icon: Eye, title: "Absolute Transparency", text: "We explain our valuation approach and communicate the relevant conditions, informed decisions without surprises." },
  { icon: Zap, title: "Speed and Agility", text: "We aim to make the process efficient, coordinating the valuation and the next steps without unnecessary complexity or delay." },
  { icon: Award, title: "Technical Professionalism", text: "We consider each vehicle's configuration, condition and equipment to ensure a suitable valuation, not just its age or mileage." },
];

const steps = [
  { image:file, title: "Tell Us About Your Truck", text: "Share the make, model, year, mileage, condition and relevant photographs of your truck." },
  { icon: Search, title: "Receive a Professional Assessment", text: "Our team reviews the information provided to evaluate the vehicle and prepare a suitable offer." },
  { image: message, title: "Review the Offer", text: "Discuss the offer and clarify the conditions and next steps before making your decision." },
  { icon: CircleCheckBig, title: "Complete the Sale", text: "Once the offer is accepted, coordinate the required documentation, payment and collection arrangements." },
];

const faqs = [
  {
    q: "If I fill out the form, am I obligated to accept the offered price?",
    a: "No. Filling out the form does not commit you to accepting our offer for your truck. With our personalised service, you can negotiate the price openly and transparently. If we don't reach an agreement, there's nothing to worry about; your data will not be stored.",
  },
  {
    q: "If the truck is in a remote location or has mechanical problems, will the price or costs change?",
    a: "If the truck is located a long distance from our facilities or requires special recovery services because it is damaged, logistics costs will increase. As these are direct operating expenses for our company, the purchase price will be adjusted to reflect and cover the additional collection and transportation costs.",
  },
  {
    q: "Is the price based on the truck's current condition? Can you reduce the offer if you find undeclared damage?",
    a: "Our offer is based on the expectation that the truck is in normal condition for its age and mileage. If the physical inspection reveals serious undeclared damage affecting its functionality or safety, such as deep chassis corrosion, poor tyre condition, significant oil leaks or major mechanical faults, the price will be adjusted.",
  },
  {
    q: "Am I released from future responsibilities, such as breakdowns, fines or outstanding road taxes, once the agreement is signed?",
    a: "Yes. You are released from future responsibility for breakdowns, failures or damage to the truck once the purchase is formalised and ownership is transferred. Our company immediately assumes ownership of the vehicle for administrative purposes. However, as the seller, you remain responsible for paying any outstanding road tax for the current year.",
  },
  {
    q: "How is ownership transferred if the truck was purchased through credit, leasing or renting?",
    a: "For trucks acquired through leasing or renting, any ownership reservation must be cancelled before ownership can be transferred. This involves two key steps: first, requesting a full payment settlement letter from the financing company to settle the outstanding debt; second, registering and cancelling the charge with the Movable Property Registry (Registro de Bienes Muebles).",
  },
  {
    q: "Can I sell you a truck for spare parts? Will I remain responsible, and do I need to make sure it is registered?",
    a: "We do not purchase trucks intended exclusively for spare parts. Our business focuses on acquiring complete and functional vehicles, including trucks with repairable faults. If you want to sell a truck exclusively for dismantling or scrap, we recommend contacting a vehicle scrapyard or an authorised treatment centre (CAT).",
  },
];


export default function AboutUs() {
  return (
    <>
      <Hero
        tag="About CompramosTuCamión"
        title="Your Trusted Partner in Used Truck Buying"
        text="With over 20 years of experience, we help truck owners sell with confidence through transparent valuations and professional support."
        image={bg}
        primaryLabel="Sell Your Truck"
        secondary={{ label: "Explore Our Story", href: "#story" }}
        badges={["20+ Years of Experience", "Transparent Valuation", "Professional Support"]}
      />

      <Section>
        <ImageText
          imageLeft
          tag="Who we are"
          title="Specialists in Buying Used Trucks Across Spain"
          text={[
            "CompramosTuCamión.es is a Spanish company specialising in the purchase of used trucks and commercial vehicles. With more than 20 years of experience in the industry, we help private sellers, transport professionals and businesses navigate the truck-selling process more straightforwardly and with greater confidence.",
            "Our team focuses on professional valuations, transparent communication and a straightforward process designed around each vehicle and seller's needs.",
          ]}
          image={image}
          button={{ label: "Get a Free Valuation" }}
          imageClassName="!h-[705px]"
        >
          <PillCheckList items={["Professional truck valuations", "Clear and transparent communication", "Support with the selling process and documentation", "Experience with a wide range of commercial vehicles"]} />
        </ImageText>
      </Section>

      <Section id="story">
        <ImageText
          tag="Our story"
          title="Making Truck Selling Simpler and More Transparent"
          text={[
            "Selling a used truck can involve complicated decisions, time-consuming paperwork and uncertainty about its value. CompramosTuCamión.es was built around a clear objective: to make the process more straightforward for truck owners, independent transport professionals and logistics companies.",
            "By combining industry experience with a professional valuation process, we help sellers understand their options, receive a considered offer and move forward with greater clarity.",
          ]}
          image={truck}
        >
         <div className="grid grid-cols-3 gap-4 border-t border-[#E7E7E8] pt-[27px]">
  {stats.map(([value, label]) => (
    <div
      key={label}
      className="relative pr-3 sm:pr-6 after:absolute after:right-0 after:top-1/2 after:h-10 after:w-px after:-translate-y-1/2 after:bg-[#E7E7E8] last:after:hidden"
    >
      <p className="text-[24px] leading-[24px] font-semibold text-primary">{value}</p>
      <p className="mt-[4px] text-[14px] leading-[14px] text-[#6C6F73]">{label}</p>
    </div>
  ))}
</div>
        </ImageText>
      </Section>

      <Section className="mb-18 md:mb-[110px]">
        <SectionTitle center tag="Our expertise" title="Experience That Understands Every Truck" />
        <FeatureGrid items={expertise} cols={4} variant="white" gapX="gap-[24px]" />
      </Section>

      <CtaBanner
        title="Making Used Truck Sales Fairer, Simpler and More Transparent"
        text="Our mission is to provide a straightforward, transparent and professional way to sell used commercial vehicles throughout Spain, helping sellers navigate valuation, documentation and the next steps with confidence."
      />

      <Section>
        <SectionTitle center tag="What guides us" title="The Values Behind Every Truck Purchase" />
        <FeatureGrid items={values} cols={3} variant="gray" gapX="gap-[24px]"/>
      </Section>

      <Section>
        <SectionTitle center tag="Our process" title="A Clear Process from Valuation to Sale" />
        <Steps items={steps} cols={4} />
      </Section>

      <Section>
        <SectionTitle center tag="Our specialities" title="Experience Across Different Types of Trucks" />
        <TruckLinkGrid />
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
