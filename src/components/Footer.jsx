import { Link } from "react-router-dom";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const serviceLinks = [
  { to: "/services/webdevelopment", label: "Web Development" },
  { to: "/services/cybersecurity", label: "Cyber Security" },
  { to: "/services/digitalmarketing", label: "Digital Marketing" },
  { to: "/services/salesolution", label: "Sales Solutions" },
  { to: "/services/monitoringservices", label: "Monitoring Services" },
];

const companyLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/social", label: "Social Media" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-black">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e7c348]/40 to-transparent" />
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#e7c348]/10 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(231,195,72,0.08),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.1fr]">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                <img
                  src="/assets/logo2.gif"
                  alt="Sharim Solutions logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <div className="font-heading text-xl font-semibold text-white">
                  Sharim Solutions
                </div>
                <div className="text-xs uppercase tracking-[0.28em] text-white/38">
                  Business-focused digital delivery
                </div>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/64">
              Sharim Solutions helps businesses launch better digital products,
              strengthen security posture, improve sales execution, and manage
              day-to-day digital operations with confidence.
            </p>

            <div className="mt-6 inline-flex rounded-full border border-[#e7c348]/20 bg-[#e7c348]/10 px-4 py-2 text-sm font-medium text-[#f5d773]">
              Strategy, execution, and long-term support in one partner
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-white">
              Company
            </h3>
            <div className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm text-white/64 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-white">
              Services
            </h3>
            <div className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm text-white/64 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-white">
              Contact
            </h3>
            <div className="mt-5 space-y-4 text-sm text-white/64">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-[#e7c348]" />
                <p>
                  Plaza 44-S, Flat 1, Second Floor, Sector-F, DHA Phase 1,
                  Islamabad, Pakistan
                </p>
              </div>
              <a
                href="mailto:hr@sharims.com"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FaEnvelope className="text-[#e7c348]" />
                <span>hr@sharims.com</span>
              </a>
              <a
                href="tel:+16476004145"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FaPhone className="text-[#e7c348]" />
                <span>+1 647 6004145</span>
              </a>
              <a
                href="tel:+923229554145"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FaPhone className="text-[#e7c348]" />
                <span>+92 322 9554145</span>
              </a>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex rounded-full bg-[#e7c348] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#f0d46b]"
            >
              Request a consultation
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-white/38 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Sharim Solutions. All rights reserved.</p>
          <p>Available for digital consulting, delivery, and support.</p>
        </div>
      </div>
    </footer>
  );
}
