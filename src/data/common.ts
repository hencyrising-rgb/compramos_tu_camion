
import Customer1 from "../assets/customer/Customer.png";
import Customer2 from "../assets/customer/Customer2.png";
import Customer3 from "../assets/customer/customer3.png";

import icon from "../assets/Manufacturers/MANUFACTURERS (1).png";
import icon2 from "../assets/Manufacturers/MANUFACTURERS (2).png";
import icon3 from "../assets/Manufacturers/MANUFACTURERS (3).png";
import icon4 from "../assets/Manufacturers/MANUFACTURERS (4).png";
import icon5 from "../assets/Manufacturers/MANUFACTURERS (5).png";
import icon6 from "../assets/Manufacturers/MANUFACTURERS (6).png";
import icon7 from "../assets/Manufacturers/MANUFACTURERS (7).png";

import recent from "../assets/recent.png";
import recent2 from "../assets/recent2.png";
import recent3 from "../assets/recent3.png";
import recent4 from "../assets/recent4.png";

import category from "../assets/category/category.png";
import category2 from "../assets/category/category2.png";
import category3 from "../assets/category/category3.png";
import category4 from "../assets/category/category4.png";
import category5 from "../assets/category/category5.png";
import category6 from "../assets/category/category6.png";
import category7 from "../assets/category/category7.png";
import category8 from "../assets/category/category8.png";

export const truckCategories = [
  {
    image: category,
    title: "Tractor Units",
    description: "Long-haul and regional tractor units from all major manufacturers.",
  },
  {
    image: category2,
    title: "Rigid Trucks",
    description: "Reliable rigid trucks for urban, regional and long-distance transport.",
  },
  {
    image: category3,
    title: "Refrigerated Trucks",
    description: "Temperature-controlled trucks for food and specialist deliveries.",
  },
  {
    image: category4,
    title: "Tipper Trucks",
    description: "Heavy-duty tipper trucks for construction and material transport.",
  },
  {
    image: category5,
    title: "Crane Trucks",
    description: "Truck-mounted cranes for lifting and specialist transport operations.",
  },
  {
    image: category6,
    title: "Flatbed Trucks",
    description: "Versatile flatbed trucks for transporting heavy and oversized loads.",
  },
  {
    image: category7,
    title: "Tanker Trucks",
    description: "Specialist tanker trucks for transporting liquids and bulk materials.",
  },
  {
    image: category8,
    title: "Other Commercial",
    description: "A wide range of specialist and other commercial vehicles.",
  },
];

export const testimonials = [
  {
    name: "Annette Black",
    city: "Valencia",
    text: "The process was very straightforward. They assessed my truck quickly and the whole transaction was handled professionally.",
    image: Customer1,
  },
  {
    name: "Leslie Alexander",
    city: "Madrid",
    text: "I needed to sell my refrigerated truck urgently and they helped me through the whole process efficiently. Highly recommended.",
    image: Customer2,
  },
  {
    name: "Esther Howard",
    city: "Sevilla",
    text: "The process is very simple. I entered the license plate number, received a valuation, and sold my car the same day. Very professional.",
    image: Customer3,
  },
];

export const brands = [
  { name: "Mercedes-Benz", logo: icon },
  { name: "Scania", logo: icon2 },
  { name: "Volvo", logo: icon3 },
  { name: "DAF", logo: icon4 },
  { name: "MAN", logo: icon5 },
  { name: "Iveco", logo: icon6 },
  { name: "Renault", logo: icon7 },
];

export const valuationPoints = [
  "Fair and transparent truck valuation",
  "Quick collection across Spain",
  "We handle the paperwork for you",
];

export const ctaBadges = ["Free Valuation", "Personalised Service", "Nationwide Enquiries"];


export const recentPurchases = [
  {
    image: recent,
    year: 2018,
    category: "Tractor Unit",
    brand: "Scania",
    title: "R500 Tractor Unit",
    location: "Madrid, Spain",
  },
  {
    image: recent2,
    year: 2017,
    category: "Tractor Unit",
    brand: "Mercedes-Benz",
    title: "Actros 1845",
    location: "Barcelona, Spain",
  },
  {
    image: recent3,
    year: 2016,
    category: "Refrigerated Truck",
    brand: "DAF",
    title: "XF 460 Refrigerated",
    location: "Valencia, Spain",
  },
  {
    image: recent4,
    year: 2015,
    category: "Tipper Truck",
    brand: "Volvo",
    title: "FH 500 Tipper",
    location: "Sevilla, Spain",
  },
];


export const defaultFaqs = [
  { q: "How can I sell my truck as a private owner?", a: "As a private owner, you can sell your truck by requesting a free valuation through our website. Our team will review your truck details and contact you to discuss the next steps of the sale." },
  { q: "What information do I need to request a valuation?", a: "We need the make, model, registration year, mileage and general condition of your truck." },
  { q: "How is my truck's value assessed?", a: "We review your truck's specifications, condition and relevant market considerations." },
  { q: "What documents are needed to sell my truck?", a: "The documents depend on your vehicle and situation. Our team will explain what applies to you." },
  { q: "How does payment work?", a: "Our team explains the payment terms when we discuss the offer, before you decide to proceed." },
  { q: "Can you arrange collection of my truck?", a: "Yes. We coordinate collection across Spain at a time that suits you." },
];
