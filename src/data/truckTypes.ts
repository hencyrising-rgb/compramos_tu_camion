// Data for the 12 truck type detail pages (/truck-types/:slug)
import lightTrucksHeroImage from "../assets/truck-types/3500-kg-light-trucks-hero.png";
import lightTrucksImage from "../assets/truck-types/3500-kg-light-trucks.png";
import concreteMixerTrucksHeroImage from "../assets/truck-types/concrete-mixer-trucks-hero.png";
import concreteMixerTrucksImage from "../assets/truck-types/concrete-mixer-trucks.png";
import multiliftHookLiftTrucksHeroImage from "../assets/truck-types/multilift-hook-lift-trucks-hero.png";
import multiliftHookLiftTrucksImage from "../assets/truck-types/multilift-hook-lift-truck.png";
import parcelDeliveryTrucksHeroImage from "../assets/truck-types/parcel-delivery-trucks-hero.png";
import parcelDeliveryTrucksImage from "../assets/truck-types/parcel-delivery-trucks.png";
import refrigeratedTrucksHeroImage from "../assets/truck-types/refrigerated-trucks-hero.png";
import refrigeratedTrucksImage from "../assets/truck-types/refrigerated-trucks.png";
import taulinerCurtainsiderTrucksHeroImage from "../assets/truck-types/tauliner-curtainsider-trucks-hero.png";
import taulinerCurtainsiderTrucksImage from "../assets/truck-types/tauliner-curtainsider-trucks.png";
import tankerTrucksHeroImage from "../assets/truck-types/tanker-trucks-hero.png";
import tankerTrucksImage from "../assets/truck-types/tanker-trucks.png";
import tipperTruckWithCraneHeroImage from "../assets/truck-types/tipper-truck-with-crane-hero.png";
import tipperTruckWithCraneImage from "../assets/truck-types/tipper-truck-with-crane.png";
import tractorUnitsHeroImage from "../assets/truck-types/tractor-units-hero.png";
import tractorUnitsImage from "../assets/truck-types/tractor-units.png";
import truckMountedCraneHeroImage from "../assets/truck-types/truck-mounted-crane-hero.png";
import truckMountedCraneImage from "../assets/truck-types/truck-mounted-crane.png";
import urgentCraneTruckSaleHeroImage from "../assets/truck-types/urgent-crane-truck-sale-hero.png";
import urgentCraneTruckSaleImage from "../assets/truck-types/urgent-crane-truck-sale.png";
import usedDumpTrucksHeroImage from "../assets/truck-types/used-dump-trucks-hero.png";
import usedDumpTrucksImage from "../assets/truck-types/used-dump-trucks.png";

export type TruckType = {
  slug: string;
  image: string;
  heroImage: string;
  name: string; // breadcrumb label
  short: string; // used in "Need Help with Your ___ Valuation?"
  noun: string; // used in "Tell us about your ___"
  heroTag: string;
  heroTitle: string;
  heroText: string;
  imageTag: string;
  title: string;
  text: [string, string];
  pills: [string, string, string];
  simplerTag: string;
  simplerTitle: string;
  features: [string, string, string, string]; // Professional Valuation, Clear Communication, Documentation Support, Individual and Fleet Sales
  steps: [string, string]; // text for step 1 and step 2
  ctaText?: string; // overrides the default CTA text
  ctaGeneral?: boolean; // true = CTA uses the general badges
};

const CLEAR = "Understand the valuation, selling conditions and next steps with straightforward communication throughout the process.";
const DOCS = "Get guidance with vehicle documents, ownership transfer and relevant administrative procedures.";
const fleet = (x: string) => `Whether you are selling one ${x} or multiple commercial vehicles, we help coordinate the valuation process.`;
const PILLS: [string, string, string] = ["Professional vehicle assessment", "Support for individual sellers and businesses", "Guidance throughout the selling process"];
const FLEET_PILLS = (first: string): [string, string, string] => [first, "Support for individual trucks and commercial fleets", "Guidance throughout the selling process"];

export const truckTypes: TruckType[] = [
  {
    slug: "parcel-delivery-trucks",
    image: parcelDeliveryTrucksImage,
    heroImage: parcelDeliveryTrucksHeroImage,
    name: "Parcel Delivery Trucks",
    short: "Parcel Delivery Truck",
    noun: "delivery truck",
    heroTag: "Parcel delivery trucks",
    heroTitle: "Sell Your Parcel Delivery Truck with Confidence",
    heroText: "Sell your used parcel delivery truck with a professional valuation, clear communication and support throughout the selling process.",
    imageTag: "Used commercial vehicles",
    title: "We Buy Parcel Delivery Trucks",
    text: [
      "We buy used parcel delivery trucks and box-body vehicles used for courier services, local deliveries and commercial distribution. Our team considers the vehicle's mechanical condition, cargo body, loading equipment and specifications to provide a professional valuation.",
      "Whether you are selling a light delivery truck or a larger distribution vehicle, we help simplify the process with clear communication and guidance on the required paperwork.",
    ],
    pills: ["Professional vehicle and cargo body assessment", "Support for individual trucks and commercial fleets", "Guidance throughout the selling process"],
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Parcel Delivery Truck",
    features: ["We assess your truck's mechanical condition, cargo body and loading equipment to determine a suitable purchase offer.", CLEAR, DOCS, fleet("delivery truck")],
    steps: ["Provide your truck's make, model, registration year, mileage and cargo body details so we can assess your vehicle.", "Submit your vehicle details and available photos. Our team will review the truck's condition, specifications and loading equipment to prepare an offer."],
  },
  {
    slug: "tauliner-curtainsider-trucks",
    image: taulinerCurtainsiderTrucksImage,
    heroImage: taulinerCurtainsiderTrucksHeroImage,
    name: "Tauliner & Curtainsider Trucks",
    short: "Curtainsider Truck",
    noun: "curtainsider truck",
    heroTag: "Tauliner & curtainsider trucks",
    heroTitle: "Sell Your Tauliner Truck with Confidence",
    heroText: "Sell your used curtainsider truck with a professional valuation, clear communication and support throughout the selling process.",
    imageTag: "Used curtainsider vehicles",
    title: "We Buy Tauliner and Curtainsider Trucks",
    text: [
      "We buy used tauliner and curtainsider trucks used for commercial transport, logistics and freight distribution. Our team considers the truck's mechanical condition, chassis, engine and curtainsider body to provide a professional valuation.",
      "Whether you are selling an individual vehicle or updating your fleet, we help make the selling process straightforward with clear communication and guidance on the required paperwork.",
    ],
    pills: ["Professional truck and body condition assessment", "Support for individual vehicles and commercial fleets", "Guidance throughout the selling process"],
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Curtainsider Truck",
    features: ["We assess the truck's mechanical condition, chassis, engine and curtainsider body to determine a suitable purchase offer.", "Receive clear information about the valuation, selling conditions and the next steps throughout the process.", DOCS, fleet("curtainsider truck")],
    steps: ["Provide your truck's make, model, registration year, mileage and curtainsider body details so we can assess your vehicle.", "Submit your vehicle details and available photos. Our team will review the truck's condition, specifications and bodywork to prepare an offer."],
  },
  {
    slug: "refrigerated-trucks",
    image: refrigeratedTrucksImage,
    heroImage: refrigeratedTrucksHeroImage,
    name: "Refrigerated Trucks",
    short: "Refrigerated Truck",
    noun: "refrigerated truck",
    heroTag: "Refrigerated trucks",
    heroTitle: "Sell Your Refrigerated Truck with Confidence",
    heroText: "Sell your used refrigerated or insulated truck with professional valuation, straightforward paperwork and support throughout the selling process.",
    imageTag: "Used refrigerated vehicles",
    title: "We Buy Refrigerated Trucks and Insulated Vehicles",
    text: [
      "We buy used refrigerated and insulated trucks of different sizes, from light delivery vehicles to heavy-duty rigid trucks. Our team considers the vehicle's condition, refrigeration equipment and body specifications to provide a professional valuation.",
      "Whether you are selling a single truck or updating your commercial fleet, we help simplify the process with clear communication and practical support.",
    ],
    pills: ["Professional vehicle and refrigeration equipment assessment", "Support for individual sellers and commercial fleets", "Guidance with documentation and transfer procedures"],
    simplerTag: "Why choose us?",
    simplerTitle: "A Simpler Way to Sell Your Refrigerated Truck",
    features: ["We assess your truck's refrigeration system and overall condition to determine a suitable purchase offer.", "We consider the condition of the cooling unit, operating hours, maintenance history and insulated body.", DOCS, fleet("refrigerated truck")],
    steps: ["Provide your truck's make, model, registration year, mileage and refrigeration equipment details so we can assess your vehicle.", "Submit your details and available photos. Our team will review the vehicle, cooling system and specifications to prepare an offer."],
  },
  {
    slug: "tractor-units",
    image: tractorUnitsImage,
    heroImage: tractorUnitsHeroImage,
    name: "Tractor Units",
    short: "Truck",
    noun: "truck",
    heroTag: "Tractor units",
    heroTitle: "Sell Your Rigid Truck or Tractor Unit with Confidence",
    heroText: "Looking to sell a rigid truck or tractor unit? Get a professional valuation and guidance through a straightforward selling process.",
    imageTag: "Used commercial vehicles",
    title: "We Buy Rigid Trucks and Tractor Units",
    text: [
      "Whether you're selling an individual commercial vehicle or updating your fleet, understanding your truck's value is an important first step. Our team reviews the information you provide to assess your vehicle and guide you through the next steps.",
      "We work with different commercial vehicle configurations, taking into account the truck's specifications, condition, equipment and relevant market factors.",
    ],
    pills: PILLS,
    simplerTag: "Why choose us?",
    simplerTitle: "A Simpler Way to Sell Your Commercial Vehicle",
    features: ["We review your truck's specifications, condition and relevant market factors.", "Understand the valuation process and the next steps before proceeding.", "Receive guidance on the paperwork needed to complete the sale.", "Support for private sellers, transport professionals and businesses selling commercial vehicles."],
    steps: ["Provide the make, model, registration year, mileage and other relevant information.", "Submit the details so our team can review the vehicle and its specifications."],
    ctaText: "Our team can help you understand the information required and guide you through the next steps.",
    ctaGeneral: true,
  },
  {
    slug: "tanker-trucks",
    image: tankerTrucksImage,
    heroImage: tankerTrucksHeroImage,
    name: "Tanker Trucks",
    short: "Tanker Truck",
    noun: "tanker truck",
    heroTag: "Tanker trucks",
    heroTitle: "Sell Your Tanker Truck with Confidence",
    heroText: "Sell your used tanker truck with a professional valuation, clear communication and support throughout the selling process.",
    imageTag: "Used tanker vehicles",
    title: "We Buy Tanker Trucks",
    text: [
      "We buy used tanker trucks for fuel distribution, liquid transport and specialised commercial applications. Our team considers the vehicle's mechanical condition, tank structure, capacity and equipment to provide a professional valuation.",
      "Whether you are selling a single tanker truck or updating your commercial fleet, we help simplify the process with clear communication and guidance on the required paperwork.",
    ],
    pills: ["Professional vehicle and tank condition assessment", "Support for individual trucks and commercial fleets", "Guidance on documentation and transfer procedures"],
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Tanker Truck",
    features: ["We assess your truck's mechanical condition, tank structure, capacity and relevant equipment to determine a suitable purchase offer.", CLEAR, DOCS + " Additional requirements may apply to specialised tanker vehicles.", fleet("tanker truck")],
    steps: ["Provide your truck's make, model, registration year, mileage, tank capacity and intended transport use so we can assess your vehicle.", "Submit your vehicle details and available photos. Our team will review the tank, chassis, mechanical condition and relevant equipment to prepare an offer."],
  },
  {
    slug: "concrete-mixer-trucks",
    image: concreteMixerTrucksImage,
    heroImage: concreteMixerTrucksHeroImage,
    name: "Concrete Mixer Trucks",
    short: "Concrete Mixer Truck",
    noun: "concrete mixer truck",
    heroTag: "Concrete mixer trucks",
    heroTitle: "Sell Your Concrete Mixer Truck with Confidence",
    heroText: "Sell your used concrete mixer truck with a professional valuation, clear communication and support throughout the selling process.",
    imageTag: "Used construction vehicles",
    title: "We Buy Concrete Mixer Trucks",
    text: [
      "We buy used concrete mixer trucks used in construction, concrete production and commercial transport. Our team considers the vehicle's mechanical condition, chassis, mixing drum, hydraulic systems and related equipment to provide a professional valuation.",
      "Whether you are selling a single concrete mixer truck or updating your construction fleet, we help simplify the selling process with clear communication and guidance on the required paperwork.",
    ],
    pills: FLEET_PILLS("Professional vehicle and mixing equipment assessment"),
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Concrete Mixer Truck",
    features: ["We assess your truck's mechanical condition, chassis, mixing drum and hydraulic equipment to determine a suitable purchase offer.", CLEAR, DOCS, fleet("concrete mixer truck")],
    steps: ["Provide your truck's make, model, registration year, mileage and mixing drum details so we can assess your vehicle.", "Submit your vehicle details and available photos. Our team will review the truck's condition, mixing drum, hydraulic system and specifications to prepare an offer."],
  },
  {
    slug: "multilift-hook-lift-trucks",
    image: multiliftHookLiftTrucksImage,
    heroImage: multiliftHookLiftTrucksHeroImage,
    name: "Multilift Hook-Lift Trucks",
    short: "Multilift Truck",
    noun: "hook-lift truck",
    heroTag: "Multilift & hook-lift trucks",
    heroTitle: "Sell Your Multilift Truck with Confidence",
    heroText: "Sell your used hook-lift truck with a professional valuation, clear communication and support throughout the selling process.",
    imageTag: "Used container-handling vehicles",
    title: "We Buy Multilift and Hook-Lift Trucks",
    text: [
      "We buy used multilift and hook-lift trucks used for waste management, construction, recycling and container transport. Our team considers the truck's mechanical condition, chassis, hydraulic lifting system and container-handling equipment to provide a professional valuation.",
      "Whether you are selling an individual truck or updating your commercial fleet, we help simplify the process with clear communication and guidance on the required paperwork.",
    ],
    pills: FLEET_PILLS("Professional hydraulic system and vehicle assessment"),
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Multilift Truck",
    features: ["We assess your truck's chassis, mechanical condition, hydraulic system and container-handling equipment to determine a suitable purchase offer.", CLEAR, DOCS, fleet("hook-lift truck")],
    steps: ["Provide your truck's make, model, registration year, mileage and hook-lift system details so we can assess your vehicle.", "Submit your vehicle details and available photos. Our team will review the truck's condition, hydraulic lifting system and container-handling equipment to prepare an offer."],
  },
  {
    slug: "used-dump-trucks",
    image: usedDumpTrucksImage,
    heroImage: usedDumpTrucksHeroImage,
    name: "Used Dump Trucks",
    short: "Dump Truck",
    noun: "dump truck",
    heroTag: "Used dump trucks",
    heroTitle: "Sell Your Used Dump Truck with Confidence",
    heroText: "Sell your used dump truck with a professional valuation, clear communication and support throughout the selling process.",
    imageTag: "Used construction vehicles",
    title: "We Buy Used Dump Trucks",
    text: [
      "We buy used dump trucks and tipper trucks used in construction, earthmoving and material transport. Our team considers the vehicle's mechanical condition, chassis, engine and hydraulic tipping system to provide a professional valuation.",
      "Whether you are selling a single vehicle or updating your construction fleet, we help simplify the process with clear communication and guidance on the required paperwork.",
    ],
    pills: FLEET_PILLS("Professional mechanical and hydraulic system assessment"),
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Used Dump Truck",
    features: ["We assess your truck's mechanical condition, chassis, tipping body and hydraulic system to determine a suitable purchase offer.", CLEAR, DOCS, "Whether you are selling one dump truck or multiple construction vehicles, we help coordinate the valuation process."],
    steps: ["Provide your truck's make, model, registration year, mileage and tipping body details so we can assess your vehicle.", "Submit your vehicle details and available photos. Our team will review the truck's condition, hydraulic system and specifications to prepare an offer."],
  },
  {
    slug: "3500-kg-light-trucks",
    image: lightTrucksImage,
    heroImage: lightTrucksHeroImage,
    name: "3,500 kg Trucks",
    short: "3,500 kg Truck",
    noun: "light truck",
    heroTag: "3,500 kg light trucks",
    heroTitle: "Sell Your 3,500 kg Truck with Confidence",
    heroText: "Get a professional valuation for your 3,500 kg light truck, with clear payment and support throughout the selling process.",
    imageTag: "Light commercial vehicles",
    title: "We Buy 3,500 kg Light Trucks",
    text: [
      "We buy used light commercial trucks with a maximum authorised mass of up to 3,500 kg. Our team considers the vehicle's age, mileage, mechanical condition, body configuration and overall condition to provide a professional valuation.",
      "Whether you're selling a delivery truck, dropside vehicle or another light commercial truck, we help simplify the process with clear communication and guidance on the required paperwork.",
    ],
    pills: PILLS,
    simplerTag: "Our selling benefits",
    simplerTitle: "A Simpler Way to Sell Your Light Commercial Vehicle",
    features: ["We assess your truck's age, mileage, mechanical condition and body configuration to determine a suitable purchase offer.", "Understand the valuation, selling conditions and next steps through straightforward communication.", "Receive guidance with the required vehicle documents and ownership transfer procedures.", "Whether you're selling one light truck or several commercial vehicles, we help coordinate the selling process."],
    steps: ["Provide your truck's make, model, registration year, mileage and body type.", "Submit your vehicle details so our team can review its condition, specifications and commercial configuration."],
  },
  {
    slug: "tipper-truck-with-crane",
    image: tipperTruckWithCraneImage,
    heroImage: tipperTruckWithCraneHeroImage,
    name: "Tipper Trucks with Crane",
    short: "Tipper Truck with Crane",
    noun: "truck",
    heroTag: "Tipper trucks with crane",
    heroTitle: "Sell Your Tipper Truck with Crane with Confidence",
    heroText: "Get a professional valuation for your tipper truck with crane, with clear communication and support throughout the selling process.",
    imageTag: "Used commercial vehicles",
    title: "We Buy Tipper Trucks with Cranes",
    text: [
      "We buy used tipper trucks fitted with cranes for construction, material handling and commercial operations. Our team considers the truck's mechanical condition, tipping body, crane equipment and specifications when preparing a valuation.",
      "Whether you're selling an individual vehicle or updating your commercial fleet, we help simplify the selling process with professional assessment and practical support.",
    ],
    pills: PILLS.map((p, i) => (i === 0 ? "Professional vehicle and crane assessment" : p)) as [string, string, string],
    simplerTag: "Why sell with us?",
    simplerTitle: "A Simpler Way to Sell Your Tipper Truck with a Crane",
    features: ["We assess the truck's condition, crane specifications, tipping body and hydraulic equipment to determine a suitable purchase offer.", "Understand the valuation, selling conditions and next steps through straightforward communication with our team.", "Receive guidance on vehicle paperwork, ownership transfer and the administrative procedures required to complete the sale.", "Whether you're selling one tipper truck with a crane or multiple commercial vehicles, we help coordinate the selling process according to your needs."],
    steps: ["Provide your truck's make, model, registration year, mileage and details of the crane and tipping equipment.", "Submit your vehicle details so our team can review the truck's condition, hydraulic systems and lifting equipment."],
    ctaText: "Tell us about your truck and crane equipment so our team can help you understand the next steps towards a professional purchase offer.",
  },
  {
    slug: "truck-mounted-crane",
    image: truckMountedCraneImage,
    heroImage: truckMountedCraneHeroImage,
    name: "Truck-Mounted Cranes",
    short: "Truck-Mounted Crane",
    noun: "truck-mounted crane",
    heroTag: "Truck-mounted crane trucks",
    heroTitle: "Sell Your Truck-Mounted Crane with Confidence",
    heroText: "Get a professional valuation for your truck-mounted crane with clear communication and support throughout the selling process.",
    imageTag: "Used commercial vehicles",
    title: "We Buy Truck-Mounted Cranes",
    text: [
      "We buy used truck-mounted cranes and commercial vehicles equipped with lifting systems. Our team considers the vehicle's mechanical condition, crane specifications and lifting equipment to provide a professional valuation.",
      "Whether you are selling an individual crane truck or updating your commercial fleet, we help simplify the process with guidance on the required paperwork.",
    ],
    pills: PILLS,
    simplerTag: "Our selling benefits",
    simplerTitle: "A Simpler Way to Sell Your Commercial Vehicle",
    features: ["We assess your crane truck's condition, lifting equipment and specifications to determine a suitable purchase offer.", "Understand the valuation, selling conditions and next steps through straightforward communication.", "Receive guidance with the required vehicle documents and ownership transfer procedures.", "Whether you are selling one crane truck or several commercial vehicles, we help coordinate the selling process."],
    steps: ["Provide your truck's make, model, registration year, mileage and crane specifications.", "Submit your vehicle details so our team can review the truck's condition and lifting equipment."],
  },
  {
    slug: "urgent-crane-truck-sale",
    image: urgentCraneTruckSaleImage,
    heroImage: urgentCraneTruckSaleHeroImage,
    name: "Urgent Crane Truck Sale",
    short: "Crane Truck",
    noun: "crane truck",
    heroTag: "Urgent crane truck sale",
    heroTitle: "Sell Your Crane Truck Urgently!",
    heroText: "Get a professional valuation for your crane truck and guidance throughout the selling process.",
    imageTag: "Urgent commercial vehicles",
    title: "We Buy Crane Trucks for Urgent Sale",
    text: [
      "If you need to sell your crane truck quickly, we help simplify the process with a professional vehicle valuation and clear communication. Our team considers the truck's mechanical condition, crane equipment and specifications when reviewing your vehicle.",
      "Whether you're selling a single crane truck or updating your commercial fleet, we provide guidance on the selling process and required documentation.",
    ],
    pills: PILLS,
    simplerTag: "Our selling benefits",
    simplerTitle: "A Simpler Way to Sell Your Crane Truck",
    features: ["We assess your truck's condition, crane equipment and specifications to determine a suitable purchase offer.", "Understand the valuation, selling conditions and next steps through straightforward communication.", "Receive guidance with the required vehicle documents and ownership transfer procedures.", "Whether you're selling one crane truck or several commercial vehicles, we help coordinate the selling process."],
    steps: ["Provide your truck's make, model, registration year, mileage and crane specifications.", "Submit your vehicle details so our team can review its condition and equipment."],
  },
];
