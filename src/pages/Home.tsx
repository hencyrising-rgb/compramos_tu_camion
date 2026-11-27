import { ClipboardCheck,  FileText, Truck, UserCheck } from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";
import Tag from "../components/common/Tag";
import ImageCard from "../components/common/ImageCard";
import TruckCard from "../components/common/TruckCard";
import ImageTile from "../components/common/ImageTile";
import ImageText from "../components/common/ImageText";
import FeatureGrid from "../components/common/FeatureGrid";
import Steps from "../components/common/Steps";
import PillCheckList from "../components/common/PillCheckList";
import Manufacturers from "../components/common/Manufacturers";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import { PHONE_LINK } from "../data/contact";
import hero from "../assets/Hero1.png";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";
import Step1 from "../assets/step1.png";
import Step2 from "../assets/step2.png";
import Step3 from "../assets/step3.png";
import Recent from "../assets/recent.png";
import Recent2 from "../assets/recent2.png";
import Recent3 from "../assets/recent3.png";
import Recent4 from "../assets/recent4.png";
import category from "../assets/category.png";
import category2 from "../assets/category2.png";
import category3 from "../assets/category3.png";
import category4 from "../assets/category4.png";
import category5 from "../assets/category5.png";
import category6 from "../assets/category6.png";
import category7 from "../assets/category7.png";
import category8 from "../assets/category8.png";
import Container from "../assets/Container (1).png";
import Container2 from "../assets/Container (2).png";
import Container3 from "../assets/Container (3).png";
import Bg from "../assets/bg2.png";


const situations = [
  {
    image: card3,
    title: "Looking to change your truck?",
    text: "Explore your options and make selling your current truck straightforward and hassle-free.",
  },
  {
    image: card1,
    title: "Is Your Truck Under an Embargo?",
    text: "We help you understand your truck's embargo and explore the available options for selling.",
  },
  {
    image: card2,
    title: "Retiring or Leaving the Transport Business?",
    text: "We make selling your truck simpler when retiring or leaving the transport business.",
  },
];

const whyUs = [
  { icon: ClipboardCheck, title: "Professional Truck Valuation", text: "We assess your truck's condition, specifications and relevant details to provide a professional valuation based on the vehicle." },
  { icon: UserCheck, title: "Clear and Transparent Terms", text: "Understand the offer, selling conditions and next steps with clear communication throughout the process." },
  { icon: FileText, title: "Paperwork and Documentation", text: "We guide you through the required paperwork and administrative procedures involved in the vehicle transfer." },
  { icon: Truck, title: "Collection Arrangements", text: "We coordinate the collection process with you, helping make the final stage of selling your truck straightforward." },
];

const steps = [
  {
    image: Step1,
    title: "Share Your Truck Details",
    text: "Tell us your truck's make, model, registration year, mileage and condition using our valuation form.",
  },
  {
    image: Step2,
    title: "Receive Your Valuation",
    text: "Our team reviews your truck's details and specifications before discussing a valuation and the available next steps.",
  },
  {
    image: Step3,
    title: "Complete the Sale",
    text: "Once you accept the offer, we coordinate the collection process with you, helping make the final stage of selling your truck straightforward.",
  },
];

const recent = [
  {
    image: Recent,
    category: "Tractor Unit",
    brand: "Scania",
    title: "R500 Tractor Unit",
    year: 2022,
    location: "Madrid, Spain",
  },
  {
    image: Recent2,
    category: "Tractor Unit",
    brand: "Mercedes-Benz",
    title: "Actros 1845",
    year: 2021,
    location: "Barcelona, Spain",
  },
  {
    image: Recent3,
    category: "Refrigerated Truck",
    brand: "DAF",
    title: "XF 480 Refrigerated",
    year: 2023,
    location: "Valencia, Spain",
  },
  {
    image: Recent4,
    category: "Tipper Truck",
    brand: "Volvo",
    title: "FH 500 Tipper",
    year: 2020,
    location: "Sevilla, Spain",
  },
];

const types = [
  { image: category, title: "Tractor Units" },
  { image: category2, title: "Rigid Trucks" },
  { image: category3, title: "Refrigerated Trucks" },
  { image: category4, title: "Tipper Trucks" },
  { image: category5, title: "Crane Trucks" },
  { image: category6, title: "Flatbed Trucks" },
  { image: category7, title: "Tanker Trucks" },
  { image: category8, title: "Other Commercial" },
];
const help = [
  {
    image: Container,
    title: "Looking to reduce your fleet?",
    text: "Whether you're adjusting your business or have more trucks than you need, we help you sell one or several vehicles with a straightforward valuation and coordinated collection.",
  },
  {
    image: Container2,
    title: "Want to sell a truck with a mechanical fault?",
    text: "Before committing to costly repairs, find out what your truck could be worth in its current condition. Tell us about the fault and we'll assess your options.",
  },
  {
    image: Container3,
    title: "Inherited a truck and looking to sell it?",
    text: "We understand this can be a difficult time. We help you understand the paperwork and value the truck so you can take the next step with confidence.",
  },
];

const faqs = [
  { q: "How can I sell my used truck?", a: "You can start by filling in our free online valuation form or calling our team directly. Share the details of your vehicle and we will guide you through the next steps." },
  { q: "What information do you need to value my truck?", a: "We need the make, model, registration year, mileage and general condition of the truck. Photos help us understand the vehicle better." },
  { q: "Can I sell an older truck with high mileage?", a: "Yes. Age and mileage are taken into account in the valuation, but they do not stop you from requesting one." },
  { q: "Do you buy damaged or non-running trucks?", a: "Tell us about the fault or damage in the valuation form and our team will review the options with you." },
  { q: "What documents are required to sell my truck?", a: "The documents depend on the vehicle and the seller. See our documents page for a general checklist." },
  { q: "How are payment and collection arranged?", a: "Once you accept our offer, our team explains the payment terms and arranges a convenient collection with you." },
  { q: "Do you buy trucks from companies and fleets?", a: "Yes. We help private owners, operators and transport companies sell one truck or several." },
  { q: "Where in Spain do you offer your service?", a: "We collect trucks across Spain. Contact us with your location to confirm the collection arrangements." },
];

export default function Home() {
  return (
    <>
     <Hero
  tag="Professional truck buyers in Spain"
  title="Sell Your Truck Quickly, Easily and With Confidence"
  text="Looking to sell your truck quickly? Get a professional valuation, straightforward support and a simple selling process from start to finish."
  image={hero}
  secondary={{ label: "Call Us Today", href: PHONE_LINK }}
  badges={["Professional Valuation", "Clear Process", "Collection Across Spain"]}
/>

      <Section>
        <div className="grid items-center gap-[30px] lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Tag>Our story</Tag>
            <h2 className="heading-primary mt-[15px]">Over 20 Years of Experience in the Automotive Sector</h2>
            <p className="mt-[15px] text-[14px] leading-[20px] text-[#3B3F45] md:text-[16px] md:leading-[28px]">With over 20 years of experience in the automotive sector, we specialise in professional truck valuations. Our experience ensures a fast, reliable service.</p>
            <Button to="/about-us" className="mt-[30px]">About Us</Button>
          </div>
          <div className="grid gap-[24px] sm:grid-cols-3">
            {situations.map((s) => <ImageCard key={s.title} {...s} />)}
          </div>
        </div>
      </Section>

      <Section>
        <SectionTitle center tag="Why choose us" title="A Straightforward Way to Sell Your Truck" text="Selling a commercial vehicle involves more than agreeing on a price. We provide professional support to help make every step clear and manageable." />
        <FeatureGrid items={whyUs} cols={4} variant="plain" />
      </Section>

      <Section>
        <SectionTitle tag="How it works" title="Sell Your Truck in Three Simple Steps" text="Our process is designed to make selling your commercial vehicle clear and straightforward, from the first details to the final collection." action={<Button href="#valuation">Get a Free Valuation</Button>} />
        <Steps items={steps} />
      </Section>

      <ValuationSection title="Receive A Professional Valuation For Your Truck" />
<Section>
  <SectionTitle
    tag="Recent purchases"
    title="Recently Purchased Trucks Across Spain"
    text="Explore a selection of commercial vehicles we've recently purchased from sellers across Spain, covering different truck types and configurations."
    action={<Button href="#valuation">I Want to Sell My Truck</Button>}
  />

  <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
    {recent.map((truck) => (
      <TruckCard key={truck.title} {...truck} />
    ))}
  </div>
</Section>

      <Testimonials text="Discover what customers have to say about their experience selling a truck with us." />

      <Section bg="light" 
      className="pb-[110px]">
        <SectionTitle tag="Vehicle categories" title="We Buy Different Types of Trucks" text="From heavy-duty vehicles to specialised commercial trucks, we purchase a wide range of vehicles across Spain. Explore the truck categories we buy." action={<Button to="/sell-by-make-model">Explore Truck Types</Button>} />
       <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
  {types.map((t) => (
    <ImageTile
      key={t.title}
      title={t.title}
      image={t.image}
    />
  ))}
</div>
      </Section>

      <Manufacturers text="We consider commercial trucks from a wide range of manufacturers. Contact our team to discuss your vehicle." />
<Section>
  <SectionTitle
    tag="Your situation, our priority"
    title="How can we help?"
    action={
      <Button to="/special-selling-situations">
        We can help with this
      </Button>
    }
  />

  <div className="grid gap-4 md:grid-cols-3">
    {help.map((h) => (
      <ImageCard
        key={h.title}
        {...h}
        noImagePadding
        imageClassName="!h-[258px] !rounded-none"
        descriptionClassName="text-[14px] leading-[24px] text-[#6C6F73]"
        className="h-full"
      />
    ))}
  </div>
</Section>

    
    <Section
  bg="navy"
  className="mt-[110px] bg-cover bg-center bg-no-repeat pb-[110px]"
  style={{ backgroundImage: `url(${Bg})` }}
>
  <ImageText
    dark
    tag="Nationwide collection"
    title="We Collect Commercial Trucks Across Spain"
    text="Selling your truck shouldn't depend on where it's located. We help coordinate vehicle collection across Spain, making the process easier from valuation to collection."
    contentClassName="w-full lg:w-[630px]"
    button={{
      label: "Explore Our Coverage",
      to: "/collection-across-spain",
    }}
  >
    <PillCheckList
      light
      items={[
        "Collection coordination across Spain",
        "Support with collection arrangements",
        "Clear communication about the next steps",
        "Assistance throughout the selling process",
      ]}
    />
  </ImageText>
</Section>
      <Faq items={faqs} />
    </>
  );
}
