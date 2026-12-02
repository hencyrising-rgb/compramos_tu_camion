
import { Navigate, useParams } from "react-router-dom";
import {
  CircleCheckBig,
  ClipboardList,
  FileText,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

import Hero from "../components/common/Hero";
import Breadcrumb from "../components/common/Breadcrumb";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import TruckCategories from "../components/common/TruckCategories";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Faq from "../components/common/Faq";
import PillCheckList from "../components/common/PillCheckList";

import { truckTypes } from "../data/truckTypes";
import { truckTypeFaqs } from "../data/truckTypeFaqs";

import frame from "../assets/Frame (16).png";

const benefitIcons = [ShieldCheck, MessageSquare, FileText, Users];

const benefitTitles = [
  "Professional Valuation",
  "Clear Communication",
  "Documentation Support",
  "Individual and Fleet Sales",
];

// One page for all 12 truck types. Content comes from data files.
export default function TruckTypeDetail() {
  const { slug } = useParams();

  const t = truckTypes.find((x) => x.slug === slug);

  if (!t) return <Navigate to="/truck-types" replace />;

  // Get FAQs according to the current truck page slug
  const faqs = truckTypeFaqs[t.slug] ?? [];

  const features = benefitTitles.map((title, i) => ({
    icon: benefitIcons[i],
    title,
    text: t.features[i],
  }));

  const steps = [
    {
      icon: ClipboardList,
      iconColor: "#F17612",
      title: "Share Your Truck Details",
      text: t.steps[0],
    },
    {
      image: frame,
      title: "Request a Valuation",
      text: t.steps[1],
    },
    {
      icon: Search,
      iconColor: "#F17612",
      title: "Review the Offer",
      text: "Discuss the valuation, clarify the selling conditions and confirm the next steps with our team.",
    },
    {
      icon: CircleCheckBig,
      title: "Complete the Sale",
      text: "Once the offer is accepted, coordinate the required paperwork, payment and vehicle collection arrangements.",
    },
  ];

  return (
    <>
      <Hero
        tag={t.heroTag}
        title={t.heroTitle}
        text={t.heroText}
        image={t.heroImage}
        primaryLabel="Get a Truck Valuation"
        badges={["All Truck Types", "Expert Valuation", "Professional Support"]}
      />

      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Truck Types", to: "/truck-types" },
          { label: t.name },
        ]}
      />

      <Section>
        <ImageText
          imageLeft
          tag={t.imageTag}
          title={t.title}
          text={t.text}
          image={t.image}
          button={{ label: "Appraise Your Truck" }}
          imageClassName="lg:aspect-auto lg:self-stretch lg:!h-auto"
        >
          <PillCheckList items={t.pills} />
        </ImageText>
      </Section>

      <Section>
        <SectionTitle
          center
          tag={t.simplerTag}
          title={t.simplerTitle}
        />
        <FeatureGrid
          items={features}
          cols={4}
          variant="white"
          gapX="gap-[24px]"
        />
      </Section>

      <TruckCategories />

      <CtaBanner
        title={`Need Help with Your ${t.short} Valuation?`}
        text={
          t.ctaText ??
          `Tell us about your ${t.noun} and our team will help you understand the next steps towards a professional purchase offer.`
        }
        badges={
          t.ctaGeneral
            ? undefined
            : [
                "Professional Valuation",
                "Documentation Support",
                "Individual and Fleet Sales",
              ]
        }
      />

      <Section>
        <SectionTitle
          center
          tag="Our valuation process"
          title={`How Does Our ${t.short} Valuation Work?`}
        />
        <Steps items={steps} cols={4} />
      </Section>

      <ValuationSection />

      {/* Unique FAQs for each truck type */}
      <Faq items={faqs} />
    </>
  );
}
