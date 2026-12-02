import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid, { type Feature } from "../components/common/FeatureGrid";
import PillCheckList from "../components/common/PillCheckList";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";

import bg from "../assets/hero-background/background1.png";
import truck from "../assets/truck.png";
import svg from "../assets/SVG (1).png";
import svg1 from "../assets/SVG (2).png";
import svg2 from "../assets/SVG.png";
import svg3 from "../assets/SVG (3).png";
import svg4 from "../assets/SVG (4).png";
import svg5 from "../assets/SVG (5).png";

import truck2 from "../assets/truck2.png";
import img from "../assets/img (1).png";
import img2 from "../assets/img (2).png";


const support = [
  {
    image: svg2,
    title: "Fleet-Focused Support",
    text: "Guidance for businesses looking to sell one or more commercial vehicles, with dedicated support throughout the process.",
  },
  {
    image: svg,
    title: "Clear Valuation Process",
    text: "A structured review of vehicle details to help determine an appropriate offer based on relevant market considerations.",
  },
  {
    image: svg1,
    title: "Practical Sale Coordination",
    text: "Support with understanding the documentation required and discussing collection arrangements.",
  },
];

const simpler: Feature[] = [
  {
    image: svg5,
    title: "Fair Valuation",
    text: "The offer is reviewed in relation to the vehicle details and relevant market considerations to provide an appropriate assessment.",
  },
  {
    image: svg3,
    title: "Straightforward Process",
    text: "Understand the information required and the steps involved in progressing a sale, with clear guidance at each stage.",
  },
  {
    image: svg4,
    title: "Payment and Documentation",
    text: "Receive clear information about the agreed sale terms and required paperwork before proceeding with the transaction.",
  },
];

const faqs = [

  {
    q: "Can I sell multiple trucks at once?",
    a: "Yes. We can assess multiple trucks as part of a single enquiry. Share your fleet details with us, and our team will review them.",
  },
  {
    q: "Do you buy trucks from transport companies and businesses?",
    a: "Yes. We work with transport companies, logistics businesses, fleet operators and other commercial businesses looking to sell their trucks.",
  },
  {
    q: "Can I sell only part of my fleet?",
    a: "Yes. You don't need to sell your entire fleet. We can assess individual vehicles or selected trucks based on your needs.",
  },
  {
    q: "How is the value of a fleet calculated?",
    a: "Each truck is assessed based on its make, model, age, mileage, condition and current market value. The number of vehicles and their specifications are also considered.",
  },
  {
    q: "Can you arrange collection for multiple trucks?",
    a: "Yes. Our team coordinates collection arrangements for multiple vehicles. The details and schedule can be discussed with our team.",
  },
  {
    q: "Do I need to prepare each truck before selling?",
    a: "Not necessarily. Share the current condition and available details of each vehicle so we can assess your fleet and discuss the next steps.",
  },
]

export default function BusinessFleetSales() {
  return (
    <>
      <Hero
        tag="Business & fleet sales"
        title="Sell Your Business Fleet With Confidence"
        text="Selling company trucks or updating your fleet? Get a professional valuation and support tailored to your business."
        image={bg}
        badges={["Fleet Expertise", "Fair Valuation", "Professional Support"]}
      />

      <Section>
        <ImageText
          tag="Business truck sales"
          title="A Straightforward Way to Sell Your Company Trucks"
          text="Selling company vehicles can be part of fleet renewal, operational changes, or a decision to dispose of surplus trucks. Our team helps you understand the appraisal process and the steps involved in selling your vehicles."
          image={truck}
          button={{ label: "Get a Fleet Valuation" }}
        />
      </Section>

    <Section>
  <SectionTitle
    center
    tag="Why work with us"
    title="Support for Your Business Truck Sales"
  />

  <FeatureGrid items={support} cols={3} variant="gray" gapX="gap-[24px]" />
</Section>

      <Section 
      className="mb-18 md:mb-[110px]">
  <ImageText
    imageLeft
    tag="Your business, your needs"
    title="Truck Sales That Fit Your Business Needs"
    text="Whether you are replacing older vehicles, adjusting your operations, or selling trucks you no longer require, our team can help you understand your options and the next steps."
    image={truck2}
  >
    <PillCheckList
      items={[
        "A clear and straightforward selling process",
        "Guidance with the required documentation",
        "Support throughout the appraisal and sale",
      ]}
    />
  </ImageText>
</Section>
      <CtaBanner withCall title="Personalized Support for Your Fleet" text="Have questions about selling your company trucks? Contact our team to discuss your vehicles and the next steps." />

      
<Section>
  <SectionTitle
    center
    tag="Sale of used trucks"
    title="Sale of used trucks for companies"
  />

  <div className="flex flex-col gap-[30px] lg:flex-row">
    {/* First Image */}
    <img
      src={img2}
      alt=""
      className="h-[350px] w-full rounded-2xl object-cover sm:h-[450px] lg:h-[584px] lg:w-[55%] lg:shrink-0 xl:w-[710px]"
    />

    {/* Right Content */}
    <div className="flex min-w-0 flex-1 flex-col gap-[30px] item-center justify-between">
      <div className="space-y-[15px] text-[16px] leading-[28px]">
        <p>
          In the business sector, truck sales are a strategic decision.
          Companies seek a fast and efficient process.
        </p>

        <p>
          We understand that time is money. That's why we've optimized
          every step so that selling used trucks doesn't interfere with
          your business operations. Simplify your fleet management.
        </p>

        <p className="font-semibold text-[#3B3F45] leading-[28px]">
          We buy your trucks, regardless of make, model, or condition.
        </p>
      </div>

      {/* Second Image */}
      <img
        src={img}
        alt=""
        className="h-[280px] w-full rounded-2xl object-cover sm:h-[355px]"
      />
    </div>
  </div>
</Section>


      <Section>
        <SectionTitle center tag="A clearer selling process" title="Make Your Next Fleet Sale Simpler" />
        <FeatureGrid items={simpler} cols={3} variant="white" />
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
