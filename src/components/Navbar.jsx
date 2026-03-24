import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaTimes,
} from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";

const serviceLinks = [
  { to: "/services/webdevelopment", label: "Web Development" },
  { to: "/services/cybersecurity", label: "Cyber Security" },
  { to: "/services/digitalmarketing", label: "Digital Marketing" },
  { to: "/services/salesolution", label: "Sales Solutions" },
  { to: "/services/monitoringservices", label: "Monitoring Services" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/Sharimsolutions",
    label: "Facebook",
    icon: FaFacebook,
  },
  {
    href: "https://www.instagram.com/sharimsolutions",
    label: "Instagram",
    icon: FaInstagram,
  },
  {
    href: "https://www.linkedin.com/company/sharimsolutions",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
];

const linkBase =
  "text-sm font-medium text-white/72 transition hover:text-white";

export default function Navbar() {
  const location = useLocation();
  const servicesRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (
        isServicesOpen &&
        servicesRef.current &&
        !servicesRef.current.contains(event.target)
      ) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isServicesOpen]);

  const servicesActive = location.pathname.startsWith("/services");

  return (
    <header className="sticky top-0 z-[100]">
      <div className="border-b border-white/8 bg-black/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-center sm:justify-between gap-3 px-4 py-2 text-sm text-white/68 sm:px-6 lg:px-8">
          <div className="flex w-full sm:w-auto items-center justify-center sm:justify-start gap-4">
            <a
              href="tel:+923229554145"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <FaPhone className="text-xs text-[#e7c348]" />
              <span>+92 322 9554145</span>
            </a>
            <a
              href="mailto:hr@sharims.com"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <FaEnvelope className="text-xs text-[#e7c348]" />
              <span>hr@sharims.com</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-[#e7c348]/25 bg-[#e7c348]/10 px-3 py-1 text-xs font-medium text-[#f5d773] sm:inline-flex">
              Web, security, growth, and monitoring
            </span>
            <div className="hidden sm:flex items-center gap-2">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-[#e7c348]/40 hover:text-[#f5d773]"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-300 ${
          isScrolled
            ? "border-white/10 bg-black/90 shadow-[0_20px_60px_rgba(0,0,0,0.58)] backdrop-blur-xl"
            : "border-white/8 bg-[#030303]/82 backdrop-blur-lg"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center">
            <img
              src="/assets/logo.gif"
              alt="Sharim Solutions"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              end={true}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/72 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              Home
            </NavLink>

            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsServicesOpen((current) => !current)}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                  servicesActive
                    ? "bg-white/10 text-white"
                    : "text-white/72 hover:bg-white/5 hover:text-white"
                }`}
              >
                Services
                <FiChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isServicesOpen && (
                <div className="absolute left-1/2 top-full pt-2 -translate-x-1/2">
                  <div className="w-72 overflow-hidden rounded-3xl border border-white/10 bg-[#050505]/98 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl">
                    {serviceLinks.map((service) => (
                      <NavLink
                        key={service.to}
                        to={service.to}
                        className={({ isActive }) =>
                          `block rounded-2xl px-4 py-3 text-sm transition ${
                            isActive
                              ? "bg-white/10 text-white"
                              : "text-white/70 hover:bg-white/6 hover:text-white"
                          }`
                        }
                      >
                        {service.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/72 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              About
            </NavLink>

            <NavLink
              to="/social"
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/72 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              Social Media
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/72 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="/#services"
              className="rounded-full border border-white/10 px-5 py-2 text-sm font-medium text-white/70 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
            >
              Explore Services
            </a>
            <Link
              to="/contact"
              className="rounded-full bg-gradient-to-r from-[#f6d268] to-[#c27404] px-6 py-2 text-sm font-semibold text-black shadow-lg shadow-[#e7c348]/20 transition hover:from-[#f3c84c] hover:to-[#a15b00] hover:shadow-[#e7c348]/30"
            >
              Start a Project
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition hover:border-[#e7c348]/40 lg:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="border-t border-white/10 bg-black/95 px-4 py-4 lg:hidden">
            <div className="space-y-1">
              <NavLink
                to="/"
                end={true}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                Home
              </NavLink>

              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setIsMobileServicesOpen(prev => !prev);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
                >
                  <span>Services</span>
                  <FiChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isMobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isMobileServicesOpen && (
                    <motion.div
                      key="mobile-services-dropdown"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-0.5 py-1">
                        {serviceLinks.map((service) => (
                          <NavLink
                            key={service.to}
                            to={service.to}
                            onClick={() => {
                              setIsMobileServicesOpen(false);
                              setIsMobileMenuOpen(false);
                            }}
                            className={({ isActive }) =>
                              `block rounded-lg px-4 py-2 pl-6 text-sm transition ${
                                isActive
                                  ? "bg-white/10 text-white"
                                  : "text-white/60 hover:bg-white/5 hover:text-white/90"
                              }`
                            }
                          >
                            {service.label}
                          </NavLink>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                About
              </NavLink>

              <NavLink
                to="/social"
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                Social Media
              </NavLink>

              <NavLink
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                Contact
              </NavLink>

              <div className="space-y-2 border-t border-white/10 pt-3 mt-2">
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block rounded-full bg-gradient-to-r from-[#f6d268] to-[#c27404] px-5 py-2.5 text-center text-sm font-semibold text-black"
                >
                  Start a Project
                </Link>
                <a
                  href="/#services"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block rounded-full border border-white/15 px-5 py-2.5 text-center text-sm font-medium text-white/80"
                >
                  Explore Services
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
