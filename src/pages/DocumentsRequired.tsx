import { Check, Info, FileText,  Truck, UserCheck, Building2} from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Manufacturers from "../components/common/Manufacturers";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Faq from "../components/common/Faq";
import bg from "../assets/hero-background/background5.png";
import document from "../assets/document.png";
import image from "../assets/Container (4).png";
import icon from "../assets/step1.png";
import icon2 from "../assets/Frame (7).png";
import icon3 from "../assets/Frame (8).png";

const checklist = [
  "Vehicle registration documentation",
  "Seller identification",
  "Sale documentation containing the correct vehicle and ownership details",
  "Technical vehicle documentation and relevant technical inspection information",
  "Any required authorization or signed mandate, where applicable",
];

const company = [
  { icon: Building2, title: "Company and Ownership Information", text: "Business identification and ownership records relating to the vehicle being sold. The specific documents may vary depending on the company structure and registration." },
  { icon: UserCheck, title: "Representative Identification or Authorization", text: "Where the sale is handled by a representative, relevant identification or authorization documentation may be required to confirm they are acting on behalf of the company." },
  { icon: FileText, title: "Vehicle and Sale Documentation", text: "The vehicle registration, technical documents, and sale paperwork must correctly reflect the company ownership and vehicle details relevant to the transaction." },
];

const process = [
  { image: icon2, title: "Identity and Ownership Validation", text: "Verify the seller's and buyer's identities using the required DNI/NIE or company CIF. Confirm vehicle ownership and check for encumbrances that could prevent a valid sale." },
  { image: icon3, title: "Technical and Tachograph Certification", text: "Ensure the e-ITV reflects approved modifications and verify the tachograph's latest biennial inspection certificate. Defective seals or expired inspections may delay the transfer and lead to penalties." },
  { icon: Truck, title: "REAT and LOTT Compliance", text: "Verify that the MDL or MDP Transport Card is correctly registered via the REAT and check for outstanding penalties under the LOTT to support a smooth ownership transfer." },
  { image:icon, title: "Secure Contract and Notification of Sale", text: "Sign a detailed purchase agreement covering the delivery time and emissions declaration. Complete the Notification of Sale to inform the authorities that you are no longer responsible for the truck." },
];

const faqs = [
   {
    q: "What documents are generally required to sell my truck in Spain?",
    a: "You will generally need the vehicle registration certificate (Permiso de Circulación), technical inspection card (Tarjeta ITV) and available identification of the registered owner. Additional documents may be required depending on the circumstances.",
  },
  {
    q: "Do I need the original truck documents?",
    a: "Original documentation is generally required to complete the transfer. If any document is missing, let us know so we can discuss the available options.",
  },
  {
    q: "Can I sell a truck if the ITV has expired?",
    a: "An expired ITV does not necessarily prevent you from requesting a valuation. However, it may affect how the vehicle can be transferred or moved, depending on the circumstances.",
  },
  {
    q: "What documents are required if the truck belongs to a company?",
    a: "You may need additional company documentation proving that the person handling the sale is authorised to represent the company, alongside the vehicle documents.",
  },
  {
    q: "What if I have inherited the truck?",
    a: "You may need inheritance documents and proof that the vehicle has been transferred into your name. The exact requirements depend on the inheritance situation.",
  },
  {
    q: "Can I sell a truck if I no longer have the Permiso de Circulación?",
    a: "You may need to obtain a duplicate from the relevant authority before completing the sale. Contact us to discuss your situation.",
  },
  {
    q: "Do you buy trucks without a valid ITV?",
    a: "If the truck is not currently road-legal or has an expired ITV, we can still review the truck depending on its condition and specifications. The documents required may differ based on your specific case.",
  },];

export default function DocumentsRequired() {
  return (
    <>
      {/* TODO: Set the page-specific hero image when the correct asset is available. */}
      <Hero
        tag="Selling documentation"
        title="Know Which Documents You Need to Sell Your Truck"
        text="Prepare the right documents to sell your truck with confidence. Follow our guide to understand the paperwork required for a smooth sale."
        image={bg}
        badges={["Document Checklist", "Professional Guidance", "Smooth Selling Process"]}
      />

      <Section>
        <ImageText
          imageLeft
          tag="Prepare for your sale"
          title="Get Your Truck Sale Documents Ready"
          text="The documents required for a truck sale depend on the vehicle, ownership, seller type, and individual circumstances. Understanding the requirements early can help you prepare for the next steps."
          image={document}
          button={{ label: "Start Your Valuation" }}
        />
      </Section>
<Section className="mb-18 md:mb-[110px]">
  <SectionTitle center tag="For individual owners" title="Documents You May Need as a Private Seller" />

  <div className="grid gap-5 lg:grid-cols-2">
    {/* Left: checklist card */}
    <div className="rounded-xl border border-border bg-white pt-5 pb-5">
      <h3 className="px-5 text-[20px] leading-[20px] font-semibold text-dark">
        Document Checklist
      </h3>

      <ul className="mt-[15px]">
        {checklist.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 border-b border-border px-5 py-[19px] text-base leading-[20px] text-dark"
          >
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary">
              <Check size={12} strokeWidth={3} className="text-white" />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <p className="px-5 pt-[25px] text-base leading-7 text-gray-600">
        These are general document categories, not a definitive legal checklist. Precise
        requirements must be verified against current Spanish regulations and the specific
        vehicle and transaction.
      </p>
    </div>

    {/* Right: image + help card */}
    <div className="flex flex-col gap-5">
      <img
        src={image}
        alt=""
        className="h-[341px] w-full rounded-xl object-cover"
      />

      <div className="flex flex-1 items-start gap-5 rounded-xl border border-border bg-white p-5">
        <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-primary">
          <Info size={24} className="text-white" />
        </div>
        <div>
          <h3 className="text-xl font-medium leading-7 text-dark">
            Not sure what applies to you?
          </h3>
          <p className="mt-[20px] text-base leading-7 text-gray-600">
            Our team can help clarify which documents may be relevant to your specific truck
            and situation. Request a valuation to get started.
          </p>
        </div>
      </div>
    </div>
  </div>
</Section>
<Section bg="light" className="pb-18 md:pb-[110px]">
      <Manufacturers />
      </Section>

      <Section className="mb-18 md:mb-[110px]">
        <SectionTitle center tag="For business sellers" title="Documentation for Company-Owned Trucks" />
        <FeatureGrid items={company} cols={3} variant="gray"
        titleClassName="!leading-[32px]" gapX="gap-[24px]" />
      </Section>

      <CtaBanner withCall title="Not Sure Which Documents You Need?" text="Tell us about your truck and your selling situation. Our team can help you understand which information may be needed to review your request." />

      <Section>
  <SectionTitle
    center
    tag="Understand the process"
    title="From Document Review to Completing the Sale"
  />

  <div className="mt-[40px] grid grid-cols-1 gap-x-[24px] gap-y-[20px] md:grid-cols-2">
    {process.map(({ image, icon: Icon, title, text }) => (
      <div
        key={title}
        className="rounded-xl border border-[#E7E7E8] bg-white px-[25px] py-[35px]"
      >
        {/* Icon */}
        <div className="flex size-[48px] items-center justify-center rounded-xl border border-[#E7E7E8] bg-[#F3F3F3]">
          {image ? (
            <img
              src={image}
              alt=""
              className="size-[24px] object-contain"
            />
          ) : Icon ? (
            <Icon size={24} className="text-primary" />
          ) : null}
        </div>

        {/* Content */}
        <h3 className="mt-[20px] text-[20px] leading-[20px] font-semibold text-[#0A0F16]">
          {title}
        </h3>

        <p className="mt-[20px] text-[16px] leading-[28px] text-[#3B3F45]">
          {text}
        </p>
      </div>
    ))}
  </div>
</Section>

      <ValuationSection />
      <Faq items={faqs} />
    </>
  );
}
