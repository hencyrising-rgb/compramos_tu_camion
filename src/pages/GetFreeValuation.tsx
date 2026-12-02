
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  Camera,
  FileText,
  Info,
  MessageCircle,
  Search,
  Settings,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";

import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import RecentPurchases from "../components/common/RecentPurchases";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import PillCheckList from "../components/common/PillCheckList";

import { defaultFaqs } from "../data/common";

import bg from "../assets/hero-background/background8.png";
import image from "../assets/image 49.png";
import icon from "../assets/SVG (14).png";

const why = [
  {
    icon: Wrench,
    title: "Vehicle Condition and Equipment",
    text: "Consider the vehicle's condition, specifications and installed equipment when assessing its value.",
  },
  {
    icon: TrendingUp,
    title: "Market-Based Assessment",
    text: "Review relevant market factors and the type of commercial vehicle being evaluated for a fair result.",
  },
  {
    icon: Users,
    title: "Professional Guidance",
    text: "Understand the information needed to assess your truck and discuss the next steps with our team.",
  },
  {
    icon: FileText,
    title: "Clear Process",
    text: "Submit your vehicle details and receive guidance on how the valuation process proceeds from here.",
  },
];

const steps = [
  {
    icon: FileText,
    title: "Enter the Basic Details",
    text: "Enter the make, model, registration year, mileage and other essential vehicle information.",
  },
  {
    icon: Info,
    title: "Add Vehicle Information",
    text: "Describe the truck's condition, fuel type, equipment and any relevant details. Upload photographs where possible.",
  },
  {
    icon: Search,
    title: "Professional Assessment",
    text: "Our team reviews the information submitted and evaluates the vehicle based on its specifications, condition and market factors.",
  },
  {
    icon: MessageCircle,
    title: "Discuss the Next Steps",
    text: "We communicate the assessment and explain the available next steps for selling your truck.",
  },
];

const prepare = [
  {
    image: icon,
    title: "Accurate Vehicle Details",
    text: "Provide the make, model, registration year and mileage for the most accurate assessment of your vehicle.",
  },
  {
    icon: Settings,
    title: "Condition and Equipment",
    text: "Describe the vehicle's current condition and any specialist equipment, modifications or installed accessories.",
  },
  {
    icon: Camera,
    title: "Clear Photographs",
    text: "Upload useful photographs showing the truck's exterior, interior and relevant equipment.",
  },
];
const faqs = [
  {
    q: "How is the valuation of a used truck calculated in Spain?",
    a: "The value of a used truck is determined by its make and model, first registration year, mileage, axle configuration, Euro emissions standard and overall condition of the chassis and specialist equipment, such as cranes or tipper systems.",
  },
  {
    q: "Can I get my truck valued using its registration number?",
    a: "Yes. The valuation considers important technical details such as the first registration year, chassis configuration, mileage and Euro emissions standard to provide an estimate based on the professional truck market in Spain.",
  },
  {
    q: "Can you value my truck without taking it to a workshop?",
    a: "Yes. You can get your truck valued entirely online through our form or by phone, without travelling to a workshop or interrupting your business operations. If you accept the offer, our technical team will visit your truck's location for a final physical inspection.",
  },
  {
    q: "How long does it take to receive a valuation and payment for my truck?",
    a: "The initial online valuation is processed in less than one hour after submitting the completed form and photographs. Once you accept the offer and the final inspection is completed, payment is made by immediate bank transfer before the truck is collected.",
  },
  {
    q: "Can I value trucks from different manufacturers on one platform?",
    a: "Yes. Our platform allows you to value used trucks from all major manufacturers, including Mercedes-Benz, Volvo, Scania, MAN, DAF, Iveco, Renault Trucks, Nissan and Isuzu. We assess different types of vehicles, including tractor units, rigid trucks, concrete mixers, tipper trucks and refrigerated trucks.",
  },
  {
    q: "Which companies offer free online truck valuations?",
    a: "Compramostucamion.es offers a completely free, no-obligation online truck valuation service. Individuals, businesses and self-employed professionals can discover the market value of their commercial vehicles in less than one hour.",
  },
  {
    q: "What factors determine the value of my truck?",
    a: "Five key factors are considered: make and model, registration year and mileage, engine and transmission condition, body type or additional equipment, and the validity of required documentation, including ITV, tachograph records and maintenance history.",
  },
];

export default function GetFreeValuation() {
  const location = useLocation();

  // Scroll to valuation section when URL contains #valuation
  useEffect(() => {
    if (location.hash !== "#valuation") return;

    const frame = requestAnimationFrame(() => {
      document.getElementById("valuation")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Hero
        tag="Professional truck valuation"
        title="How Much Is Your Truck Worth?"
        text="Get a professional valuation for your used truck and take the next step towards selling it with confidence."
        image={bg}
        secondary={{ label: "How It Works", to: "/how-it-works" }}
        badges={[
          "Professional Valuation",
          "No Obligation",
          "Secure Selling Process",
        ]}
      />

      <Section className="mb-18 md:mb-[110px]">
        <ImageText
          imageLeft
          tag="Used truck valuation"
          title="Find Out How Much Your Truck Is Worth"
          text={[
            "Understanding your truck's value is an important first step when preparing to sell. Our team reviews the information you provide to assess your vehicle's specifications, condition and relevant market factors.",
            "Whether you own an individual commercial vehicle or manage a fleet, our valuation process helps you understand the next steps towards selling your truck.",
          ]}
          image={image}
          button={{ label: "Start Your Valuation" }}
          imageClassName="!h-[705px]"
        >
          <PillCheckList
            items={[
              "Professional vehicle assessment",
              "No-obligation valuation request",
              "Clear guidance on the next steps",
            ]}
          />
        </ImageText>
      </Section>

      <RecentPurchases
        bg="light"
        title="Truck Valuations and Purchases Across Spain"
      />

      <Section>
        <SectionTitle
          center
          tag="Why a professional valuation?"
          title="Understand Your Truck's Value Before You Sell"
        />
        <FeatureGrid items={why} cols={4} variant="white" gapX="gap-[24px]" />
      </Section>

      <Section className="mb-18 md:mb-[110px]">
        <SectionTitle
          center
          tag="Our valuation process"
          title="How Does Our Truck Valuation Work?"
        />
        <Steps items={steps} cols={4} />
      </Section>

      <CtaBanner
        title="Need Help with Your Truck Valuation?"
        text="Our team can help you understand the information required and guide you through the next steps."
      />

      <Section>
        <SectionTitle
          center
          tag="Prepare your truck details"
          title="Help Us Understand Your Truck's Value"
        />
        <FeatureGrid items={prepare} cols={3} variant="gray" gapX="gap-[24px]" />
      </Section>

      <div id="valuation" className="scroll-mt-24">
        <ValuationSection />
      </div>

      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
