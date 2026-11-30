import React, { useState } from "react";
import { ArrowRight, Box, ShieldCheck, Globe, TrendingUp } from "lucide-react";

const cardsData = [
  {
    id: "sfa",
    title: "Sales Force Automation",
    image: "/sales-force-automation.jpg", // Replace with your image path
  },
  {
    id: "dms",
    title: "Distributor Management System",
    image: "/distributor-management-system.jpg",
  },
  {
    id: "vms",
    title: "Visual Merchandising Solution",
    image: "/visual-merchandising-solution.jpg",
  },
  {
    id: "van",
    title: "Van Sales",
    image: "/van-sales.jpg", // Default active in screenshot
  },
];

export default function PlatformSolutions() {
  // Default expanded card id (Reference image me "Van Sales" active hai)
  const [activeCard, setActiveCard] = useState("van");

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* 1. TOP SECTION HEADER */}
      <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Unify Your{" "}
          <span className="text-red-600">
            Sales & Distribution Operations
          </span>{" "}
          on One Platform
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl mx-auto">
          An all-in-one platform connecting field teams, distributors, and retailers with real-time intelligence and AI-powered execution.
        </p>
      </div>

      {/* 2. HOVER EXPANDABLE CARDS GRID */}
      <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[420px] transition-all duration-500 mb-16 sm:mb-24">
        {cardsData.map((card) => {
          const isActive = activeCard === card.id;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setActiveCard(card.id)}
              onClick={() => setActiveCard(card.id)}
              className={`relative rounded-2xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer flex ${
                isActive
                  ? "md:flex-[2.5] bg-red-600 shadow-xl shadow-red-600/20"
                  : "md:flex-1 bg-[#2B2F38] hover:bg-[#343944]"
              } min-h-[300px] md:min-h-full`}
            >
              {/* Background Abstract Overlay Patterns for Closed Cards */}
              {!isActive && (
                <div className="absolute top-4 right-4 opacity-10 pointer-events-none">
                  <div className="w-16 h-16 border-2 border-white rounded-full" />
                </div>
              )}

              {/* ACTIVE CARD CONTENT (Image + Red Side Content) */}
              {isActive ? (
                <div className="flex flex-col sm:flex-row w-full h-full">
                  {/* Left Side: Real Photo Image */}
                  <div className="w-full sm:w-1/2 h-48 sm:h-full relative overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right Side: Red Content Box */}
                  <div className="w-full sm:w-1/2 bg-red-600 p-6 sm:p-8 flex flex-col justify-between text-white relative">
                    {/* Top Decorative Icon */}
                    {/* <div className="self-end opacity-20">
                      <div className="w-10 h-10 border-2 border-white rounded-lg" />
                    </div> */}

                    {/* Active Title */}
                    <div className="my-auto">
                      <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                        {card.title}
                      </h3>
                    </div>

                    {/* Read More Button */}
                    <div className="pt-4">
                      <button className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all duration-200 active:scale-95">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* INACTIVE CARD CONTENT (Dark Gray + Arrow) */
                <div className="p-6 sm:p-8 flex flex-col justify-between w-full h-full text-white">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold leading-tight max-w-[180px]">
                      {card.title}
                    </h3>
                  </div>

                  <div className="pt-6">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-slate-400 group-hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3. BOTTOM INFO & FEATURES SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Headline + Description */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
            Your Go-to Platform for{" "}
            <span className="text-red-600">
              Retail Sales & Distribution Intelligence
            </span>
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our solutions combine an intuitive user interface with powerful technology and AI to help businesses across industries improve sales execution, strengthen distribution engagement, and drive measurable revenue growth.
          </p>
        </div>

        {/* Right Feature Cards (2x2 Grid) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {/* Feature 1: Product */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-600 font-bold text-base">
              <Box className="w-5 h-5 fill-red-600 text-white" />
              <span>Product</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
              <li>100% platform customization</li>
              <li>Dedicated customer support</li>
              <li>Built with data & AI engine</li>
            </ul>
          </div>

          {/* Feature 2: Safety & Trust */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-600 font-bold text-base">
              <ShieldCheck className="w-5 h-5 fill-red-600 text-white" />
              <span>Safety & Trust</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
              <li>SOC 2 and VAPT Verified</li>
              <li>Data Compliance</li>
              <li>ISO 9001 & ISO 27001</li>
            </ul>
          </div>

          {/* Feature 3: Reach & Scale */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-600 font-bold text-base">
              <Globe className="w-5 h-5 text-red-600" />
              <span>Reach & Scale</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
              <li>200K+ Users | 7.5M+ Retailers Connected</li>
              <li>1,000+ Brands Served Across Industries</li>
              <li>Clients in 15+ Countries</li>
            </ul>
          </div>

          {/* Feature 4: Outcomes */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-600 font-bold text-base">
              <TrendingUp className="w-5 h-5 text-red-600" />
              <span>Driving Measurable Business Outcomes</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
              <li>97% Customer Satisfaction</li>
              <li>55% Sales Growth with real-time S&D visibility</li>
              <li>63% Better Market Penetration</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}