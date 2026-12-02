import { Clock } from "lucide-react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import SectionTitle from "../components/common/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import ImageText from "../components/common/ImageText";
import ImageCard from "../components/common/ImageCard";
import FeatureGrid from "../components/common/FeatureGrid";
import Button from "../components/common/Button";
import CtaBanner from "../components/common/CtaBanner";
import ValuationSection from "../components/common/ValuationSection";
import Testimonials from "../components/common/Testimonials";
import Faq from "../components/common/Faq";
import bg from "../assets/hero-background/background4.png";
import image from "../assets/image2.png";
import truck from "../assets/Mask group (3).png";
import truck2 from "../assets/Mask group (5).png";
import truck3 from "../assets/Mask group (6).png";
import truck4 from "../assets/Mask group (7).png";
import icon from "../assets/SVG (10).png";
import handshake from "../assets/handshake.png";
import image1 from "../assets/image-1.png";
import image2 from "../assets/image-2.png";
import image3 from "../assets/image-3.png";
import image4 from "../assets/image-4.png";




const manufacturers = [
  {
    name: "MAN",
    logo: image1,
    text: "Analyse the strength of its chassis and engine efficiency to provide you with an appraisal that reflects its true capabilities.",
    button: "Selling MAN truck",
  },
  {
    name: "Renault Trucks",
    logo: image2,
    text: "Their balance between cost and performance makes their acquisition our priority. A trusted pillar across the Spanish transport sector.",
    button: "Selling Renault truck",
  },
  {
    name: "DAF",
    logo: image4,
    text: "DAF's comfort and fuel efficiency are highly valuable assets. Share your vehicle's details with our team to understand the conditions.",
    button: "Explore Models",
  },
  {
    name: "Volvo",
    logo: image3,
    text: "We value its innovative efficiency technology, ensuring you get a competitive offer.",
    button: "Explore Models",
  },
];
const models = [
  {
    image: truck,
    title: "Volvo FH 500",
    text: "It's the undisputed leader on long-distance routes thanks to its reliability. Its fuel-saving system and 500 hp engine make it the model we're looking for most.",
  },
  {
    image: truck2,
    title: "Mercedes Actros",
    text: "This range stands out for its cutting-edge technology, optimized aerodynamics, and driver assistance systems. These are large vehicles with guaranteed resale value, and we assure you of a highly profitable price .",
  },
  {
    image: truck3,
    title: "Scania V8",
    text: "The legendary V8 engine is unique for its extreme power. Its exclusivity and performance under demanding conditions ensure that our valuation is always high.",
  },
  {
    image: truck4,
    title: "DAF XF",
    text: "A highly valued range. The spaciousness of its cab is its biggest competitive advantage. The most sought-after models for valuation are the DAF XF 480 and the DAF XF 530.",
  },
];


const experience = [
  { image: icon, title: "Immediate payment", text: "Avoid unnecessary delays in your transaction. Once the offer is accepted, we make the payment immediately, providing instant liquidity." },
  { image:handshake, title: "No Guarantees", text: "We buy your vehicle as is, outright. You won't have to provide any guarantees or worry about claims after the sale." },
  { icon: Clock, title: "Transfer within 24 hours", text: "Our specialized agency handles the change of ownership quickly and efficiently. In less than a day, your truck will be legally transferred." },
];

const faqs = [
   {
    q: "Which types of trucks do you buy?",
    a: "We consider trucks from a wide range of manufacturers, including Mercedes-Benz, Volvo, Scania, MAN, DAF, Iveco and more.",
  },
  {
    q: "Do you buy older truck models?",
    a: "Yes. We assess trucks of different ages depending on their specifications, condition and market value.",
  },
  {
    q: "Can I sell my truck regardless of its mileage?",
    a: "Yes. Mileage is one of the factors considered during valuation, but it does not automatically exclude your truck from being assessed.",
  },
  {
    q: "Do you buy trucks with different body types and configurations?",
    a: "Yes. We consider different truck types and configurations, including tractor units, rigid trucks, tipper trucks, crane trucks, tankers and other commercial vehicles.",
  },
  {
    q: "How do you value different truck makes and models?",
    a: "We consider the manufacturer, model, year, mileage, specifications, condition and current market demand to assess each truck.",
  },
  {
    q: "What information should I provide about my truck?",
    a: "Please share the make/model, registration year, mileage, condition and recent photographs. Additional specifications can help us understand your vehicle better.",
  },];

export default function SellByMakeModel() {
  return (
    <>
      {/* TODO: Set the page-specific hero image when the correct asset is available. */}
      <Hero
        tag="Sell by make & model"
        title="Sell Your Truck by Make and Model"
        text="Find your truck's make and model and request a valuation based on its specifications, condition and mileage."
        image={bg}
        badges={["All Major Brands", "Fair Valuation", "Fast Payment"]}
      />

      <Section className="pb-18 md:pb-[110px]">
        <ImageText
          tag="Truck valuation by brand"
          title="Find the Right Starting Point for Your Truck"
          text="Every truck has its own characteristics. The make, model, registration year, mileage, condition, and configuration can all help inform its valuation."
          image={image}
          button={{ label: "Request a Valuation" }}
        />
      </Section>

     <Section
  bg="light"
  className="overflow-hidden pb-18 md:pb-[110px]"
  style={{
    backgroundImage:
      "radial-gradient(50% 214.91% at 50% 50%, #E7E7E8 0%, #F3F3F3 55%, rgba(243, 243, 243, 0) 100%)",
  }}
>
  <SectionTitle center tag="Explore truck brands" title="Find Your Truck Manufacturer" />

  {/* Full-width row that breaks out of the page container */}
  <div className="relative left-1/2 w-screen -translate-x-1/2">
    <Swiper
      modules={[Autoplay]}
      loop
      speed={700}
      autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      slidesPerView={1.15}
      spaceBetween={24}
      breakpoints={{
        640: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
        1440: { slidesPerView: 4, spaceBetween: 30 },
      }}
      className="px-6 min-[1440px]:px-0"
    >
      {/* data is repeated so the loop always has enough slides */}
      {[...manufacturers, ...manufacturers].map(({ name, logo, text, button }, index) => (
        <SwiperSlide key={`${name}-${index}`} className="!h-auto">
          <div className="flex h-full flex-col items-center rounded-xl border border-[#E7E7E8] bg-white px-[30px] py-[36px] text-center">
            <div className="flex size-[110px] shrink-0 items-center justify-center rounded-xl bg-[#F3F3F3]">
              <img src={logo} alt={name} className="max-h-[72px] max-w-[72px] object-contain" />
            </div>

            <h3 className="mt-[25px] text-[20px] leading-[28px] font-semibold text-dark">{name}</h3>

            <p className="mt-[15px] text-[16px] leading-[28px] text-[#3B3F45]">{text}</p>

            <div className="mt-auto pt-[25px]">
              <Button variant="outlineDark" href="/get-a-free-valuation#valuation">{button}</Button>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

    {/* Faded edges (desktop only, where 4 cards are visible) */}
   {/* Smooth faded edges */}
<div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[18%] bg-gradient-to-r from-[#F3F3F3] via-[#F3F3F3]/60 to-transparent min-[1440px]:block" />

<div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[18%] bg-gradient-to-l from-[#F3F3F3] via-[#F3F3F3]/60 to-transparent min-[1440px]:block" />
 </div>
</Section>


      <Section className="pb-18 md:pb-[110px] ">
        <SectionTitle center tag="Popular models" title="The ranges and models we search for most" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => <ImageCard 
           imageClassName="!h-[220px] w-[300px] p-[20px] rounded-[12px] "
            descriptionClassName="text-[16px] leading-[28px] mt-[15px] mx-[20px]"
             titleClassName="text-[20px] text-navy !leading-[20px] mx-[20px]"
             className="pb-[30px]"
           key={m.title} {...m} />)}
        </div>
      </Section>

      <CtaBanner withCall title="Need Help Valuing Your Truck?" text="Not sure where your truck fits? Share its details and our team can help you understand the next steps." />

      <Section>
        <SectionTitle center tag="Extensive experience" title="Extensive experience in appraising used trucks" />
        <FeatureGrid items={experience} cols={3} variant="gray" gapX="gap-[24px]" />
      </Section>

      <ValuationSection />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
