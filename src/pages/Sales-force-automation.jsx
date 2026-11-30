import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import TrustedBrands from "../components/TrustedBrands";
import featuredImg from "../assets/sfaImage/attendance-leave-management.webp";
import featuredImg2 from "../assets/sfaImage/gps-intelligence.png";
import featuredImg3 from "../assets/sfaImage/beat-plans-route-optimization.png";
import featuredImg4 from "../assets/sfaImage/sfa-order-taking-app.png";
import featuredImg5 from "../assets/sfaImage/intelligent-visual-merchandising-app.png";
import featuredImg6 from "../assets/sfaImage/relevant-trade-promotions.png";
import featuredImg7 from "../assets/sfaImage/data-insights.png";
import MeasurableResults from "../components/MeasurableResults";
import WhyPreferSection from "../components/WhyPreferSection";
import GrowthMetricsSection from "../components/GrowthMetricsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";

// CTA Component
const CallToAction = ({
  badge = "GET STARTED",
  heading = "See How Better Field Sales Execution Can Drive Business Growth",
  description = "We'll take a closer look at your field sales operations, identify gaps in team productivity and market coverage, and discuss how PepUpSales can bring greater visibility and control to your sales execution.",
  buttonText = "REQUEST A DEMO",
  buttonLink = "/landing-page-demo",
  onButtonClick,
}) => {
  return (
    <section className="w-full py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/80">
      <div className="max-w-5xl mx-auto bg-[#333842] text-white rounded-3xl p-8 sm:p-12 md:p-6 text-center shadow-2xl border border-slate-700/30">
        <span className="text-[#ff3b30] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] block mb-4">
          {badge}
        </span>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto mb-6">
          {heading}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-10">
          {description}
        </p>
        <div className="flex justify-center items-center">
          {onButtonClick ? (
            <button
              onClick={onButtonClick}
              className="inline-flex items-center justify-center gap-2 bg-[#e60000] hover:bg-red-700 text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-4 rounded-xl sm:rounded-2xl shadow-lg shadow-red-600/30 transition-all duration-300 hover:shadow-red-600/50 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              <span>{buttonText}</span>
              <span className="text-base leading-none"></span>
            </button>
          ) : (
            <a
              href={buttonLink}
              className="inline-flex items-center justify-center gap-2 bg-[#e60000] hover:bg-red-700 text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-4 rounded-xl sm:rounded-2xl shadow-lg shadow-red-600/30 transition-all duration-300 hover:shadow-red-600/50 hover:-translate-y-0.5 active:scale-95"
            >
              <span>{buttonText}</span>
              <span className="text-base leading-none">↗</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

// Features Section Data
const featuresData = [
  {
    id: 1,
    title: "Field Workforce Management",
    subheading: "Govern Field Operations with Greater Control",
    description:
      "Start every day with AI-powered face recognition and GPS-enabled attendance for reliable field verification. Give managers real-time visibility into team availability while enabling sales teams to mark attendance, submit leave requests, and manage absence reasons directly from the SFA app.",
    image: featuredImg,
  },
  {
    id: 2,
    title: "Geo-Location & Field Intelligence",
    subheading: "Turn Field Activities into Actionable Insights",
    description:
      "Gain real-time visibility into where your sales teams are, which outlets they visit, and how effectively they execute their plans. GPS intelligence, geofencing, visit verification, and outlet profiling help enterprises strengthen field discipline and identify execution gaps as they emerge.",
    image: featuredImg2,
  },
  {
    id: 3,
    title: "Market Coverage & Route Optimization",
    subheading: "Expand Market Coverage with Smarter Routes",
    description:
      "Build smarter beat plans and optimize daily routes based on outlet priorities, location, sales potential, and field resources. With AI-powered route optimization and beat planning, sales teams can improve productive coverage, reduce travel inefficiencies, and execute their Route-to-Market strategy more effectively.",
    image: featuredImg3,
  },
  {
    id: 4,
    title: "Order & Outlet Management",
    subheading: "Make Every Outlet Visit Count",
    description:
      "Equip sales teams with intelligent order-taking and outlet management workflows that bring product availability, order history, schemes, inventory, and outlet information into the selling moment. Capture orders, returns, feedback, and service requests seamlessly through one connected FMCG SFA software.",
    image: featuredImg4,
  },
  {
    id: 5,
    title: "Retail Execution & Visual Merchandising",
    subheading: "Strengthen Retail Execution Across Outlets",
    description:
      "Standardize retail execution with real-time visibility into shelf presence, displays, POS materials, planogram compliance, and competitor activity. Empower field teams to identify execution gaps at the outlet and give managers the visibility needed to protect brand standards across markets.",
    image: featuredImg5,
  },
  {
    id: 6,
    title: "Trade Promotion Management",
    subheading: "Improve Trade Promotion Execution",
    description:
      "Put the right schemes, discounts, and promotional offers in the hands of sales teams at the point of execution. Improve scheme visibility, reduce execution gaps, and ensure promotional strategies are consistently translated into action across every market and outlet.",
    image: featuredImg6,
  },
  {
    id: 7,
    title: "Performance & Sales Intelligence",
    subheading: "Turn Field Data into Actionable Insights",
    description:
      "Transform real-time field data into a clear view of sales performance, market coverage, outlet productivity, assortment, targets, and execution. Interactive dashboards help sales leaders identify gaps faster, track performance against KPIs, and make informed decisions across territories and teams.",
    image: featuredImg7,
  },
];

// PepUpSales Style Interactive Scroll Features Sub-Component
const FeaturesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const triggerTop = window.innerHeight * 0.35;

      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerTop && rect.bottom >= triggerTop) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="bg-slate-50/80 py-16 md:py-24 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Header */}
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <span className="text-[#e60000] font-extrabold text-xs tracking-widest uppercase bg-red-600/10 px-4 py-1.5 rounded-full border border-red-600/20">
            Unified FMCG SFA
          </span>
          <h2 className="font-extrabold text-2xl sm:text-4xl lg:text-4xl text-slate-900 leading-tight mt-3">
            India’s No.1{" "}
            <span className="text-[#e60000]">
              Unified Sales Force Automation Software
            </span>{" "}
            for Enterprises
          </h2>
        </div>

        {/* PepUpSales Style Layout Card Container */}
        <div className="bg-white p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col md:flex-row gap-10 lg:gap-14 items-start">
            {/* LEFT SIDE: Scrolling Feature List */}
            <div className="w-full md:w-1/2 space-y-12 md:space-y-24 py-4">
              {featuresData.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={item.id}
                    ref={(el) => (itemRefs.current[index] = el)}
                    className={`flex flex-col justify-center min-h-[280px] sm:min-h-[340px] transition-all duration-500 ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-30 scale-98 blur-[0.2px]"
                    }`}
                  >
                    <span className="text-[#e60000] font-extrabold text-sm sm:text-base tracking-wide mb-2 block">
                      {item.title}
                    </span>

                    <h3 className="text-slate-900 text-2xl sm:text-3xl font-bold mb-4 leading-snug">
                      {item.subheading}
                    </h3>

                    <div className="block md:hidden w-full my-4 flex justify-center">
                      <div className="relative p-2">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-[250px] w-auto object-contain rounded-xl"
                        />
                      </div>
                    </div>

                    <p className="text-slate-600 text-base md:text-lg leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* RIGHT SIDE: Sticky Desktop Image Frame */}
            <div className="hidden md:flex md:w-1/2 sticky top-32 self-start justify-center items-center h-[400px]">
              <div className="relative w-full h-[400px] flex justify-center items-center p-4 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.img
                    key={featuresData[activeIndex].id}
                    initial={{ opacity: 0, x: 35, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -35, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    src={featuresData[activeIndex].image}
                    alt={featuresData[activeIndex].title}
                    className="h-[400px] max-h-[400px] w-auto max-w-full object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.12)] rounded-xl relative z-10"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Features CTA Button */}
        <div className="w-full mt-12 md:mt-16 flex justify-center items-center">
          <a
            href="/landing-page-demo"
            className="bg-[#e60000] hover:bg-red-700 text-white font-bold text-xs sm:text-sm tracking-widest uppercase px-9 py-4 rounded-full shadow-lg shadow-red-600/25 transition-all duration-300 hover:shadow-red-600/40 hover:-translate-y-0.5 active:scale-95"
          >
            Ask For a Free Demo
          </a>
        </div>
      </div>
    </section>
  );
};

// Main Export Component
const SalesForceHeroSection = ({
  title = "Strengthen RTM Strategy with AI-Powered Sales Force Automation Software",
  description = "Turn every field visit into a growth opportunity with intelligent beat planning, real-time execution visibility, smarter order capture and AI-powered insights, all connected across your sales and distribution ecosystem.",
  buttonText = "BOOK A DEMO",
  onButtonClick = () => {},
  imageSrc = "/sales-force-automation.png",
}) => {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between overflow-x-clip">
      <Navbar />

      <main className="pt-20 sm:pt-24 lg:pt-28 flex-grow">
        <section className="relative w-full overflow-hidden mb-8 md:mb-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8">
              <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center sm:items-start text-center sm:text-left space-y-4 sm:space-y-6">
                <h1 className="text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-extrabold text-slate-900 tracking-tight leading-[1.2] sm:leading-[1.18]">
                  {title}
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                  {description}
                </p>

                <div className="pt-2 w-full sm:w-auto flex justify-center sm:justify-start">
                  <button
                    onClick={onButtonClick}
                    className="w-full sm:w-auto bg-[#e60000] hover:bg-red-700 text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-3.5 rounded-full shadow-md shadow-red-600/20 transition-all duration-200 active:scale-95 cursor-pointer"
                  >
                    {buttonText}
                  </button>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center lg:justify-end items-center relative mt-4 lg:mt-0">
                <div className="relative w-full max-w-[500px] xs:max-w-[560px] sm:max-w-[640px] lg:max-w-[700px]">
                  <img
                    src={imageSrc}
                    alt="Sales Force Automation Analytics Dashboard"
                    className="w-full h-auto object-contain mx-auto transition-transform duration-300"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustedBrands />
        <FeaturesSection />
        <MeasurableResults />

        {/* Added Image Style Bottom Call To Action Banner */}
        <CallToAction onButtonClick={onButtonClick} />
        <WhyPreferSection/>
        <GrowthMetricsSection/>
        <TestimonialsSection/>
        <FaqSection/>
        <Footer/>
      </main>
    </div>
  );
};

export default SalesForceHeroSection;