import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "../common/Container";
import Tag from "../common/Tag";
import Button from "../common/Button";
import CheckList from "../common/CheckList";
import { ADDRESS, EMAIL, PHONE, PHONE_LINK, WHATSAPP_LINK } from "../../data/contact";
import bg from "../../assets/bg3.png";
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

function LinkColumn({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-[18px] leading-[18px] font-medium text-white">{title}</h4>
      <ul className="mt-[25px] space-y-[20px] text-[16px] text-[#E7E7E8] leading-[16px]">
        {items.map(({ to, label }) => (
          <li key={label}><Link to={to} className="hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      {/* "Ready to sell" banner overlapping the footer */}
     {/* Ready to sell banner overlapping the footer */}
<Container className="relative z-10 -mb-45">
  <div
    className="relative overflow-hidden rounded-3xl bg-navy bg-cover bg-center bg-no-repeat px-4 py-[60px] text-center"
    style={{ backgroundImage: `url(${bg})` }}
  >
    <div className="relative py-0">
      <Tag>Get started today</Tag>

      <h2 className="mt-[15px] text-2xl leading-[40px] font-medium text-white md:text-[40px] font-secondary">
        Ready to Sell Your Truck?
      </h2>

      <p className="mt-[20px] text-[16px] leading-[16px] text-[#E7E7E8]">
        Tell us about your vehicle and request a free valuation. Our team is ready to assist you.
      </p>

      <div className="mt-[20px] flex flex-wrap justify-center gap-3">
        <Button variant="success" href={WHATSAPP_LINK}>
          Chat on WhatsApp
        </Button>
        <Button href={PHONE_LINK}>Call Us Today</Button>
      </div>

      <CheckList
        items={["Professional Valuation", "Clear Process", "Collection Across Spain"]}
        className="mt-5 justify-center"
      />
    </div>
  </div>
</Container>

      <footer className="mx-2 mb-2 rounded-3xl bg-dark pb-[30px] pt-[224px] text-white/70">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr_1.5fr]">
            <div>
              <img src={logo} alt="Compramos Tu Camión" className="h-[60px]" />
              <p className="mt-[20px] max-w-[408px] text-[16px] leading-[28px]">
                Used truck buying specialists in Spain. We assist private owners, operators and transport companies with the sale of commercial vehicles.
              </p>
            </div>

            <LinkColumn title="Selling Solutions" items={solutions} />
            <LinkColumn title="Company" items={company} />

            <div>
              <h4 className="text-[18px] leading-[18px] font-medium text-white">Contact</h4>
              <ul className="mt-[25px] space-y-[20px] text-[16px] leading-[20px] text-[#E7E7E8]">
                <li className="flex gap-2"><Phone size={20} className="shrink-0" /> {PHONE}</li>
                <li className="flex gap-2"><Mail size={20} className="shrink-0" /> {EMAIL}</li>
                <li className="flex gap-2"><MapPin size={20} className="shrink-0" /> {ADDRESS}</li>
              </ul>
            </div>
          </div>

          <div className="mt-[30px] flex flex-col justify-between gap-3 border-t border-white/10 pt-[30px] text-[14px] leading-[14px] sm:flex-row">
            <p>© 2026 Compramos Tu Camion. All rights reserved.</p>
            <div className="flex gap-[24px] text-[14px]">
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
