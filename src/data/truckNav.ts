import tab1 from "../assets/Types of Trucks/tab1.png";
import tab2 from "../assets/Types of Trucks/tab2.png";
import tab3 from "../assets/Types of Trucks/tab3.png";
import tab4 from "../assets/Types of Trucks/tab4.png";
import tab5 from "../assets/Types of Trucks/tab5.png";
import tab6 from "../assets/Types of Trucks/tab6.png";
import tab7 from "../assets/Types of Trucks/tab7.png";
import tab8 from "../assets/Types of Trucks/tab8.png";
import tab9 from "../assets/Types of Trucks/tab9.png";
import tab10 from "../assets/Types of Trucks/tab10.png";
import tab11 from "../assets/Types of Trucks/tab11.png";
import tab12 from "../assets/Types of Trucks/tab12.png";
// Data used by the Truck Types page, the category tiles and the link grid

const photo = (slug: string) => `/images/truck-types/${slug}.jpg`;
const detail = (slug: string) => `/truck-types/${slug}`;

// 8 tiles shown on every truck page ("We Buy Different Types of Trucks")
export const truckCategories = [
  { title: "Tractor Units", text: "Long-haul and regional tractor units from all major manufacturers.", image: "/images/type-tractor-units.jpg", to: detail("tractor-units") },
  { title: "Rigid Trucks", text: "Urban and regional rigid trucks in all configurations.", image: "/images/type-rigid-trucks.jpg", to: detail("tractor-units") },
  { title: "Refrigerated Trucks", text: "Temperature-controlled vehicles for food and pharmaceutical transport.", image: "/images/type-refrigerated-trucks.jpg", to: detail("refrigerated-trucks") },
  { title: "Tipper Trucks", text: "Construction and aggregates tipper trucks of all capacities.", image: "/images/type-tipper-trucks.jpg", to: detail("used-dump-trucks") },
  { title: "Crane Trucks", text: "Truck-mounted cranes and specialist lifting vehicles.", image: "/images/type-crane-trucks.jpg", to: detail("truck-mounted-crane") },
  { title: "Flatbed Trucks", text: "Platform and flatbed trucks for oversize and general loads.", image: "/images/type-flatbed-trucks.jpg", to: "/truck-types" },
  { title: "Tanker Trucks", text: "Fuel, chemical and liquid tanker vehicles.", image: "/images/type-tanker-trucks.jpg", to: detail("tanker-trucks") },
  { title: "Other Commercial", text: "Other heavy commercial vehicles and specialist equipment.", image: "/images/type-other-commercial.jpg", to: "/truck-types" },
];

// 10 small cards ("Explore Specific Truck Types")
export const truckLinks = [
  { title: "Crane Trucks", slug: "truck-mounted-crane" },
  { title: "Dump Trucks", slug: "used-dump-trucks" },
  { title: "Multilift / Hook-Lift", slug: "multilift-hook-lift-trucks" },
  { title: "Cement Mixer Trucks", slug: "concrete-mixer-trucks" },
  { title: "Tankers", slug: "tanker-trucks" },
  { title: "Tractor Units", slug: "tractor-units" },
  { title: "Refrigerated Trucks", slug: "refrigerated-trucks" },
  { title: "Tipper Trucks", slug: "tipper-truck-with-crane" },
  { title: "Parcel Delivery Trucks", slug: "parcel-delivery-trucks" },
  { title: "3,500 kg Trucks", slug: "3500-kg-light-trucks" },
].map(({ title, slug }) => ({ title, image: photo(slug), to: detail(slug) }));

// Tabs on the Truck Types page
const card = (image: string, slug: string, title: string, text: string, label: string) => ({
  image,
  title,
  text,
  button: { label, to: detail(slug) },
});

export const truckTabs = [
  {
    name: "Lifting & Crane",
    items: [
      card(tab1, "urgent-crane-truck-sale", "Urgent Crane Truck Sale", "Sell your crane truck quickly with a specialist valuation, secure payment and help with the paperwork.", "Sell Urgently"),
      card(tab2, "truck-mounted-crane", "Truck-Mounted Crane", "Get a specialist valuation for trucks with loading cranes, including different crane brands and configurations.", "Sell Crane Truck"),
      card(tab3, "tipper-truck-with-crane", "Tipper Truck with Crane", "Sell a tipper truck fitted with a crane, with specialist assessment, paperwork support and collection across Spain.", "Sell Tipper with Crane"),
      card(tab4, "3500-kg-light-trucks", "3,500 kg Light Trucks", "Get a valuation for a 3,500 kg light commercial truck, with secure payment and help with the paperwork.", "Sell 3,500 kg Truck"),
    ],
  },
  {
    name: "Construction & Industrial",
    items: [
      card(tab5, "used-dump-trucks", "Used Dump Trucks", "Sell your used dump truck with a professional valuation based on its mechanical condition, chassis and hydraulic tipping system.", "Sell Your Dump Truck"),
      card(tab6, "multilift-hook-lift-trucks", "Multilift Hook-Lift Truck", "Sell your hook-lift truck with an expert valuation of its hydraulic lifting system, chassis and container-handling equipment.", "Sell Your Multilift Truck"),
      card(tab7, "concrete-mixer-trucks", "Concrete Mixer Trucks", "Get a professional valuation for your used concrete mixer truck, including its chassis, mixing drum, capacity and related equipment.", "Sell Your Concrete Mixer"),
      card(tab8, "tanker-trucks", "Tanker Trucks", "Sell your used tanker truck with a valuation that considers the tank, vehicle condition, capacity and specialised transport equipment.", "Sell Your Tanker Truck"),
    ],
  },
  {
    name: "Transport & Distribution",
    items: [
      card(tab9, "tractor-units", "Tractor Units", "Sell your used tractor unit with a professional valuation, support with the selling process and guidance for individual vehicles or entire fleets.", "Sell Your Tractor Unit"),
      card(tab10, "refrigerated-trucks", "Refrigerated Trucks", "Sell refrigerated or insulated trucks with a valuation that considers the vehicle, cooling equipment, condition and transport requirements.", "Sell Your Refrigerated Truck"),
      card(tab11, "tauliner-curtainsider-trucks", "Tauliner & Curtainsider", "Get a professional valuation for curtainsider trucks, including rigid and semi-trailer configurations, based on their condition and specifications.", "Sell Your Tauliner Truck"),
      card(tab12, "parcel-delivery-trucks", "Parcel Delivery Trucks", "Sell your parcel delivery truck, from light 3,500 kg vehicles to larger distribution trucks, with professional valuation support.", "Sell Your Parcel Truck"),
    ],
  },
];
