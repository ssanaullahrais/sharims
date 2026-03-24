import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  FiArrowRight,
  FiBarChart2,
  FiClock,
  FiGlobe,
  FiLayers,
  FiShield,
  FiUsers,
  FiStar,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import OfficeMap from "./MapComponent";
import SEO from "../components/SEO";

const serviceCards = [
  {
    title: "Web Development",
    description:
      "We have considerable experience in developing inventive web products. We deliver an extensive range of web development services leveraging advanced technologies.",
    href: "/services/webdevelopment",
    icon: <FiGlobe className="text-2xl" />,
  },
  {
    title: "Cyber Security",
    description:
      "We deliver cybersecurity services and manage cyber risk on behalf of our esteemed clients. We are our client's trusted partner bringing advanced proficiency in current cyber security threats.",
    href: "/services/cybersecurity",
    icon: <FiShield className="text-2xl" />,
  },
  {
    title: "Sales Solution",
    description:
      "The sales team at Sharim Solution can handle complex and multi-technology projects. We design flexible and customized sales engagement models perfect to fulfil your business needs.",
    href: "/services/salesolution",
    icon: <FiBarChart2 className="text-2xl" />,
  },
];

const whyChooseUs = [
  {
    title: "5+ Years of Experience",
    description:
      "Over five years of proven expertise delivering innovative digital solutions across industries.",
    icon: <FiClock className="text-xl" />,
  },
  {
    title: "Expert Team",
    description:
      "Skilled professionals bringing advanced proficiency in web development, security, and sales strategies.",
    icon: <FiUsers className="text-xl" />,
  },
  {
    title: "Tailored Solutions",
    description:
      "Custom strategies designed specifically for your business needs and objectives.",
    icon: <FiLayers className="text-xl" />,
  },
];

const processSteps = [
  {
    title: "Research",
    description:
      "Every great project begins with understanding. We dive deep into your needs, market trends, and objectives to build a solid foundation for success.",
  },
  {
    title: "Develop",
    description:
      "Transforming insights into action, we craft innovative solutions tailored to your business, ensuring seamless functionality and user-focused design.",
  },
  {
    title: "Testing",
    description:
      "Excellence demands precision. We rigorously test every feature, leaving no room for errors, and ensuring your solution performs flawlessly.",
  },
  {
    title: "Launch",
    description:
      "It's time to shine! With everything perfected, we launch your project, delivering impactful results that elevate your business to the next level.",
  },
];

const stats = [
  { label: "Years of Experience", value: 5, suffix: "+" },
  { label: "Projects Completed", value: 100, suffix: "+" },
  { label: "Client Satisfaction", value: 4.8, suffix: "/5", decimals: 1 },
  { label: "Support", value: "24/7", isText: true },
];

function CountUp({ end, duration = 2000, suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef(null);

  useEffect(() => {
    const currentRef = countRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const currentCount = easeOutQuart * end;

      setCount(currentCount);

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isVisible, end, duration]);

  return (
    <span ref={countRef}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Home - Sharim Solutions",
    "description": "Transform your business with expert digital solutions. We offer web development, cybersecurity, and sales solutions.",
    "provider": {
      "@type": "Organization",
      "name": "Sharim Solutions",
      "url": "https://sharims.com"
    },
    "offers": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Web Development",
          "description": "Innovative web products leveraging advanced technologies"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Cyber Security",
          "description": "Cybersecurity services and cyber risk management"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Sales Solution",
          "description": "Flexible and customized sales engagement models"
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Transform Your Business With Expert Digital Solutions"
        description="Transform your business with expert digital solutions. Sharim Solutions offers innovative web development, robust cybersecurity, and strategic sales solutions. 5+ years of proven excellence."
        keywords="web development, cybersecurity, sales solutions, digital marketing, IT services, Sharim Solutions, business transformation, Islamabad Pakistan"
        canonical="/"
        structuredData={structuredData}
      />
      <section className="relative overflow-hidden border-b border-white/8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/hero.jpeg')" }}
        />
        <div className="absolute inset-0 bg-black/90" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="inline-flex rounded-full border border-[#e7c348]/20 bg-[#e7c348]/10 px-4 py-2 text-sm font-medium text-[#f4d56a]">
              Your Complete Digital Partner
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Transform Your Business With Expert Digital Solutions
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
              We build websites that convert, protect your business from cyber threats, and create sales strategies that drive revenue. Everything you need to succeed online, in one place.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#f6d268] to-[#c27404] px-8 py-4 text-base font-semibold text-black shadow-lg shadow-[#e7c348]/20 transition hover:from-[#f3c84c] hover:to-[#a15b00] hover:shadow-[#e7c348]/30"
              >
                Get Started Now
              </Link>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-8 py-4 text-base font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.05]"
              >
                View Our Services
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                { label: "Web Development", icon: <FiGlobe className="h-4 w-4" /> },
                { label: "Cyber Security", icon: <FiShield className="h-4 w-4" /> },
                { label: "Sales Solutions", icon: <FiBarChart2 className="h-4 w-4" /> },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-gradient-to-r from-black/80 to-black/60 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
                >
                  <span className="text-[#f4d56a]">{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-white/8 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#e7c348]">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Comprehensive solutions to empower your business
            </h2>
            <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
              From dynamic web development to robust cybersecurity and game-changing sales strategies—we deliver solutions that ignite success.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((service) => (
              <Link
                key={service.title}
                to={service.href}
                className="group flex h-full flex-col rounded-[28px] border border-white/8 bg-[#050505] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#e7c348]/25"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7c348]/10 text-[#f4d56a]">
                  {service.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-white/60">
                  {service.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#f4d56a]">
                  View More
                  <FiArrowRight className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/8 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#e7c348]">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Redefining excellence in business innovation
            </h2>
            <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
              At Sharim Solutions, we craft innovative strategies and deliver transformative solutions that position your business at the forefront of success.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/8 bg-[#050505] p-8 transition duration-300 hover:-translate-y-1.5 hover:border-[#e7c348]/25"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7c348]/10 text-[#f4d56a]">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-white/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-6 rounded-3xl border border-white/8 bg-[#050505] p-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-[#f4d56a]">
                  {stat.isText ? (
                    stat.value
                  ) : (
                    <CountUp
                      end={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals || 0}
                    />
                  )}
                </div>
                <div className="mt-2 text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/8 bg-gradient-to-b from-transparent to-[#050505]/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#e7c348]">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              From concept to launch in 4 steps
            </h2>
            <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
              Our proven process ensures your vision transforms into a successful, market-ready solution with precision and speed.
            </p>
          </div>

          <div className="relative mt-16">
            <div className="absolute left-0 top-20 hidden h-1 w-full bg-gradient-to-r from-[#e7c348]/20 via-[#e7c348]/40 to-[#e7c348]/20 lg:block" />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="group relative rounded-3xl border border-white/8 bg-[#050505] p-5 transition duration-300 hover:-translate-y-2 hover:border-[#e7c348]/40 hover:shadow-[0_20px_60px_rgba(231,195,72,0.15)]"
                >
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e7c348]/20 to-[#e7c348]/5 text-2xl font-bold text-[#f4d56a] ring-4 ring-[#050505] transition group-hover:scale-110 group-hover:ring-[#e7c348]/20">
                    0{index + 1}
                  </div>
                  <h3 className="mt-6 text-center text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-center text-sm leading-7 text-white/60">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-lg text-white/60">
              Ready to transform your idea into reality?
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f6d268] to-[#c27404] px-8 py-4 text-base font-semibold text-black transition hover:from-[#f3c84c] hover:to-[#a15b00]"
            >
              Start Your Project
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/8 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#e7c348]">
              Contact us for further information
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Let's start the conversation
            </h2>
            <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
              Have a question or idea, or simply want to explore how Sharim Solutions can help transform your business? Let's chat! Our team is ready to provide answers, share insights, and create solutions tailored just for you.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/8 bg-[#050505] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7c348]/10">
                    <FiMapPin className="text-xl text-[#f4d56a]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">Address</h3>
                    <p className="mt-1 text-base font-medium text-white">DHA Phase 1, Islamabad, Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/8 bg-[#050505] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7c348]/10">
                    <FiPhone className="text-xl text-[#f4d56a]" />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">Phone Numbers</h3>
                </div>
                <div className="space-y-2">
                  <a href="tel:+16476004145" className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/50 px-4 py-2.5 transition hover:border-[#e7c348]/30">
                    <span className="text-white">(+1) 647 6004145</span>
                    <span className="text-xs uppercase tracking-wider text-[#f4d56a]">Primary</span>
                  </a>
                  <a href="tel:+923229554145" className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/50 px-4 py-2.5 transition hover:border-[#e7c348]/30">
                    <span className="text-white">(+92) 322 9554145</span>
                    <span className="text-xs uppercase tracking-wider text-white/40">Secondary</span>
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/8 bg-[#050505] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7c348]/10">
                    <FiMail className="text-xl text-[#f4d56a]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">Email Address</h3>
                    <a href="mailto:hr@sharims.com" className="mt-1 text-base font-medium text-white hover:text-[#f4d56a] transition">
                      hr@sharims.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/8 bg-gradient-to-br from-[#e7c348]/10 to-transparent p-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FiStar key={star} className={`text-lg ${star <= 4 ? 'fill-[#f4d56a] text-[#f4d56a]' : star === 5 ? 'fill-[#f4d56a]/50 text-[#f4d56a]/50' : 'text-white/20'}`} />
                    ))}
                  </div>
                  <div>
                    <div className="text-xl font-bold text-[#f4d56a]">4.8/5</div>
                    <div className="text-xs text-white/60">Based on 15+ customer reviews</div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f6d268] to-[#c27404] px-8 py-4 text-base font-semibold text-black transition hover:from-[#f3c84c] hover:to-[#a15b00]"
                >
                  Get in Touch
                  <FiArrowRight />
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div className="overflow-hidden rounded-3xl border border-white/8 bg-[#050505]">
                <div className="bg-black/50 p-6">
                  <h3 className="text-lg font-bold text-white">Our Location</h3>
                  <p className="mt-1 text-sm text-white/60">Visit us at our headquarters</p>
                </div>
                <div className="h-[300px]">
                  <OfficeMap />
                </div>
                <div className="border-t border-white/8 bg-black/50 p-4">
                  <p className="text-xs text-white/50">
                    <span className="font-semibold text-white/70">Note:</span> Click on map markers to view office addresses. Zoom in for detailed location views.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-white/8 bg-[#050505] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7c348]/10">
                    <FiClock className="text-xl text-[#f4d56a]" />
                  </div>
                  <h3 className="text-base font-bold text-white">Business Hours</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/50 px-4 py-2.5">
                    <span className="text-sm text-white/80">Monday - Friday</span>
                    <span className="text-sm font-semibold text-white">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/50 px-4 py-2.5">
                    <span className="text-sm text-white/80">Saturday</span>
                    <span className="text-sm text-white/40">Closed</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/50 px-4 py-2.5">
                    <span className="text-sm text-white/80">Sunday</span>
                    <span className="text-sm text-white/40">Closed</span>
                  </div>
                  <div className="mt-3 rounded-2xl border border-[#e7c348]/30 bg-[#e7c348]/10 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-[#f4d56a]" />
                      <span className="text-sm font-semibold text-[#f4d56a]">Emergency Support: 24/7 Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
