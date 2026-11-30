
import React, { useState } from "react";
import { Sparkles } from "lucide-react";

const PepUpSalesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabsData = [
    {
      id: "route",
      pillLabel: "AI Route Optimization",
      badge: "AI Route Optimization",
      headline: "Maximize Coverage.\nMinimize Travel Time.",
      description:
        "Leverage AI-powered route planning to optimize daily visits, reduce travel time, improve territory coverage, and help field teams complete more productive outlet visits.",
      statNumber: "43% Increase in",
      statText: "outlet coverage",
      image:
        "https://www.pepupsales.com/assets/images/inner-images/route-optimization.webp",
      ctaText: "Explore Solution",
      url: "https://www.pepupsales.com/route-optimization-software",
    },
    {
      id: "predictive",
      pillLabel: "AI Predictive Analysis",
      badge: "AI Predictive Analysis",
      headline: "Forecast Demand.\nMake Smarter Decisions.",
      description:
        "Turn historical sales, market trends, and field data into predictive insights that help forecast demand, identify opportunities, and drive proactive business decisions.",
      statNumber: "85% Accuracy",
      statText: "sales forecasting",
      image:
        "https://www.pepupsales.com/assets/images/inner-images/predictive-analytics.webp",
      ctaText: "Explore Solution",
      url: "https://www.pepupsales.com/ai-power-sales-force-automation",
    },
    {
      id: "order",
      pillLabel: "AI Order Taking",
      badge: "AI Order Taking",
      headline: "Capture Better Orders.\nIncrease Sales.",
      description:
        "Empower sales teams with AI-driven product recommendations and intelligent order suggestions to improve order accuracy, increase basket value, and accelerate revenue growth.",
      statNumber: "60% Faster",
      statText: "order processing",
      image:
        "https://www.pepupsales.com/assets/images/inner-images/order-taking.webp",
      ctaText: "Explore Solution",
      url: "https://www.pepupsales.com/order-management",
    },
  ];

  const currentContent = tabsData[activeTab];

  return (
    <section className="bg-[#2D313E] px-4 py-[50px] pb-[70px] font-sans sm:px-6">

      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center">

        {/* Heading */}
        <h2 className="mb-[30px] w-full text-center text-[26px] font-bold leading-[1.3] text-white sm:text-[32px] md:text-[40px]">
          Supercharge Your Retail Sales & Distribution Intelligence with{" "}
          <span className="relative inline-block text-[#E60000]">
            PepUpSales AI
            <Sparkles className="absolute -right-7 -top-2 h-7 w-7 fill-[#E60000] text-[#E60000]" />
          </span>
        </h2>

        {/* Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-[10px] sm:gap-[25px]">
          {tabsData.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`rounded-full border-0 px-5 py-3 text-xs font-medium transition-colors duration-300 sm:px-6 sm:text-[15px] ${
                activeTab === index
                  ? "bg-[#E60000] text-white shadow-[0_4px_15px_rgba(255,0,0,0.3)]"
                  : "bg-transparent text-white hover:bg-[#E60000]"
              }`}
            >
              {tab.pillLabel}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex w-full items-center justify-center">

          <div className="flex w-full items-center justify-center max-[991px]:flex-col max-[991px]:gap-5 md:max-w-[1110px]">

            {/* Image */}
            <div className="relative z-20 w-[450px] max-w-full shrink-0 max-[991px]:w-full max-[991px]:max-w-[600px]">

              <img
                src={currentContent.image}
                alt={currentContent.badge}
                className="block h-auto w-full rounded-[25px] object-cover"
              />

              {/* Floating Statistic */}
              <div className="absolute -bottom-5 -left-[30px] rounded-xl bg-white px-[18px] py-4 text-left text-[15px] leading-snug text-gray-950 shadow-[0_10px_30px_rgba(0,0,0,0.15)] max-[991px]:bottom-4 max-[991px]:left-4 max-[767px]:static max-[767px]:mt-3 max-[767px]:w-full max-[767px]:text-center">
                <strong className="font-bold">
                  {currentContent.statNumber}
                </strong>
                <br />
                {currentContent.statText}
              </div>

            </div>

            {/* White Content Card */}
            <div className="relative z-10 -ml-10 w-[700px] shrink-0 rounded-[20px] bg-white py-[50px] pl-20 pr-[50px] text-left max-[1199px]:w-[650px] max-[1199px]:pl-[65px] max-[991px]:ml-0 max-[991px]:w-full max-[991px]:max-w-[700px] max-[991px]:px-[35px] max-[991px]:py-[35px] max-[767px]:rounded-[15px] max-[767px]:px-5 max-[767px]:py-[25px]">

              <span className="mb-5 inline-block rounded-[20px] bg-[#F3F3F3] px-4 py-2 text-[13px] font-semibold text-[#222] max-[767px]:px-3 max-[767px]:py-1.5 max-[767px]:text-xs">
                {currentContent.badge}
              </span>

              <h3 className="mb-5 whitespace-pre-line text-[35px] font-bold leading-[1.2] text-[#111] max-[1199px]:text-[32px] max-[991px]:text-[34px] max-[767px]:text-[26px] max-[480px]:text-[22px]">
                {currentContent.headline}
              </h3>

              <p className="mb-[30px] text-[15px] leading-[1.6] text-[#333] max-[991px]:text-base max-[767px]:text-[15px] max-[480px]:text-sm">
                {currentContent.description}
              </p>

              <a
                href={currentContent.url}
                className="inline-block rounded-[30px] border-2 border-[#E60000] px-[25px] py-3 text-sm font-semibold text-[#E60000] no-underline transition-colors duration-300 hover:bg-[#E60000] hover:text-white hover:no-underline max-[767px]:w-full max-[767px]:text-center"
              >
                {currentContent.ctaText}
              </a>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PepUpSalesSection;
