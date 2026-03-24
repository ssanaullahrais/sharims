import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShield,
  FiUserCheck,
  FiClipboard,
} from "react-icons/fi";
import { FaUserShield, FaHospital, FaUniversity } from "react-icons/fa";
import SEO from "../../components/SEO";

const CyberSecurity = () => {
  const statsRef = useRef(null);
  const dashboardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [dashboardVisible, setDashboardVisible] = useState(false);
  const [animated, setAnimated] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Cyber Security",
    "provider": {
      "@type": "Organization",
      "name": "Sharim Solutions",
      "url": "https://sharims.com"
    },
    "description": "Comprehensive cybersecurity services including penetration testing, Virtual CISO, SOC 2, HIPAA, and GLBA compliance. Protect your business from cyber threats with advanced proficiency.",
    "areaServed": "Worldwide"
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const extraCards = [
    {
      id: 4,
      title: "Penetration Testing",
      description:
        "Our penetration testing team identifies cybersecurity vulnerabilities before attackers can infiltrate your network or computer systems.",
      icon: <FiShield className="text-3xl text-[#E7C348]" />,
      learnMoreLink: "/services/penetration-testing"
    },
    {
      id: 5,
      title: "Virtual CISO",
      description:
        "Expert Virtual Chief Information Security Officer services delivering advanced cybersecurity programs to reduce organizational risk.",
      icon: <FaUserShield className="text-3xl text-[#E7C348]" />,
      learnMoreLink: "/services/virtual-ciso"
    },
    {
      id: 6,
      title: "Cyber Security Consultation",
      description:
        "Specialized consultants with years of experience developing and maintaining complex security systems for global organizations.",
      icon: <FiUserCheck className="text-3xl text-[#E7C348]" />,
      learnMoreLink: "/services/cybersecurity-consultation"
    },
  ];

  const complianceCards = [
    {
      id: 7,
      title: "SOC 2 Compliance",
      description:
        "SOC 2 ensures your service providers securely manage data. We provide gap assessments, guidance, and control implementation.",
      icon: <FiClipboard className="text-3xl text-[#E7C348]" />,
      learnMoreLink: "/services/soc2-compliance"
    },
    {
      id: 8,
      title: "HIPAA Compliance",
      description:
        "HIPAA protects healthcare data. We help healthcare organizations implement strong cybersecurity defenses and meet compliance requirements.",
      icon: <FaHospital className="text-3xl text-[#E7C348]" />,
      learnMoreLink: "/services/hipaa-compliance"
    },
    {
      id: 9,
      title: "GLBA Compliance",
      description:
        "GLBA safeguards financial information. We assist financial institutions with risk assessments and compliance strategies.",
      icon: <FaUniversity className="text-3xl text-[#E7C348]" />,
      learnMoreLink: "/services/glba-compliance"
    },
  ];

  // Intersection Observer for stats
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

  // Intersection Observer for dashboard animations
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

  const renderCards = (cards) => (
    <div className="flex justify-center px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl w-full">
        {cards.map((service) => (
          <div
            key={service.id}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2rem_0_2rem_0] 
                     border border-gray-700 p-6 group hover:scale-105 
                     transition-all duration-300 hover:shadow-lg hover:shadow-[#E7C348]/10
                     flex flex-col h-full"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-[#E7C348]/10 rounded-full group-hover:bg-[#E7C348]/20 transition-colors duration-300">
                {service.icon}
              </div>
            </div>
            <h3 className="text-xl font-bold text-white text-center mb-3 group-hover:text-[#E7C348] transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-gray-300 text-center leading-relaxed text-sm md:text-base flex-grow">
              {service.description}
            </p>
            <div className="mt-4 text-center">
              <Link to='/contact'>
              <button 
               
                className="inline-flex items-center text-[#E7C348] font-medium hover:underline text-sm px-4 py-2 border border-[#E7C348] rounded-lg hover:bg-[#E7C348] hover:text-gray-900 transition-all duration-300"
              >
                Get Quote
                <svg className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const AnimatedStat = ({ value, label, delay = 0 }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (isVisible) {
        let start = 0;
        const end = parseInt(value.replace(/[^0-9]/g, ''));
        const duration = 2000;
        const incrementTime = Math.floor(duration / end);
        
        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start >= end) clearInterval(timer);
        }, incrementTime);
        
        return () => clearInterval(timer);
      }
    }, [isVisible, value]);
    
    return (
      <div className="bg-gray-800/40 p-4 md:p-6 rounded-xl border border-[#E7C348]/10 text-center">
        <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#E7C348] mb-1 md:mb-2">
          {value.includes('%') || value.includes('°') ? `${count}${value.replace(/[0-9]/g, '')}` : 
           value.includes('+') ? `${count}+` : count}
        </div>
        <div className="text-xs md:text-sm text-gray-400">{label}</div>
      </div>
    );
  };

  const AnimatedProgressBar = ({ percent, label, status, delay = 0 }) => {
    const [width, setWidth] = useState(0);
    
    useEffect(() => {
      if (dashboardVisible) {
        setTimeout(() => {
          setWidth(percent);
        }, delay);
      }
    }, [dashboardVisible, percent, delay]);
    
    return (
      <div className="bg-gray-700/30 p-3 md:p-4 rounded-lg border border-[#E7C348]/10 mb-3 md:mb-4">
        <div className="flex justify-between items-center mb-1 md:mb-2">
          <span className="text-xs md:text-sm text-[#E7C348]">{label}</span>
          <span className="text-xs md:text-sm text-green-400">{status}</span>
        </div>
        <div className="w-full bg-gray-600 rounded-full h-2">
          <div 
            className="bg-[#E7C348] h-2 rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${width}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <>
      <SEO
        title="Cyber Security Services - Penetration Testing, Virtual CISO & Compliance"
        description="Advanced cybersecurity services by Sharim Solutions. Expert penetration testing, Virtual CISO, SOC 2, HIPAA, and GLBA compliance. Protect your business from cyber threats with our experienced team."
        keywords="cybersecurity, penetration testing, virtual CISO, SOC 2 compliance, HIPAA compliance, GLBA compliance, cyber security consulting, network security"
        canonical="/services/cybersecurity"
        structuredData={structuredData}
      />
      {/* Hero Section */}
      <section className="relative w-full h-[40vh]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/cyber-security.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/85"></div>
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="px-8 py-6 text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                Cyber <span className="text-[#E7C348]">Security</span>
              </h1>
              <div className="w-24 h-1 bg-[#E7C348] mx-auto mt-4"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="relative py-16 md:py-20 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12 md:mb-16">
            <div className="w-full md:w-1/2 flex justify-center md:justify-start">
              <img
                src="/assets/cybers.jpg"
                alt="Cyber Security"
                className="w-full max-w-md h-auto object-cover rounded-[2rem_0_2rem_0] shadow-lg transform transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="w-full md:w-1/2 text-left">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
                Our Cyber<span className="text-[#E7C348]">Security</span> Services
              </h2>
              <div className="w-24 h-1 bg-[#E7C348] mb-6 md:mb-8"></div>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                Sharim Solutions delivers cybersecurity services and manages cyber risk
                on behalf of our esteemed clients. Digital technology is rapidly
                evolving, from the escalation in the Internet of Things (IoT) to the
                implementation of Software as a Service (SaaS) over traditional
                applications. As digital technologies evolve, so do cyber threats. 
                Many organizations develop IT infrastructure without assistance from 
                IT risk specialists. As a Managed Security Services Provider (MSSP), 
                we serve as your trusted partner with advanced proficiency in current 
                cybersecurity threats.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative py-16 md:py-20 bg-black text-white">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/src/assets/image03.jpg')" }}>
          <div className="absolute inset-0 bg-black/90"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src="/assets/java.jpg"
              alt="Enterprise Web Dev"
              className="w-full max-w-md mx-auto rounded-[2rem_0_2rem_0] shadow-lg transform transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
              Our <span className="text-[#E7C348]">Core Values</span>
            </h2>
            <ul className="text-base md:text-lg text-gray-300 space-y-2 md:space-y-3 leading-relaxed">
              <li className="flex items-start">
                <span className="text-[#E7C348] mr-2">•</span>
                Serve as your trusted risk program advisor
              </li>
              <li className="flex items-start">
                <span className="text-[#E7C348] mr-2">•</span>
                Provide cost-effective solutions to reduce enterprise-wide risk
              </li>
              <li className="flex items-start">
                <span className="text-[#E7C348] mr-2">•</span>
                Deliver professional consulting services to support IT teams
              </li>
              <li className="flex items-start">
                <span className="text-[#E7C348] mr-2">•</span>
                Identify and counter cyber threats on your behalf
              </li>
              <li className="flex items-start">
                <span className="text-[#E7C348] mr-2">•</span>
                Implement advanced information security systems for organizations of all sizes
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Cyber Security Insight Section */}
      <section className="py-16 bg-black text-white" ref={dashboardRef}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-10">
            {/* Content Section */}
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
                An Insight into <span className="text-[#E7C348]">Cyber Security</span>
              </h2>
              <div className="h-1 w-20 bg-[#E7C348] mb-6 md:mb-8"></div>
              <p className="text-base md:text-lg leading-relaxed text-gray-300 mb-4 md:mb-6">
                Cyber Security is an applied science that focuses on networks incorporating electronic communication and protecting information systems.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-gray-300 mb-4 md:mb-6">
                Considered an art by consultants and IT security providers, cybersecurity aims to reduce risk for businesses and government entities.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-gray-300">
                It protects organizations from infrastructure attacks by malicious individuals or nation-states. Cybersecurity defenses serve as safeguards to reduce the risk of foreign cyber-attacks.
              </p>
            </div>

            {/* Visual Section */}
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="bg-gray-800 rounded-xl p-4 md:p-6 border border-[#E7C348]/20 shadow-lg">
                  <div className="flex items-center mb-4 md:mb-6">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex-1 text-center">
                      <span className="text-sm font-mono text-[#E7C348]">security_dashboard.exe</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
                    <div className="bg-gray-700/50 p-3 md:p-4 rounded-lg border border-[#E7C348]/10">
                      <div className="text-[#E7C348] text-2xl md:text-3xl font-bold mb-1 md:mb-2">98%</div>
                      <div className="text-xs md:text-sm text-gray-400">Threats Blocked</div>
                    </div>
                    <div className="bg-gray-700/50 p-3 md:p-4 rounded-lg border border-[#E7C348]/10">
                      <div className="text-[#E7C348] text-2xl md:text-3xl font-bold mb-1 md:mb-2">24/7</div>
                      <div className="text-xs md:text-sm text-gray-400">Monitoring</div>
                    </div>
                  </div>
                  
                  <AnimatedProgressBar 
                    percent={85} 
                    label="Network Encryption" 
                    status="Active" 
                    delay={300}
                  />
                  
                  <AnimatedProgressBar 
                    percent={100} 
                    label="Firewall Protection" 
                    status="Active" 
                    delay={800}
                  />
                </div>
                
                {/* Animated elements */}
                <div className="absolute -top-3 -right-3 w-16 h-16 md:w-20 md:h-20 rounded-full border-8 border-[#E7C348]/30 animate-pulse"></div>
                <div className="absolute -bottom-3 -left-3 w-12 h-12 md:w-14 md:h-14 rounded-full border-8 border-[#E7C348]/20 animate-ping"></div>
              </div>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-12 md:mt-16" ref={statsRef}>
            <AnimatedStat value="1000+" label="Cyber Attacks Prevented" />
            <AnimatedStat value="99.9%" label="Uptime Guarantee" delay={200} />
            <AnimatedStat value="360°" label="Protection Coverage" delay={400} />
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          {/* Section Heading */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
              What We <span className="text-[#E7C348]">Offer</span>
            </h2>
            <div className="h-1 w-20 bg-[#E7C348] mx-auto"></div>
          </div>

          {/* Security Services */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
              Security Services
            </h3>
            {renderCards(extraCards)}
          </div>

          {/* Compliance Services */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
              Compliance Standards
            </h3>
            {renderCards(complianceCards)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
            Ready to <span className="text-[#E7C348]">Secure</span> Your Business?
          </h2>
          <div className="h-1 w-20 bg-[#E7C348] mx-auto mb-6 md:mb-8"></div>
          <p className="text-base md:text-lg leading-relaxed text-gray-300 mb-6 md:mb-8">
            Protect your organization from evolving cyber threats with our comprehensive security solutions. 
            Get a personalized quote today.
          </p>
          <Link to='/contact'>
          <button 
            
            className="px-8 py-3 bg-[#E7C348] text-gray-900 font-semibold rounded-lg hover:bg-amber-500 transition-colors duration-300 text-lg"
          >
            Get Your Security Assessment
          </button></Link>
        </div>
      </section>
    </>
  );
};

export default CyberSecurity;