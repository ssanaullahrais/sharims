import React, { useState, useEffect, useRef } from 'react';
import { FaTachometerAlt } from "react-icons/fa";
import {
  FiChevronRight,
  FiShield,
  FiTrendingUp,
  FiClock,
  FiBarChart2,
  FiVideo,
  FiActivity,
  FiBarChart,
  FiBell,
  FiCamera,
  FiWifi,
  FiEye,
  FiAlertTriangle,
  FiUserCheck,
  FiMapPin
} from "react-icons/fi";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";

const Monitoring = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [dashboardVisible, setDashboardVisible] = useState(false);
  const [animated, setAnimated] = useState(false);
  const statsRef = useRef(null);
  const dashboardRef = useRef(null);
  const [activeFeature, setActiveFeature] = useState(0);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) observer.observe(statsRef.current);

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setDashboardVisible(true);
          setAnimated(true);
        }
      },
      { threshold: 0.5 }
    );

    if (dashboardRef.current) observer.observe(dashboardRef.current);

    return () => {
      if (dashboardRef.current) observer.unobserve(dashboardRef.current);
    };
  }, [animated]);

  const features = [
    { 
      title: "Real-Time Video Feed", 
      description: "Live video feed from cameras installed at your premises.",
      icon: <FiVideo className="text-2xl" />,
      details: "Our high-definition cameras provide crystal-clear live streaming with minimal latency, ensuring you never miss a moment of critical activity.",
      benefits: [
        "Live HD streaming with <100ms latency",
        "Multi-device simultaneous access",
        "Cloud-based storage with instant playback",
        "Bandwidth optimization for smooth viewing"
      ]
    },
    { 
      title: "Motion Detection", 
      description: "Detect suspicious movements and trigger alerts in real-time.",
      icon: <FiActivity className="text-2xl" />,
      details: "Intelligent motion sensing technology distinguishes between routine movements and potential security threats with 98% accuracy.",
      benefits: [
        "Smart zone-based detection areas",
        "Human vs. object differentiation",
        "Customizable sensitivity settings",
        "Weather and lighting condition adaptation"
      ]
    },
    { 
      title: "Video Analytics", 
      description: "Advanced AI-based analytics to monitor and detect patterns.",
      icon: <FiBarChart className="text-2xl" />,
      details: "Machine learning algorithms analyze video streams to identify behavioral patterns, recognize faces, and detect unusual activities automatically.",
      benefits: [
        "Facial recognition and people counting",
        "Object tracking and behavior analysis",
        "Heat mapping for traffic patterns",
        "Predictive threat identification"
      ]
    },
    { 
      title: "Customizable Alerts", 
      description: "Set up alerts based on your specific security requirements.",
      icon: <FiBell className="text-2xl" />,
      details: "Configure multi-level notification systems that trigger based on specific events, locations, or time-sensitive conditions.",
      benefits: [
        "Multi-channel notifications (SMS, email, app)",
        "Priority-based alert escalation",
        "Scheduled and geofenced alerts",
        "Custom trigger conditions and thresholds"
      ]
    },
    { 
      title: "Camera Installation", 
      description: "Professional installation ensuring full coverage and reliability.",
      icon: <FiCamera className="text-2xl" />,
      details: "Our certified technicians conduct site surveys and design camera placements for maximum coverage while maintaining aesthetic integrity.",
      benefits: [
        "Strategic placement for blind spot elimination",
        "Weatherproof and vandal-resistant installation",
        "Power over Ethernet (PoE) setup",
        "Integration with existing security systems"
      ]
    },
    { 
      title: "Video Feed Transmission", 
      description: "Secure transmission of video feeds across devices.",
      icon: <FiWifi className="text-2xl" />,
      details: "Military-grade encryption ensures your video streams remain completely secure while maintaining accessibility across all authorized platforms.",
      benefits: [
        "End-to-end AES-256 encryption",
        "Automatic bandwidth adjustment",
        "Redundant connection failover",
        "Real-time stream health monitoring"
      ]
    },
    { 
      title: "Real-Time Monitoring", 
      description: "Continuous monitoring of premises with advanced AI support.",
      icon: <FiEye className="text-2xl" />,
      details: "24/7 surveillance operations center with AI-assisted monitoring that flags potential security issues before they escalate into incidents.",
      benefits: [
        "Dedicated monitoring operators",
        "AI-powered anomaly detection",
        "Instant incident verification",
        "Automated response protocol activation"
      ]
    },
    { 
      title: "Incident Response", 
      description: "Immediate response system for security breaches or incidents.",
      icon: <FiShield className="text-2xl" />,
      details: "Integrated emergency response protocols that automatically trigger appropriate actions based on incident severity and type.",
      benefits: [
        "Automated authority notification",
        "Evidence preservation and collection",
        "Post-incident analysis reporting",
        "Custom response playbooks"
      ]
    },
  ];

  const monitoringBenefits = [
    {
      id: 1,
      title: "Improved Uptime",
      description: "Minimize downtime and ensure maximum availability for your security systems",
      icon: <FiClock className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 2,
      title: "Enhanced Performance",
      description: "Optimize surveillance system speed, responsiveness, and detection accuracy",
      icon: <FaTachometerAlt className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 3,
      title: "Increased Security",
      description: "Protect your premises from security threats with advanced monitoring",
      icon: <FiShield className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 4,
      title: "Faster Threat Response",
      description: "Identify and respond to security incidents quickly, reducing potential impact",
      icon: <FiAlertTriangle className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 5,
      title: "Data-Driven Insights",
      description: "Make informed security decisions with detailed analytics and reporting",
      icon: <FiBarChart2 className="text-2xl text-[#E7C348]" />,
    },
    {
      id: 6,
      title: "Access Control",
      description: "Manage and monitor access permissions across all surveillance systems",
      icon: <FiUserCheck className="text-2xl text-[#E7C348]" />,
    },
  ];

  const renderCards = (cards) => (
    <div className="flex justify-center px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl w-full">
        {cards.map((service) => (
          <div
            key={service.id}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl 
                       border border-gray-700 p-6 group hover:scale-105 
                       transition-all duration-300 hover:shadow-lg hover:shadow-[#E7C348]/20
                       flex flex-col h-full"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-[#E7C348]/10 rounded-full group-hover:bg-[#E7C348]/20 transition-all duration-300">
                {service.icon}
              </div>
            </div>
            <h3 className="text-xl font-bold text-white text-center mb-3 group-hover:text-[#E7C348] transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-gray-300 text-center leading-relaxed text-sm md:text-base flex-grow">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Monitoring Services",
    "provider": {
      "@type": "Organization",
      "name": "Sharim Solutions",
      "url": "https://sharims.com"
    },
    "serviceType": "Security Monitoring and Surveillance Services",
    "description": "Professional 24/7 monitoring and surveillance services with AI-powered CCTV, real-time threat detection, motion analytics, and incident response for complete security coverage.",
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Monitoring Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Real-Time Video Monitoring",
            "description": "Live HD video feed from cameras with cloud-based storage and multi-device access"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Motion Detection & Analytics",
            "description": "AI-powered motion detection with intelligent zone-based monitoring and threat identification"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Video Analytics",
            "description": "Advanced AI analytics for facial recognition, behavior analysis, and predictive threat detection"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "24/7 Security Monitoring",
            "description": "Round-the-clock surveillance with AI-assisted monitoring and instant incident verification"
          }
        }
      ]
    }
  };

  return (
    <>
      <SEO
        title="Professional Monitoring Services - 24/7 Security & Surveillance"
        description="Advanced monitoring and surveillance services with AI-powered CCTV, real-time threat detection, motion analytics, and 24/7 security monitoring for complete peace of mind."
        keywords="monitoring services, security surveillance, CCTV monitoring, AI security cameras, motion detection, video analytics, 24/7 monitoring, threat detection, security systems"
        canonical="/services/monitoringservices"
        structuredData={structuredData}
      />
      {/* Hero Banner */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ 
            backgroundImage: "url('/assets/mon.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black/85"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="px-8 py-6 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Monitoring <span className="text-[#E7C348]">Services</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-6">
              Advanced surveillance solutions for complete peace of mind
            </p>
            <div className="w-24 h-1 bg-[#E7C348] mx-auto mt-4"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-16 md:py-20 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12 md:mb-16">
            <div className="w-full md:w-1/2 flex justify-center md:justify-start relative">
              <div className="absolute -inset-4 rounded-2xl transform rotate-3"></div>
              <img
                src="/assets/mo.jpg"
                alt="Monitoring Services"
                className="w-full max-w-md h-auto object-cover rounded-2xl shadow-lg relative z-10 transform transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="w-full md:w-1/2 text-left">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
                Professional <span className="text-[#E7C348]">Monitoring</span> Services
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-6 md:mb-8"></div>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-6">
                In today's security landscape, having surveillance systems is crucial for businesses, organizations, and facilities. However, simply having cameras is not enough. Ensuring that your security systems are always operational, responsive, and effectively monitored is vital to your protection.
              </p>
              <div className="bg-gray-800/40 p-4 rounded-lg border-l-4 border-[#E7C348]">
                <p className="text-[#E7C348] font-semibold">Our monitoring services include:</p>
                <ul className="text-gray-300 mt-2 space-y-1">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-[#E7C348] rounded-full mr-2"></span>
                    24/7 Live Surveillance Monitoring
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-[#E7C348] rounded-full mr-2"></span>
                    System Performance and Health Checks
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-[#E7C348] rounded-full mr-2"></span>
                    Real-Time Threat Detection and Response
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Importance Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <div className="w-full md:w-1/2 text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                The Critical <span className="text-[#E7C348]">Importance</span> of Professional Monitoring
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-8"></div>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Professional monitoring services provide real-time insights into your security systems, enabling you to identify and respond to threats before they impact your operations. With our monitoring services, you can:
              </p>
              <ul className="text-lg text-gray-300 space-y-3">
                <li className="flex items-start">
                  <span className="text-[#E7C348] mr-2 text-xl">•</span>
                  Ensure continuous surveillance coverage without gaps
                </li>
                <li className="flex items-start">
                  <span className="text-[#E7C348] mr-2 text-xl">•</span>
                  Optimize system performance and detection accuracy
                </li>
                <li className="flex items-start">
                  <span className="text-[#E7C348] mr-2 text-xl">•</span>
                  Protect your assets from security breaches and threats
                </li>
                <li className="flex items-start">
                  <span className="text-[#E7C348] mr-2 text-xl">•</span>
                  Receive instant alerts for security incidents and system issues
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center relative">
              <div className="absolute -inset-4 rounded-2xl transform -rotate-3"></div>
              <img
                src="/assets/monitoring3.jpg"
                alt="Monitoring Services Importance"
                className="rounded-2xl w-full max-w-md shadow-lg relative z-10 transform transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Overview Section */}
      <section className="relative py-20 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
          style={{ backgroundImage: "url('/assets/image02.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Comprehensive <span className="text-[#E7C348]">Monitoring Benefits</span>
          </h2>
          <div className="w-16 h-1 bg-[#E7C348] mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Our advanced monitoring solutions deliver measurable benefits for your security operations
          </p>
          
          {/* Benefits Grid - Responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <div className="bg-gray-800/50 p-6 rounded-lg border border-[#E7C348]/20">
              <h3 className="text-xl font-bold text-[#E7C348] mb-3">Proactive Threat Detection</h3>
              <p className="text-gray-300">Identify and address security risks before they escalate into incidents</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-[#E7C348]/20">
              <h3 className="text-xl font-bold text-[#E7C348] mb-3">Optimized System Performance</h3>
              <p className="text-gray-300">Ensure your surveillance systems operate at peak efficiency</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-[#E7C348]/20">
              <h3 className="text-xl font-bold text-[#E7C348] mb-3">Enhanced Security Posture</h3>
              <p className="text-gray-300">Strengthen your overall security with continuous monitoring</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-[#E7C348]/20">
              <h3 className="text-xl font-bold text-[#E7C348] mb-3">24/7 Operational Coverage</h3>
              <p className="text-gray-300">Round-the-clock surveillance without staffing limitations</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-[#E7C348]/20">
              <h3 className="text-xl font-bold text-[#E7C348] mb-3">Rapid Incident Response</h3>
              <p className="text-gray-300">Immediate action on security events with predefined protocols</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-[#E7C348]/20">
              <h3 className="text-xl font-bold text-[#E7C348] mb-3">Compliance & Reporting</h3>
              <p className="text-gray-300">Meet regulatory requirements with detailed activity logs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Cards Section */}
      <section className="py-16 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Key Monitoring Advantages</h3>
            <div className="w-16 h-1 bg-[#E7C348] mx-auto"></div>
          </div>
          {renderCards(monitoringBenefits)}
        </div>
      </section>

      {/* CCTV Monitoring Section */}
      <section className="bg-black py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              AI-Powered CCTV Monitoring
            </h2>
            <div className="w-24 h-1 bg-[#E7C348] mx-auto mt-4 mb-4"></div>
            <p className="text-xl text-[#E7C348] font-semibold mb-2">
              Advanced Features for Intelligent Security
            </p>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Our cutting-edge AI-powered CCTV solutions provide intelligent monitoring and real-time threat detection for comprehensive security coverage.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile Dropdown */}
            <div className="lg:hidden mb-6">
              <select
                value={activeFeature}
                onChange={(e) => setActiveFeature(Number(e.target.value))}
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-[#E7C348]"
              >
                {features.map((feature, idx) => (
                  <option key={idx} value={idx}>
                    {feature.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Feature Selection Sidebar (Desktop Only) */}
            <div className="hidden lg:block lg:w-1/3">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 sticky top-6">
                <h3 className="text-xl font-bold text-white mb-6 text-center">
                  AI-Powered Features
                </h3>
                <div className="space-y-3">
                  {features.map((feature, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveFeature(idx)}
                      className={`w-full flex items-center p-4 rounded-lg transition-all duration-300 ${
                        activeFeature === idx
                          ? "bg-[#E7C348] text-gray-900 border border-[#E7C348] shadow-lg"
                          : "bg-gray-700/50 text-gray-300 hover:bg-gray-700/70 hover:text-white"
                      }`}
                    >
                      <div className={`mr-3 p-2 rounded-full ${
                        activeFeature === idx ? "bg-gray-900/20" : "bg-[#E7C348]/10"
                      }`}>
                        {feature.icon}
                      </div>
                      <span className="font-medium text-left flex-1">
                        {feature.title}
                      </span>
                      <FiChevronRight
                        className={`transition-transform ${
                          activeFeature === idx ? "rotate-90 text-gray-900" : ""
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Feature Details */}
            <div className="lg:w-2/3">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700 h-full">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-[#E7C348]/10 rounded-full mr-4">
                    {features[activeFeature].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {features[activeFeature].title}
                    </h3>
                    <p className="text-gray-400 mt-1">
                      {features[activeFeature].description}
                    </p>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  {features[activeFeature].details}
                </p>

                <div className="bg-gray-700/30 p-6 rounded-lg border-l-4 border-[#E7C348]">
                  <h4 className="text-[#E7C348] font-semibold mb-4 text-lg">
                    Key Capabilities:
                  </h4>
                  <ul className="text-gray-300 space-y-3">
                    {features[activeFeature].benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-[#E7C348] rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Enhance Your Security Monitoring?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Contact us today to discuss how our advanced monitoring services can protect your assets and provide complete peace of mind with AI-powered surveillance.
          </p>
          <Link to='/contact'>
            <button className="px-8 py-4 bg-gradient-to-r from-[#E7C348] to-[#d4af37] text-gray-900 font-bold rounded-lg text-lg hover:shadow-lg hover:shadow-[#E7C348]/40 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center mx-auto">
              Get Your Security Assessment
              
            </button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Monitoring;