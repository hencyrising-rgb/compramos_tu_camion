
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "../common/Container";
import Tag from "../common/Tag";
import Button from "../common/Button";
import CheckList from "../common/CheckList";
import {
  ADDRESS,
  EMAIL,
  PHONE,
  PHONE_LINK,
  WHATSAPP_LINK,
} from "../../data/contact";
import bg from "../../assets/footer.png";
import logo from "../../assets/darklogo.png";

const solutions = [
  { to: "/sell-your-truck", label: "Sell Your Truck" },
  { to: "/business-fleet-sales", label: "Business & Fleet Sales" },
  { to: "/special-selling-situations", label: "Special Selling Situations" },
  { to: "/sell-by-make-model", label: "Sell by Make & Model" },
  { to: "/documents-required", label: "Documents Required to Sell a Truck" },
];

const company = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/collection-across-spain", label: "Collection across Spain" },
  { to: "/about-us", label: "About Us" },
  { to: "/sell-by-make-model", label: "Truck types" },
  { to: "/blog", label: "Blog" },
];

function LinkColumn({
  title,
  items,
}: {
  title: string;
  items: { to: string; label: string }[];
}) {
  return (
    <div className="w-full min-w-0">
      <h4 className="text-base leading-5 font-medium text-white md:text-[18px] md:leading-[18px]">
        {title}
      </h4>

      <ul className="mt-4 space-y-3 text-sm leading-5 text-[#E7E7E8] md:mt-[25px] md:space-y-[20px] md:text-[16px] md:leading-[16px]">
        {items.map(({ to, label }) => (
          <li key={label} className="min-w-0 break-words">
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      {/* Ready to sell banner */}
      <Container className="relative z-10 -mb-45 w-full min-w-0">
        <div
          className="relative overflow-hidden rounded-3xl bg-navy bg-cover bg-center bg-no-repeat px-4 py-10 text-center sm:py-[60px]"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <div className="relative min-w-0 [&_a]:transition-colors [&_a:hover]:!text-primary [&_button]:transition-colors [&_button:hover]:!text-primary">
            <Tag cta>Get started today</Tag>

            <h2 className="mt-[15px] font-secondary text-2xl leading-tight font-medium text-white sm:text-3xl md:text-[40px] md:leading-[40px]">
              Ready to Sell Your Truck?
            </h2>

            <p className="mx-auto mt-4 text-sm leading-6 text-[#E7E7E8] sm:mt-[20px] sm:text-base sm:leading-[16px]">
              Tell us about your vehicle and request a free valuation. Our team
              is ready to assist you.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-[20px] sm:mt-[20px]">
              <Button variant="success" href={WHATSAPP_LINK}>
                Chat on WhatsApp
              </Button>

              <Button href={PHONE_LINK}>Call Us Today</Button>
            </div>

            <CheckList
              items={[
                "Professional Valuation",
                "Clear Process",
                "Collection Across Spain",
              ]}
              className="mt-5 justify-center gap-[15px]"
            />
          </div>
        </div>
      </Container>

      {/* Footer */}
      <footer className="mx-2 mb-2 w-auto min-w-0 overflow-hidden rounded-3xl bg-dark pb-6 pt-[190px] text-white/70 sm:pt-[224px] md:pb-[30px] [&_a]:transition-colors [&_a:hover]:!text-primary [&_button]:transition-colors [&_button:hover]:!text-primary">
        <Container className="w-full min-w-0">
          <div className="grid w-full min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[2fr_1.5fr_1fr_1.5fr]">
            {/* About */}
            <div className="w-full min-w-0">
              <img
                src={logo}
                alt="Compramos Tu Camión"
                className="h-auto w-full max-w-[220px] object-contain object-left sm:max-w-[240px] md:h-[60px] md:w-auto"
              />

              <p className="mt-4 max-w-[408px] break-words text-sm leading-6 md:mt-[20px] md:text-base md:leading-[28px]">
                Used truck buying specialists in Spain. We assist private
                owners, operators and transport companies with the sale of
                commercial vehicles.
              </p>
            </div>

            {/* Selling Solutions */}
            <LinkColumn title="Selling Solutions" items={solutions} />

            {/* Company */}
            <LinkColumn title="Company" items={company} />

            {/* Contact */}
            <div className="w-full min-w-0">
              <h4 className="text-base leading-5 font-medium text-white md:text-[18px] md:leading-[18px]">
                Contact
              </h4>

              <ul className="mt-4 space-y-4 text-sm leading-5 text-[#E7E7E8] md:mt-[25px] md:space-y-[20px] md:text-base md:leading-[20px]">
                <li className="flex min-w-0 items-start gap-2">
                  <Phone size={18} className="mt-0.5 shrink-0" />
                  <a href={`tel:${PHONE}`} className="min-w-0 break-words">
                    {PHONE}
                  </a>
                </li>

                <li className="flex min-w-0 items-start gap-2">
                  <Mail size={18} className="mt-0.5 shrink-0" />
                  <a href={`mailto:${EMAIL}`} className="min-w-0 break-all">
                    {EMAIL}
                  </a>
                </li>

                <li className="flex min-w-0 items-start gap-2">
                  <MapPin size={18} className="mt-0.5 shrink-0" />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 break-words"
                  >
                    {ADDRESS}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 flex min-w-0 flex-col justify-between gap-4 border-t border-[#3B3F45] pt-6 text-xs leading-5 sm:flex-row sm:items-center md:mt-[30px] md:pt-[30px] md:text-[14px] md:leading-[14px]">
            <p className="min-w-0 break-words">
              © 2026 Compramos Tu Camion. All rights reserved.
            </p>

            <div className="flex min-w-0 flex-wrap gap-x-5 gap-y-3 text-xs md:gap-[24px] md:text-[14px]">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/legal-notice">Legal Notice</Link>
              <Link to="/cookie-policy">Cookie Policy</Link>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
}
