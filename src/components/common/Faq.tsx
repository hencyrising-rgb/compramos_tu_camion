import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Section from "./Section";
import Tag from "./Tag";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section className="mb-18 md:mb-[110px]">
      <div className="grid gap-[64px] lg:grid-cols-[1fr_2fr]">
        <div>
          <Tag>FAQs</Tag>
          <h2 className="mt-[15px] text-2xl font-medium text-navy md:text-[42px] md:leading-[52px] font-secondary">Frequently Asked Questions About Selling Trucks</h2>
          <p className="mt-[15px] text-[16px] leading-[28px]">Can't find the answer you're looking for? Our team is available to answer any questions about selling your truck.</p>
        </div>

        <div className="divide-y divide-border border-y border-[#E7E7E8]">
          {items.map(({ q, a }, i) => (
            <div key={q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-[20px] text-left text-[16px] leading-[20px] md:leading-[16px] font-medium text-[#3B3F45]"
              >
                {q}
                {open === i ? <Minus size={14} color="#F17612" /> : <Plus size={14} color="#9D9FA2" />}
              </button>
              {open === i && <p className="pb-4 text-[14px] leading-[22px] text-gray">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
