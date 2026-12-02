
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Button from "../common/Button";
import LanguageSwitcher from "../common/LanguageSwitcher";
import logo from "../../assets/Logo.png";

const links = [
  { to: "/", label: "Sell Your Truck" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/collection-across-spain", label: "Collection across Spain" },
  { to: "/about-us", label: "About Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isThankYouPage = pathname === "/thank-you";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Navbar */}
      <header
        className={`absolute inset-x-0 z-40 ${
          isThankYouPage
            ? "top-2 sm:top-[20px] "
            : "top-3.5 px-3.5 sm:top-10 sm:px-6 lg:px-10"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1840px] items-center justify-between gap-3 rounded-xl ${
            isThankYouPage
              ? "h-[60px] bg-[#F3F3F3] px-3 sm:h-[68px] sm:px-5 md:h-[75px] md:px-6 xl:h-[82px] xl:px-[25px]"
              : "h-[68px] bg-white px-4 sm:h-[78px] sm:px-6 md:h-[90px] md:px-7 xl:h-[100px] xl:px-[30px]"
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center"
          >
            <img
              src={logo}
              alt="Compramos Tu Camión"
              className="h-auto w-[90px] object-contain sm:w-[140px] md:w-[170px] xl:w-[190px] 2xl:w-[224px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-[30px]">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `whitespace-nowrap font-primary text-[14px] leading-[18px] font-medium transition-colors duration-200 2xl:text-[18px] ${
                    isActive
                      ? "text-primary"
                      : "text-dark hover:text-primary"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 xl:ml-0">
            <LanguageSwitcher />

            {/* Desktop CTA */}
            <div className="hidden xl:block">
              <Button
                href="/get-a-free-valuation#valuation"
                className="!whitespace-nowrap !px-5 !py-3 !text-[14px] !leading-[18.57px] !font-medium !bg-primary !text-white hover:!bg-navy 2xl:!px-[30px] 2xl:!py-4 2xl:!text-[18px]"
              >
                Get a free valuation
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-navy transition hover:bg-gray-100 xl:hidden"
            >
              <Menu size={25} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed left-0 top-0 z-50 flex h-dvh w-[85%] max-w-[360px] flex-col bg-white transition-transform duration-300 ease-in-out xl:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-[75px] shrink-0 items-center justify-between border-b border-border px-5">
          <Link to="/" onClick={closeMenu}>
            <img
              src={logo}
              alt="Compramos Tu Camión"
              className="w-[140px] object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-navy transition hover:bg-gray-200"
          >
            <X size={22} />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex flex-1 flex-col gap-2 overflow-y-auto px-5 py-7">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-lg px-4 py-4 font-primary text-[15px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-orange-50 text-primary"
                    : "text-dark hover:bg-gray-50 hover:text-primary"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar CTA */}
        <div className="shrink-0 border-t border-border p-5">
          <Button
            href="/get-a-free-valuation#valuation"
            className="w-full !justify-center !rounded-full"
          >
            Get a free valuation
          </Button>
        </div>
      </aside>
    </>
  );
}
