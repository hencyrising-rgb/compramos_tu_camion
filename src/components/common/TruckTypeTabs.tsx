
import { useState } from "react";
import { Link } from "react-router-dom";
import Section from "./Section";
import { truckTabs } from "../../data/truckNav";

export default function TruckTypeTabs() {
  const [active, setActive] = useState(0);

  return (
    <Section bg="light" id="types" className="pb-18 md:pb-[110px]">
      {/* Section Heading */}
      <h2 className="text-center font-secondary text-[28px] leading-[38px] font-semibold text-navy md:text-[32px] md:leading-[42px]">
        Explore the Types of Trucks We Buy
      </h2>

      {/* Category Tabs */}
      <div className="mx-auto mt-[30px] flex w-full max-w-[1012px] flex-col items-center justify-between gap-2.5 rounded-[24px] border border-[#CECFD0] bg-white p-2.5 md:flex-row md:gap-4 md:rounded-full md:px-[15px] md:py-[12px]">
        {truckTabs.map((tab, i) => (
          <button
            key={tab.name}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className={`w-full flex-1 rounded-full px-4 py-[15px] text-[15px] leading-[18px] font-medium transition-all duration-300 md:max-w-[310px] md:py-[18px] md:text-[17px] ${
              active === i
                ? "bg-[#F17612] text-white shadow-[0_3px_8px_rgba(241,118,18,0.2)]"
                : "bg-[#F4F5F7] text-[#3B3F45] hover:bg-[#E9EAED]"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Truck Cards */}
      <div className="mt-[26px] grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {truckTabs[active].items.map((item) => (
          <article
            key={item.title}
            className="flex h-full flex-col rounded-[12px] border border-[#E7E7E8] bg-white p-[17px] transition-shadow duration-300 hover:shadow-lg"
          >
            {/* Truck Image */}
            <div className="w-full overflow-hidden rounded-[12px] aspect-[16/10]">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Truck Details */}
            <h3 className="mt-[20px] text-[20px] leading-[26px] font-semibold text-dark">
              {item.title}
            </h3>

            <p className="mt-[12px] flex-1 text-[15px] leading-[26px] text-gray">
              {item.text}
            </p>

            {/* Button */}
            <Link
              to={item.button.to}
              className="mt-[30px] mb-[5px] inline-flex w-fit items-center justify-center rounded-full border border-[#092B55] px-[25px] py-[13px] text-[16px] leading-[20px] font-medium text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {item.button.label}
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
  