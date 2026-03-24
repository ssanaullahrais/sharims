import { useState, useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { FaTimes, FaSpinner, FaCheck } from 'react-icons/fa';
import logo from "/assets/logo2.gif";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import { Link } from "react-router-dom";
import SEO from "../components/SEO";



const SocialMedia = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const carouselRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: '', success: true });

  // Carousel images data
  const slides = [
    {
      id: 1,
      title: "Your Solution To All",
      subtitle: "Your Marketing Needs",
      description: "We provide comprehensive marketing solutions tailored to your business goals.",
      image: "/assets/c1.avif"
    },
    {
      id: 2,
      title: "Creative Digital Marketing",
      subtitle: "That Drives Results",
      description: "Our strategies are designed to increase your visibility and conversions.",
      image: "/assets/c2.avif"
    },
    {
      id: 3,
      title: "Data-Driven Approach",
      subtitle: "For Maximum ROI",
      description: "We analyze metrics to optimize your marketing campaigns for better returns.",
      image: "/assets/c3.avif"
    }
  ];

    const services = [
    {
      title: "Animation",
      desc: "Engaging animations that simplify and sell your message. Perfect for promos, explainers, and social media content.",
      img: "/assets/animation.svg", 
    },
    {
      title: "Graphic Design",
      desc: "Eye-catching designs that elevate your brand. From logos to ads, we make visuals that work.",
      img: "/assets/graphic.svg",
    },
    {
      title: "Social Media",
      desc: "Grow your online presence with strategy and style. We create, post, and manage, so you don’t have to.",
      img: "/assets/socialmedia.png",
    },
    {
      title: "Web Dev",
      desc: "Custom websites that are fast, modern, and mobile-ready. Built to convert and impress your visitors.",
      img: "/assets/webdev.svg",
    },
    {
      title: "Video Editing",
      desc: "Professional edits that tell your story right. From reels to promos — smooth, sharp, and scroll-stopping.",
      img: "/assets/socialm.jpg",
    },
    {
      title: "Copywriting",
      desc: "Words that grab attention and drive action. We write to connect, convince, and convert.",
      img: "/assets/copy.svg",
    },
  ];

    const testimonials = [
    {
      name: "",
      img: "/assets/t2.jpg", 
    },
    {
      name: "",
      img: "/assets/t1.jpg",
    },
    {
      name: "",
      img: "/assets/t2.jpg",
    },
  ];

    
  const videos = [
    {
      id: 'KeW1USfMkAg',
      thumbnail: '/assets/video1.png' 
    },
    {
      id: 'Rf4OVdN7Ll0', 
      thumbnail: '/assets/video2.png'
    },
    {
      id: 'T6lJx6j23JU',
      thumbnail: '/assets/video3.png'
    },
    {
      id: 'Pg2JZoWBtTI',
      thumbnail: '/assets/video4.png'
    },
    {
      id: 'IQUP-jr2Alw',
      thumbnail: '/assets/video5.png'
    },
    {
      id: 'AxxMVA9pRRk',
      thumbnail: '/assets/video6.png'
    },
    {
      id: 'hN-TzKuSMgI',
      thumbnail: '/assets/video7.png'
    },
    {
      id: 'wotX8c-l1TU',
      thumbnail: '/assets/video8.png'
    }
  ];

  const openVideo = (video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
  };

  // Scroll functions for arrows
  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  // Function to handle image loading errors
  const handleImageError = (e, videoId) => {
    console.error(`Failed to load local image for video ${videoId}, using YouTube thumbnail`);
    e.target.src = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };


  const reviews = [
  {
    author: "MICHELLE TOUPS",
    reviews: "1 review",
    location: "US",
    time: "2 months ago",
    title: "Excellence from everyone with whom I...",
    content: "Excellence from everyone with whom I have dealt for these few weeks during my first experience with Crexi. Heather was fabulous, Jared was great. Insightful, responsive, upbeat, patient, professiona... Give pats on the back all around!!",
  },
  {
    author: "JAMES WILSON",
    reviews: "3 reviews",
    location: "UK",
    time: "9 months ago",
    title: "Outstanding service and support!",
    content: "The team went above and beyond to help us find the perfect commercial property. Their expertise and dedication made the entire process smooth and stress-free. Highly recommended!",
  },
  {
    author: "SARAH CHEN",
    reviews: "2 reviews",
    location: "Canada",
    time: "1 years ago",
    title: "Professional and efficient experience",
    content: "From start to finish, the service was exceptional. They understood our needs perfectly and delivered results faster than we expected. Will definitely work with them again.",
  },
  {
    author: "ROBERT MARTINEZ",
    reviews: "5 reviews",
    location: "Australia",
    time: "3 years ago",
    title: "Game-changing platform for real estate",
    content: "This platform transformed how we manage our property portfolio. The analytics and insights provided helped us make data-driven decisions that improved our ROI significantly.",
  },
  {
    author: "LISA PATEL",
    reviews: "1 review",
    location: "US",
    time: "3 years ago",
    title: "Exceptional customer service",
    content: "The support team was incredibly helpful and responsive. They answered all my questions promptly and guided me through every step of the process. Truly outstanding!",
  },
  {
    author: "DAVID THOMPSON",
    reviews: "7 reviews",
    location: "Germany",
    time: "4 years ago",
    title: "Top-notch professionals",
    content: "Working with this team was a pleasure. Their market knowledge and negotiation skills helped us secure a fantastic deal. The entire experience was seamless and professional.",
  }
];

    const plans = [
    {
      name: "Basic",
      price: "$999 CAD",
      duration: "30 Days Package",
      features: [
        "30 social media posts",
        "Posting banners + branded posts with hashtag strategy",
        "2 Quora blog posts",
        "Platform management & scheduling",
        "Essential performance reporting",
      ],
      highlighted: false,
    },
    {
      name: "Essential",
      price: "$1,499 CAD",
      duration: "30 Days Package",
      features: [
        "30 social media posts",
        "3 x 30-second animated videos",
        "4 SEO-optimized Quora & Reddit blog posts",
        "Engagement management — responding to comments",
        "Bilingual content (English OR French)",
        "3 additional banners/AD designs",
      ],
      highlighted: true, // middle one is highlighted
    },
    {
      name: "Brand Authority",
      price: "$2,499 CAD",
      duration: "30 Days Package",
      features: [
        "30 social media posts",
        "6 x 30-90 second animated videos",
        "Full SEO services with ROI reporting",
        "Complete branding audit & strategy alignment",
        "7 Quora & Reddit blog posts (with engagement & responses)",
        "Bilingual content (English + French)",
        "7 additional custom posts/AD designs",
      ],
      highlighted: false,
    },
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '', 
    message: ''
  });

  const rotatingText = "CREATIVE • MANAGEMENT • DESIGN • ";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    
    const result = await emailjs.send(
      'service_i0vlt9n',     
      'template_vmpmuu9',     
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: 'hr@sharims.com',
        company_name: 'Sharim Solutions'
      },
      'FARVCob4WpgRPR_5n'     
    );

    if (result.text === 'OK') {
      setPopup({ 
        show: true, 
        message: 'Thank you! Sharim Solutions will get back to you shortly!', 
        success: true 
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      throw new Error('Email sending failed');
    }
  } catch (err) {
    console.error('Error sending message:', err);
    setPopup({ 
      show: true, 
      message: 'Failed to send message. Please try again or contact us directly.', 
      success: false 
    });
  } finally {
    setLoading(false);
  }
};

  const closePopup = () => {
    setPopup({ show: false, message: '', success: true });
  };

  // Auto-advance the carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Navigate to next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Navigate to previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Social Media Management & Digital Marketing",
    "provider": {
      "@type": "Organization",
      "name": "Sharim Solutions",
      "url": "https://sharims.com"
    },
    "serviceType": "Social Media Marketing and Content Creation Services",
    "description": "Comprehensive social media management services including content creation, strategy development, posting, engagement, animation, graphic design, and video editing to grow your online presence.",
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Social Media & Marketing Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Social Media Management",
            "description": "Complete social media strategy, content creation, posting, and engagement management across all platforms"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Animation & Video Editing",
            "description": "Professional animated videos and video editing for promos, explainers, and social media content"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Graphic Design",
            "description": "Eye-catching visual designs including logos, ads, banners, and branded posts"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Copywriting",
            "description": "Engaging copy and content that grabs attention and drives conversions"
          }
        }
      ]
    },
    "offers": [
      {
        "@type": "Offer",
        "name": "Basic Package",
        "price": "999",
        "priceCurrency": "CAD",
        "description": "30 social media posts with posting banners, branded content, hashtag strategy, and performance reporting"
      },
      {
        "@type": "Offer",
        "name": "Essential Package",
        "price": "1499",
        "priceCurrency": "CAD",
        "description": "30 social media posts, 3 animated videos, SEO-optimized blog posts, engagement management, and bilingual content"
      },
      {
        "@type": "Offer",
        "name": "Brand Authority Package",
        "price": "2499",
        "priceCurrency": "CAD",
        "description": "Complete social media management with 30 posts, 6 animated videos, full SEO services, branding audit, and bilingual content"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Social Media Management & Digital Marketing Services"
        description="Professional social media management with content creation, graphic design, animation, video editing, and copywriting. Grow your brand with data-driven strategies starting at $999 CAD."
        keywords="social media management, digital marketing, content creation, graphic design, animation, video editing, copywriting, social media strategy, brand engagement, Instagram marketing"
        canonical="/socialmediamanagement"
        structuredData={structuredData}
      />
      {/* Hero Carousel Section */}
     <section id="#" className="relative w-full overflow-hidden bg-black min-h-[70vh] sm:min-h-[80vh] lg:min-h-[95vh]">
  {/* Carousel container */}
  <div className="relative h-full min-h-[75vh] sm:min-h-[85vh] lg:min-h-[100vh] w-full">
    {slides.map((slide, index) => (
      <div
        key={slide.id}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
          index === currentSlide ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${slide.image})` }}
        >
	          <div className="absolute inset-0 bg-black/58"></div>
        </div>
        
        {/* Content - Fixed positioning */}
        <div className="relative z-10 flex h-full min-h-[75vh] sm:min-h-[85vh] lg:min-h-[100vh] items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <h2 className="mb-6 text-xl font-semibold sm:text-2xl md:text-3xl lg:text-4xl text-[#E7C348]">
              {slide.subtitle}
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-base sm:text-lg md:text-xl">
              {slide.description}
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <button 
                onClick={() => {
                  document.getElementById("contactus")?.scrollIntoView({ behavior: "smooth" });
                }}
	                className="rounded-lg bg-[#E7C348] px-6 py-3 font-semibold text-black transition-colors hover:bg-[#d4b03f]"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>

  {/* Navigation arrows */}
  <button
    onClick={prevSlide}
    className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white transition-colors hover:bg-black/50"
    aria-label="Previous slide"
  >
    <ChevronLeftIcon className="h-6 w-6" />
  </button>
  <button
    onClick={nextSlide}
    className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white transition-colors hover:bg-black/50"
    aria-label="Next slide"
  >
    <ChevronRightIcon className="h-6 w-6" />
  </button>

  {/* Indicator dots */}
  <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 space-x-2">
    {slides.map((_, index) => (
      <button
        key={index}
        onClick={() => goToSlide(index)}
        className={`h-3 w-3 rounded-full transition-colors ${
          index === currentSlide ? 'bg-[#E7C348]' : 'bg-white/70 hover:bg-white'
        }`}
        aria-label={`Go to slide ${index + 1}`}
      />
    ))}
  </div>
</section>

      

<section id="service" className="py-16 bg-gray-950">
  <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14 relative">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
        Creative <span className='text-[#E7C348]'>Solutions</span>
      </h2>
      <p className="mx-auto max-w-2xl text-lg text-gray-300">
        A complete suite of services from visuals to strategy crafted to elevate your brand presence
      </p>
      <div className="mt-6 flex justify-center">
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-[#E7C348] to-[#b89632]" />
      </div>
    </div>
    <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 text-center">
      {services.map((service, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="w-65 h-50 mb-6 rounded-2xl overflow-hidden shadow-lg transform transition-transform duration-700 hover:scale-105">
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-3xl font-bold text-white mb-3">
            {service.title}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            {service.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

<div className="bg-black">
  <section
    className="relative overflow-hidden border-y border-white/8 bg-[#040404] text-white"
    style={{
      clipPath: "polygon(0 25%, 100% 0, 100% 100%, 0 100%)",
    }}
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(231,195,72,0.08),transparent_24%)]" />
    <div className="max-w-7xl mx-auto py-20 text-center">
     <h2 className="text-2xl md:text-4xl font-bold mt-24">
  Trusted <span className='text-[#E7C348]'>Worldwide</span> <br /> Over 2,000 projects completed globally
</h2>

      <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/barclays.png" alt="Barclays" className="max-h-14 max-w-full object-contain" />
        </div>
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/bosch.png" alt="Bosch" className="max-h-10 max-w-full object-contain" />
        </div>
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/airbnb.png" alt="Airbnb" className="max-h-10 max-w-full object-contain" />
        </div>
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/canon.png" alt="Canon" className="max-h-10 max-w-full object-contain" />
        </div>
        
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/kohl.png" alt="Kohl's" className="max-h-10 max-w-full object-contain" />
        </div>
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/yamaha.png" alt="Yamaha" className="max-h-10 max-w-full object-contain" />
        </div>
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/moody.png" alt="Moody's" className="max-h-8 max-w-full object-contain" />
        </div>
        
        <div className="flex items-center justify-center h-22 w-full">
          <img src="/assets/duracell.png" alt="Duracell" className="max-h-8 max-w-full object-contain" />
        </div>
      </div>
    </div>
  </section>
</div>

<section className="py-16 bg-gray-950">
  <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
    {/* Heading */}
    <h2 className="text-2xl font-bold text-white mb-2">
      Hear from our clients
    </h2>
    <p className="text-gray-300 max-w-3xl mx-auto mb-12">
      Our clients trust us to deliver results that make a real impact. Here's
      what they have to say about their experience working with us.
    </p>

    {/* Top Testimonials */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
      {testimonials.map((t, idx) => (
        <div key={idx} className="flex flex-col items-center group">
          {/* Stars */}
          <div className="flex space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#E7C348] text-xl">★</span>
            ))}
          </div>
          {/* Image */}
          <div className="w-50 h-40 mb-4 rounded-2xl overflow-hidden shadow-lg transform transition-transform duration-300 group-hover:scale-105">
            <img
              src={t.img}
              alt={t.name}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Name */}
          <p className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">{t.name}</p>
        </div>
      ))}
    </div>

    {/* Review Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reviews.map((review, idx) => (
        <div
          key={idx}
          className="bg-gray-800 p-6 rounded-lg shadow text-left transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border hover:border-[#E7C348]/30 cursor-pointer"
        >
          {/* Author info */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold text-gray-300 transform transition-transform duration-300 group-hover:scale-110">
              {review.author.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{review.author}</p>
              <p className="text-xs text-gray-400">
                {review.reviews} • {review.location}
              </p>
            </div>
          </div>

          {/* Review header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-[#E7C348] font-bold">★★★★★</span>
              <span className="text-xs text-gray-400">Verified</span>
            </div>
            <span className="text-xs text-gray-500">{review.time}</span>
          </div>

          {/* Review content */}
          <h3 className="font-semibold text-white mb-1">{review.title}</h3>
          <p className="text-sm text-gray-300 mb-3">{review.content}</p>

          {/* Actions */}
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <button className="hover:text-[#E7C348] transition-colors duration-300">Useful</button>
            <button className="hover:text-[#E7C348] transition-colors duration-300">Share</button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

<section className="py-20 bg-gray-950">
  <div className="max-w-6xl mx-auto px-6 text-center">
    {/* Header */}
    <h2 className="text-4xl font-bold text-white mb-4">
      Choose From Our <span className='text-[#E7C348]'>Packages</span>
    </h2>
    <p className="text-gray-300 text-lg mb-16 max-w-2xl mx-auto">
      Select the package that best suits your needs. All plans include premium features and dedicated support.
    </p>

    {/* Pricing Grid */}
    <div className="grid gap-8 md:grid-cols-3">
      {plans.map((plan, idx) => (
        <div
          key={idx}
          className="relative group"
        >
          {/* Spotlight Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#E7C348]/5 via-transparent to-[#E7C348]/3 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>
          
          {/* Main Card */}
          <div className={`relative bg-gray-900 border rounded-2xl p-8 h-full flex flex-col transition-all duration-300 group-hover:transform group-hover:scale-105 group-hover:border-[#E7C348]/50 ${
            plan.highlighted 
              ? "border-[#E7C348] scale-105 shadow-2xl shadow-[#E7C348]/20" 
              : "border-gray-700"
          }`}>
            
            {/* Popular Badge */}
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-[#E7C348] text-black font-bold text-xs px-4 py-2 rounded-full uppercase tracking-wide shadow-lg">
                  Most Popular
                </span>
              </div>
            )}

            {/* Plan Name */}
            <div className="mb-6">
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                plan.highlighted 
                  ? "bg-[#E7C348] text-black" 
                  : "bg-gray-800 text-white"
              }`}>
                {plan.name}
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-white mb-2">{plan.price}</h3>
              <p className="text-gray-400">{plan.duration}</p>
            </div>

            {/* Button */}
            <button 
              onClick={() => {
                document.getElementById("contactus")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 mb-8 group-hover:shadow-lg ${
                plan.highlighted
                  ? "bg-[#E7C348] text-black hover:bg-[#d4b03f] hover:scale-105"
                  : "bg-gray-800 text-white border border-gray-700 hover:border-[#E7C348]/50 hover:bg-gray-750"
              }`}
            >
              Get Started
            </button>

            {/* Features */}
            <div className="flex-1">
              <h4 className="text-white font-semibold text-lg mb-6 pb-3 border-b border-gray-700">
                What's Included
              </h4>
              <ul className="space-y-4 text-left">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-[#E7C348] mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

<section id="portfolio" className="py-20 bg-gradient-to-b from-black via-[#040404] to-black">
  <div className="max-w-8xl mx-auto px-4 sm:px-5 lg:px-8">
    {/* Heading */}
    <div className="text-center mb-14 relative">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
        Our Work
      </h2>
      <p className="mx-auto max-w-2xl text-lg text-gray-300">
        We’ve partnered with world-class brands to deliver bold, creative solutions.  
        Explore some of our highlights below.
      </p>
      <div className="mt-6 flex justify-center">
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-[#E7C348] to-[#b89632]" />
      </div>
    </div>

    {/* Carousel Container */}
    <div className="relative group">
      {/* Left Arrow */}
      <button
        onClick={scrollLeft}
        className="absolute -left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/40 hover:bg-black/70 rounded-full p-3 shadow-lg transition-all duration-300"
        aria-label="Scroll left"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Right Arrow */}
      <button
        onClick={scrollRight}
        className="absolute -right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/40 hover:bg-black/70 rounded-full p-3 shadow-lg transition-all duration-300"
        aria-label="Scroll right"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Video Carousel */}
      <div
        ref={carouselRef}
        className="flex overflow-x-auto pb-8 hide-scrollbar snap-x snap-mandatory scroll-smooth items-center"
      >
        {videos.map((video, index) => (
          <div
            key={index}
            /* Responsive rectangular cards (16:9) — larger on wider screens */
            className="flex-none w-[14rem] sm:w-[18rem] md:w-[22rem] lg:w-[30rem] xl:w-[36rem] snap-center carousel-card transform transition-transform duration-500"
            onClick={() => openVideo(video)}
            style={{ marginLeft: index === 0 ? '1rem' : undefined, marginRight: '1rem' }} // keep breathing room
          >
            <div className="relative w-full rounded-xl overflow-hidden border border-transparent bg-gradient-to-br from-gray-800/60 to-gray-900/80 shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 hover:border-[#E7C348]">
              {/* spacer to create a 16:9 aspect ratio */}
              <div style={{ paddingTop: '56.25%' }} />

              {/* Thumbnail (absolutely positioned over spacer) */}
              <img
                src={video.thumbnail}
                alt={`Video ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => handleImageError(e, video.id)}
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-80 hover:opacity-60 transition-all duration-300" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 rounded-full bg-black/50 border border-[#E7C348]/70 flex items-center justify-center hover:scale-110 transition-all duration-300">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 text-[#E7C348]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Video Modal (unchanged) */}
    {isModalOpen && selectedVideo && (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6">
        <div className="relative w-full max-w-[92vw] md:max-w-6xl lg:max-w-7xl max-h-[90vh] bg-black rounded-2xl overflow-hidden shadow-2xl">
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/70 rounded-full p-3 z-30 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative" style={{ paddingTop: "56.25%" }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    )}
  </div>

  {/* Styles */}
  <style>{`
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

    .carousel-card {
      transform-origin: center center;
      transition: transform 320ms cubic-bezier(.2,.9,.2,1), box-shadow 320ms;
    }
    /* stronger pop-out for the center/active card */
    .carousel-card.active-center {
      transform: translateY(-12px) scale(1.18);
      z-index: 40;
      box-shadow: 0 28px 50px rgba(0,0,0,0.65);
    }

    /* small tweak so the snap-center aligns nicely on mobile */
    @media (max-width: 640px) {
      .carousel-card { margin-right: 0.6rem; margin-left: 0.6rem; }
    }
  `}</style>
</section>




<section id="contactus" className="py-16 bg-gray-950">
  <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Heading */}
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
        Still have <span className='text-[#E7C348]'>questions?</span>
      </h2>
      <p className="text-lg text-gray-300">
        Reach out to us and we will respond back to you as quickly as possible.
      </p>
    </div>

    {/* Contact Form */}
    <div className="bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#E7C348] focus:border-transparent bg-gray-700 text-white transition-colors"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#E7C348] focus:border-transparent bg-gray-700 text-white transition-colors"
            placeholder="Enter your email address"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#E7C348] focus:border-transparent bg-gray-700 text-white transition-colors"
            placeholder="What is this regarding?"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#E7C348] focus:border-transparent bg-gray-700 text-white transition-colors"
            placeholder="How can we help you?"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E7C348] hover:bg-[#d4b03f] disabled:bg-[#E7C348]/70 disabled:cursor-not-allowed text-black font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin mr-3 h-5 w-5" />
                Sending...
              </>
            ) : (
              'Send Message'
            )}
          </button>
        </div>
      </form>

      {/* Additional contact information */}
      <div className="mt-8 pt-8 border-t border-gray-700">
        <div className="text-center">
          <p className="text-sm text-gray-400">
            Prefer to contact us directly?<br />
            Email us at <a href="mailto:hr@sharims.com" className="text-[#E7C348] hover:underline">hr@sharims.com</a><br />
            or call <a href="tel:+1 647 6004145" className="text-[#E7C348] hover:underline">+1 647 6004145</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

      {false && (
      <footer className="bg-gray-900 text-white px-6 md:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
          
          {/* Column 1: Logo + Studio Info */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">

            {/* Rotating text around logo */}
            <div className="relative w-24 h-24 flex-shrink-0 mx-auto md:mx-0">
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              >
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full"
                >
                  <defs>
                    <path
                      id="circlePath"
                      d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                    />
                  </defs>
                  <text
                    fontSize="20"
                    letterSpacing="3"
                    className="uppercase"
                    fill="currentColor"
                  >
                    <textPath
                      href="#circlePath"
                      startOffset="0"
                      className="text-gray-400"
                    >
                      {rotatingText.repeat(3)}
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <img src={logo} alt="logo" className="w-12 h-12 object-contain" />
              </div>
            </div>

            {/* Studio Info */}
            <div className="flex flex-col text-center md:text-left">
              <p className="uppercase tracking-wide text-sm">Sharims</p>
              <h2 className="font-extrabold text-3xl">Solutions</h2>
              <p className="text-gray-400 mt-2 text-sm leading-relaxed max-w-xs">
                At Sharim Solutions, we fuse innovation with expertise to supercharge your growth.
              </p>
            </div>
          </div>

          {/* Column 2: Studio Links */}
          <div className="text-center md:text-left">
            <h3 className="font-bold text-lg mb-4">Reach Us</h3>
            <ul className="space-y-2 text-gray-300">
            <li><Link to="about" className="hover:text-white transition-colors duration-300">About Us</Link></li>
            <li><Link to="contact" className="hover:text-white transition-colors duration-300">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="text-center md:text-left">
            <h3 className="font-bold text-lg mb-4">Contact</h3>
             {/* <p className="text-gray-300">1100 King St W, Toronto ON M6K 0C6</p><p className="text-gray-300">Canada</p> */}
          <p className="text-gray-300 mt-2">Plaza# 44-S, Flat # 1, Second Floor, Sector-F, Islamabad, Pakistan</p>
            <p className="text-gray-300 mt-2">hr@sharims.com</p>
            <p className="text-gray-300 mt-2">+1 647 6004145</p>
            <p className="text-gray-300 mt-2">+92 322 9554145</p>
          </div>

          {/* Column 4: Services */}
          <div className="text-center md:text-left">
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
            <li><Link to="/services/webdevelopment" className="hover:text-white transition-colors duration-300">Web Development</Link></li>
            <li><Link to="/services/cybersecurity" className="hover:text-white transition-colors duration-300">Cyber Security</Link></li>
            <li><Link to="/services/salesolution" className="hover:text-white transition-colors duration-300">Sales Solution</Link></li>
            <li><Link to="/services/digitalmarketing" className="hover:text-white transition-colors duration-300">Digital Marketing</Link></li>
            <li><Link to="/services/monitoringservices" className="hover:text-white transition-colors duration-300">Monitoring Services</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-sm text-gray-500 text-center">
          ©️ 2026, All Rights Reserved
        </div>
      </footer>
      )}
  

      
      {popup.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className={`relative mx-4 max-w-md w-full rounded-2xl shadow-2xl transform transition-all duration-300 scale-100 opacity-100 ${
            popup.success 
              ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-[#E7C348]/30' 
              : 'bg-gradient-to-br from-gray-800 to-gray-900 border border-red-500/30'
          }`}>
            {/* Header */}
            <div className={`p-6 rounded-t-2xl ${
              popup.success ? 'bg-[#E7C348]/10' : 'bg-red-500/10'
            }`}>
              <div className="flex items-center justify-center mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  popup.success ? 'bg-[#E7C348]/20' : 'bg-red-500/20'
                }`}>
                  {popup.success ? (
                    <FaCheck className="w-8 h-8 text-[#E7C348]" />
                  ) : (
                    <FaTimes className="w-8 h-8 text-red-500" />
                  )}
                </div>
              </div>
              <h3 className={`text-2xl font-bold text-center ${
                popup.success ? 'text-[#E7C348]' : 'text-red-500'
              }`}>
                {popup.success ? 'Success!' : 'Error'}
              </h3>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-gray-200 text-center text-lg mb-6 leading-relaxed">
                {popup.message}
              </p>
              
              <button
                onClick={closePopup}
                className={`w-full py-3 px-6 rounded-lg font-bold text-white transition duration-300 ${
                  popup.success 
                    ? 'bg-[#E7C348] hover:bg-[#d4b03f] text-black' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                OK
              </button>
            </div>

            {/* Decorative Elements */}
            <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-1 rounded-full ${
              popup.success ? 'bg-[#E7C348]' : 'bg-red-500'
            }`}></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialMedia;
