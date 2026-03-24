import React from "react";
import { Link } from "react-router-dom";
import {
  FiLayers,
  FiShoppingCart,
  FiGlobe,
  FiUsers,
  FiBarChart2,
  FiTrendingUp,
  FiMail,
  FiPhone,
  FiTarget,
  FiCheck,
  FiArrowRight
} from "react-icons/fi";
import { FaHeartbeat, FaPlane, FaShoppingCart, FaUsers, FaPiggyBank, FaFilm } from "react-icons/fa";
import SEO from "../../components/SEO";

const SalesSolutions = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Sales Solutions",
    "provider": {
      "@type": "Organization",
      "name": "Sharim Solutions",
      "url": "https://sharims.com"
    },
    "description": "Strategic sales solutions including smart commerce, email sales, telesales, lead generation, and lead management to maximize your sales output.",
    "areaServed": "Worldwide"
  };

  const salesStrategies = [
    {
      id: 1,
      title: "Smart Commerce",
      description: "Extensive insights for data-driven decisions to maximize sales output",
      icon: <FiTrendingUp className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Data-driven decision making",
        "Sales performance analytics",
        "Market trend analysis",
        "ROI optimization"
      ]
    },
    {
      id: 2,
      title: "Email Sales",
      description: "Targeted audience engagement through strategic email communication",
      icon: <FiMail className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Targeted audience research",
        "Personalized communication",
        "High-conversion campaigns",
        "Performance tracking"
      ]
    },
    {
      id: 3,
      title: "Telesales",
      description: "Building client trust and relationships through professional phone communication",
      icon: <FiPhone className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Professional client communication",
        "Trust-building strategies",
        "Appointment setting",
        "Customer relationship management"
      ]
    },
  ];

  const salesOperations = [
    {
      id: 4,
      title: "Lead Generation",
      description: "Targeted prospecting and conversion across digital platforms",
      icon: <FiTarget className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Digital platform exploration",
        "Niche audience targeting",
        "Lead qualification",
        "Purchase conversion"
      ]
    },
    {
      id: 5,
      title: "Lead Management",
      description: "Comprehensive prospect management with defined communication channels",
      icon: <FiUsers className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Prospect value optimization",
        "Structured communication",
        "Pipeline management",
        "Zero prospect leakage"
      ]
    },
    {
      id: 6,
      title: "Logistics Process",
      description: "Streamlined sales processes for minimal delays and prompt decision-making",
      icon: <FiLayers className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Centralized process management",
        "Reduced processing time",
        "Quick decision support",
        "Efficiency optimization"
      ]
    },
  ];

  const specializedServices = [
    {
      id: 7,
      title: "Appointment Setting",
      description: "Calendar management with confirmed meetings for business prospects",
      icon: <FiBarChart2 className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Sales calendar management",
        "Meeting coordination",
        "Prospect confirmation",
        "Schedule optimization"
      ]
    },
    {
      id: 8,
      title: "Digital Accounts Management",
      description: "Targeted messaging for direct communication with key digital accounts",
      icon: <FiGlobe className="text-2xl text-[#E7C348]" />,
      benefits: [
        "Key account engagement",
        "Targeted messaging",
        "Direct prospect communication",
        "Account relationship building"
      ]
    },
  ];

  const industries = [
    { name: "Healthcare", icon: <FaHeartbeat className="text-2xl text-[#E7C348]" /> },
    { name: "Travel & Tourism", icon: <FaPlane className="text-2xl text-[#E7C348]" /> },
    { name: "E-Commerce", icon: <FaShoppingCart className="text-2xl text-[#E7C348]" /> },
    { name: "Social Networking", icon: <FaUsers className="text-2xl text-[#E7C348]" /> },
    { name: "Banking & Finance", icon: <FaPiggyBank className="text-2xl text-[#E7C348]" /> },
    { name: "Media & Entertainment", icon: <FaFilm className="text-2xl text-[#E7C348]" /> },
  ];

  const salesProcess = [
    "Business Requirement Analysis",
    "Extensive Market Research",
    "Strategy Design & Development",
    "Quality Assurance & Testing",
    "Implementation & Support"
  ];

  const benefits = [
    "Target the right audience with precision",
    "Build lasting brand credibility",
    "Maintain high customer engagement",
    "Ensure consistent prospect pipeline",
    "Optimize conversion rates effectively",
    "Provide accurate sales reporting",
    "Foster long-term customer loyalty"
  ];

  const ServiceCard = ({ service }) => (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-md border border-gray-700 
                   rounded-2xl p-6 group hover:scale-105 transition-all duration-300 ease-in-out
                   hover:border-[#E7C348]/50 hover:shadow-xl hover:shadow-[#E7C348]/20
                   flex flex-col h-full">
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-[#E7C348]/10 rounded-full group-hover:bg-[#E7C348]/20 transition-colors duration-300">
          {service.icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-white text-center mb-3 group-hover:text-[#E7C348] transition-colors duration-300">
        {service.title}
      </h3>
      <p className="text-gray-300 text-center mb-4 flex-grow">
        {service.description}
      </p>
      <ul className="space-y-2">
        {service.benefits.map((benefit, index) => (
          <li key={index} className="flex items-center text-sm text-gray-400">
            <FiCheck className="text-[#E7C348] mr-2 flex-shrink-0" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const IndustryCard = ({ industry }) => (
    <div className="flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg border border-gray-700 
                   hover:border-[#E7C348]/30 transition-colors duration-300">
      <div className="flex-shrink-0">
        {industry.icon}
      </div>
      <span className="text-white font-medium">{industry.name}</span>
    </div>
  );

  return (
    <>
      <SEO
        title="Sales Solutions - Lead Generation, Email Sales & Telesales"
        description="Strategic sales solutions by Sharim Solutions. Expert lead generation, lead management, smart commerce, email sales, and telesales services. Flexible engagement models tailored to your business needs."
        keywords="sales solutions, lead generation, lead management, email sales, telesales, smart commerce, sales strategies, B2B sales, sales consulting"
        canonical="/services/salesolution"
        structuredData={structuredData}
      />
      {/* Hero Section */}
      <section className="relative w-full h-[50vh]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: "url('/assets/sale.jpeg')" }}
        >
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="px-8 py-6 rounded-2xl text-center">
              <h1 className="text-5xl lg:text-6xl font-bold text-white">
                Sales <span className="text-[#E7C348]">Solutions</span>
              </h1>
              <div className="w-24 h-1 bg-[#E7C348] mx-auto mt-4"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="relative py-20 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
            <img
              src="/assets/s.jpg"
              alt="Sales Solutions"
              className="w-full md:w-1/2 h-[55vh] object-cover rounded-2xl shadow-lg transform transition-transform duration-700 hover:scale-105"
            />
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Our <span className="text-[#E7C348]">Sales Solutions</span> Services
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8 mx-auto md:mx-0"></div>
              <p className="text-lg text-gray-300 leading-relaxed">
                In today's digital era, effective online selling is essential. At Sharim Solutions, 
                we combine innovation and expertise to deliver strategies that boost sales, enhance 
                engagement, and improve brand presence. From personalized sales funnels to modern 
                selling tools, we provide solutions that drive growth and build customer loyalty.
              </p>
            </div>
          </div>

          {/* Sales Process Section */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-20">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Our Sales Process
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8 mx-auto md:mx-0"></div>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Our sales team handles complex, multi-technology projects with flexible and customized 
                engagement models designed to fulfill your business needs. We design sales strategies 
                based on the following benchmarks:
              </p>
              <div className="space-y-3">
                {salesProcess.map((step, index) => (
                  <div key={index} className="flex items-center text-lg text-gray-300">
                    <div className="w-6 h-6 bg-[#E7C348] rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-gray-900 font-bold text-sm">{index + 1}</span>
                    </div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {salesStrategies.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          </div>

          {/* What We Offer Section */}
          <section className="relative py-20 text-center text-white overflow-hidden mb-16">
            <div
              className="absolute inset-0 bg-fixed bg-cover bg-center"
              style={{ backgroundImage: "url('/assets/web.jpg')" }}
            >
              <div className="absolute inset-0 bg-black/70"></div>
            </div>
            <div className="relative z-10 max-w-4xl mx-auto px-6">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                What We Offer
              </h2>
              <div className="w-16 h-1 bg-[#E7C348] mx-auto mb-6"></div>
              <p className="text-lg text-gray-300 leading-relaxed">
                We handle complex, multi-technology projects with flexible and customized engagement 
                models designed to perfectly suit your business requirements and drive measurable results.
              </p>
            </div>
          </section>

          {/* Sales Operations */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-white text-center mb-12">Sales Operations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salesOperations.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>

          {/* Specialized Services */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-white text-center mb-12">Specialized Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {specializedServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-20">
            <div className="w-full md:w-1/2">
              <img
                src="/assets/sales3.jpg"
                alt="Sales Benefits"
                className="w-full rounded-2xl shadow-lg transform transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Benefits of Our Sales Solutions
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8 mx-auto md:mx-0"></div>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <FiCheck className="text-[#E7C348] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-lg text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <section className="relative py-20 bg-black text-white mb-16">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Why Choose Sharim Solutions for Sales Services?
                </h2>
                <div className="w-24 h-1 bg-[#E7C348] mb-6"></div>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  We believe in recruiting highly experienced and skilled team members focused on delivering 
                  measurable outcomes. Our sales solutions are trusted by businesses across industries, 
                  utilizing proven techniques and transparent processes.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  We maintain complete transparency with our clients and strive to exceed expectations, 
                  resulting in exceptional customer satisfaction. With experienced sales professionals, 
                  we provide tailored sales solutions that align with your specific business needs and goals.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {industries.map((industry, index) => (
                  <IndustryCard key={index} industry={industry} />
                ))}
              </div>
            </div>
          </section>

          {/* Industries Section */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Serving Major Industries
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8 mx-auto md:mx-0"></div>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                We extensively deliver our best sales solution services across all major industries, 
                helping businesses achieve their sales targets and growth objectives.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industries.map((industry, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {industry.icon}
                    <span className="text-gray-300">{industry.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <img
                src="/assets/web.jpg"
                alt="Industries We Serve"
                className="w-full h-[35vh] object-cover rounded-2xl shadow-lg transform transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* CTA Section */}
          <section className="relative py-16 bg-gradient-to-r from-gray-900 to-gray-950 rounded-2xl border border-gray-700 text-center">
            <div className="max-w-4xl mx-auto px-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Boost Your Sales?
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
                Contact us today to discuss how our sales solutions can transform your business 
                and drive sustainable growth through proven strategies and expert execution.
              </p>
              <Link to="/contact">
                <button className="px-8 py-4 bg-[#E7C348] text-gray-900 font-bold rounded-lg hover:bg-[#d4af37] transition-colors duration-300 text-lg flex items-center justify-center mx-auto group">
                  Get Started Today
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
};

export default SalesSolutions;