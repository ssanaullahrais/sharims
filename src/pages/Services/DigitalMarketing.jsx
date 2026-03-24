import React, { useState } from 'react';
import { FiLayers, FiShoppingCart, FiGlobe, FiUsers, FiBarChart2, FiTarget, FiArrowRight, FiChevronRight, FiChevronDown } from 'react-icons/fi';
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";

const DigitalMarketing = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Digital Marketing",
    "provider": {
      "@type": "Organization",
      "name": "Sharim Solutions",
      "url": "https://sharims.com"
    },
    "description": "Comprehensive digital marketing services including SEO, PPC management, social media marketing, and global reach strategies to enhance your online presence.",
    "areaServed": "Worldwide"
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const coreServices = [
    {
      id: 1,
      title: 'Search Engine Optimization (SEO)',
      description:
        'Attain organic traffic from popular search engines and enhance online sales through our comprehensive SEO services.',
      icon: <FiLayers className="text-2xl text-[#E7C348]" />,
      features: ['Organic Search Optimization', 'On-Page SEO', 'Link Building', 'Keyword Research', 'Performance Reports']
    },
    {
      id: 2,
      title: 'Pay Per Click (PPC) Management',
      description:
        'Generate immediate leads and sales for your business through targeted advertising campaigns.',
      icon: <FiShoppingCart className="text-2xl text-[#E7C348]" />,
      features: ['Paid Search Ads', 'Display Advertising', 'Remarketing', 'Social Media Ads', 'Video Advertising']
    },
    {
      id: 3,
      title: 'Global Reach & Online Presence',
      description:
        'Expand your brand visibility worldwide through strategic online campaigns that transcend local markets.',
      icon: <FiGlobe className="text-2xl text-[#E7C348]" />,
      features: ['International Campaigns', 'Market Expansion', 'Brand Visibility', 'Cross-Cultural Marketing']
    },
  ];

  const seoServices = [
    {
      id: 4,
      title: 'Website Analysis',
      description:
        'In-depth analysis to assess SEO readiness and develop result-oriented optimization strategies.',
      icon: <FiGlobe className="text-2xl text-[#E7C348" />,
    },
    {
      id: 5,
      title: 'On-Page SEO',
      description:
        'We craft websites that are highly accessible to search engines for convenient indexing and ranking.',
      icon: <FiBarChart2 className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 6,
      title: 'Link Building',
      description:
        'Quality link-building services to develop your profile for higher search rankings and visibility.',
      icon: <FiLayers className="text-2xl text-[#E7C348]" />,
    },
  ];

  const socialMediaServices = [
    {
      id: 7,
      title: 'Social Media Management',
      description:
        'Professional communication with current and potential clients across social platforms to increase website traffic and achieve strong ROI.',
      icon: <FiUsers className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 8,
      title: 'Social Media Contests',
      description:
        'Strategic contests on popular platforms to rapidly boost engagement and drive quality traffic to your website.',
      icon: <FiBarChart2 className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 9,
      title: 'Profile Setup & Design',
      description:
        'Custom social media profiles with high-end images and attractive designs to stand out from competitors.',
      icon: <FiTarget className="text-2xl text-[#E7C348]" />,
    },
  ];

  const brandMonitoringBenefits = [
    'Analyze customer sentiment and feedback',
    'Track competitor activities and strategies',
    'Identify emerging trends in your industry',
    'Manage and enhance brand reputation',
    'Monitor social media conversations',
    'Respond to customer feedback promptly'
  ];

const ServiceCard = ({ service, isExpanded = false }) => (
  <div
    className={`bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-6 
               group hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-[#E7C348]/20
               flex flex-col h-full ${isExpanded ? 'rounded-lg' : 'rounded-2xl'}`}
  >
    <div className="flex justify-center mb-4">
      <div className="p-3 bg-[#E7C348]/10 rounded-full group-hover:bg-[#E7C348]/20 transition-all duration-300">
        {service.icon}
      </div>
    </div>
    <h3 className="text-xl font-bold text-white text-center mb-3 group-hover:text-[#E7C348] transition-colors duration-300">
      {service.title}
    </h3>
    <p className="text-gray-300 text-center flex-grow">{service.description}</p>
    {service.features && (
      <div className="mt-4">
        <ul className="text-gray-400 text-sm space-y-1">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <FiChevronRight className="text-[#E7C348] mr-2 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

const ServiceSection = ({ title, services, sectionKey }) => (
  <div className="mb-12">
    <div className="w-full text-center mb-8">
      <h3 className="text-3xl font-bold text-white mb-4">
        {title}
      </h3>
      <div className="w-16 h-1 bg-[#E7C348] mx-auto"></div>
    </div>
    
    <div className={`grid grid-cols-1 ${expandedSection === sectionKey ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'} gap-6 max-w-6xl mx-auto transition-all duration-300`}>
      {(expandedSection === sectionKey ? services : services.slice(0, 2)).map((service) => (
        <ServiceCard key={service.id} service={service} isExpanded={expandedSection === sectionKey} />
      ))}
    </div>
    
    {services.length > 2 && (
      <div className="text-center mt-6">
        <button
          onClick={() => toggleSection(sectionKey)}
          className="text-[#E7C348] hover:text-yellow-400 font-medium transition-colors duration-300"
        >
          {expandedSection === sectionKey ? 'Show Less' : `View All ${services.length} Services`}
        </button>
      </div>
    )}
  </div>
);

  return (
    <>
      <SEO
        title="Digital Marketing Services - SEO, PPC & Social Media Marketing"
        description="Professional digital marketing services by Sharim Solutions. Expert SEO, PPC management, social media marketing, and global reach strategies. Boost your online presence and drive sales with data-driven campaigns."
        keywords="digital marketing, SEO, search engine optimization, PPC, pay per click, social media marketing, online advertising, content marketing, digital strategy"
        canonical="/services/digitalmarketing"
        structuredData={structuredData}
      />
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: "url('/assets/image03.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/85"></div>
        </div>
        
        <div className="relative z-20 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Digital <span className="text-[#E7C348]">Marketing</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-6">
            Elevate Your Brand With Our Comprehensive Digital Marketing Solutions
          </p>
          <div className="w-24 h-1 bg-[#E7C348] mx-auto mt-4"></div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-20 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Decorative elements */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#E7C348]/5 rounded-full blur-xl"></div>
          <div className="absolute bottom-10 -right-20 w-48 h-48 bg-[#E7C348]/5 rounded-full blur-xl"></div>
          
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -inset-4 rounded-2xl transform rotate-3"></div>
              <img
                src="/assets/soc.webp"
                alt="Digital Marketing Services"
                className="rounded-2xl w-full h-[40vh] object-cover max-w-md shadow-lg rounded-[2rem_0_2rem_0] relative z-10 transform transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="w-full md:w-1/2 text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Our Digital Marketing Services
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8"></div>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Sharim Solutions delivers professional digital marketing services to provide exceptional digital experiences. Our proven strategies help highlight your brand, build effective communication channels, and engage customers through targeted approaches.
              </p>
              <Link to='/contact'>
                <button className="px-6 py-3 bg-gradient-to-r from-[#E7C348] to-[#d4af37] text-gray-900 font-semibold rounded-lg flex items-center group hover:shadow-lg hover:shadow-[#E7C348]/30 transition-all duration-300">
                  Get Started <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
                   
          {/* Core Services */}
          <ServiceSection 
            title="Core Services" 
            services={coreServices} 
            sectionKey="core" 
          />

          {/* Brand Monitoring Section */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-16 mt-12">
            <div className="w-full md:w-1/2 text-left order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Brand Monitoring
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8"></div>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Monitoring audience opinions and social media conversations relevant to your business is vital for effective marketing. Our expert digital marketers enhance your business reputation by analyzing detailed insights about customer perceptions and industry trends.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {brandMonitoringBenefits.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <FiChevronRight className="text-[#E7C348] mr-2 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2 relative">
              <div className="absolute -inset-4 rounded-2xl transform -rotate-3"></div>
              <img
                src="/assets/brand.jpg"
                alt="Brand Monitoring"
                className="rounded-2xl w-full max-w-md shadow-lg rounded-[2rem_0_2rem_0] relative z-10 transform transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Social Media Services */}
          <ServiceSection 
            title="Social Media Services" 
            services={socialMediaServices} 
            sectionKey="social" 
          />

          {/* SEO Services */}
          <ServiceSection 
            title="SEO Services" 
            services={seoServices} 
            sectionKey="seo" 
          />
        </div>
      </section>

      {/* Parallax Section */}
      <section className="relative py-20 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center bg-no-repeat transform scale-105"
          style={{ backgroundImage: "url('/assets/web.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Social Media Marketing
          </h2>
          <div className="w-16 h-1 bg-[#E7C348] mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Our effective social media marketing strategy helps grow a loyal audience rapidly. We manage your digital presence and develop strong communication channels to engage with your target audience across popular platforms.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">Ready to Boost Your Online Presence?</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Contact us today to discuss how our digital marketing services can help your business achieve remarkable growth and outperform competitors
          </p>
          <Link to='/contact'>
            <button className="px-8 py-4 bg-gradient-to-r from-[#E7C348] to-[#d4af37] text-gray-900 font-bold rounded-lg text-lg hover:shadow-lg hover:shadow-[#E7C348]/40 transition-all duration-300 transform hover:-translate-y-1">
              Get Your Free Consultation
            </button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default DigitalMarketing;