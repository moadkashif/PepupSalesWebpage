import React from "react";
import { Sparkles, Handshake, Users, Database } from "lucide-react";

const WhyPreferSection = () => {
  const cardsData = [
    {
      id: 1,
      icon: Sparkles,
      title: "AI That Drives Smarter Execution",
      description:
        "Transform everyday field data into clear, actionable direction for your teams. From real-time scheme visibility and order history to instant distributor alerts and channel partner engagement, PepUpSales helps improve productivity and drive better outcomes at every outlet, without waiting for a Monday morning report.",
      buttonText: "Read More",
      link: "/ai-power-sales-force-automation",
    },
    {
      id: 2,
      icon: Handshake,
      title: "Unified Sales & Distribution Ecosystem",
      description:
        "Switch from disconnected tools to a platform that connects field sales execution, distributor operations, retail engagement, and channel loyalty. PepUpSales creates a seamless flow of information across your entire route-to-market network, enabling better coordination and faster decision-making at every level.",
      buttonText: "Read More",
      link: "/distributor-management-system",
    },
    {
      id: 3,
      icon: Users,
      title: "Complete Visibility Across Your Market",
      description:
        "Get a single, real-time view of field activity, distributor performance, secondary sales, and channel partner engagement. With all critical data in one place, leaders can quickly identify opportunities, address gaps, and make informed decisions with confidence across every market and sales channel.",
      buttonText: "Read More",
      link: "/sales-force-automation-software-sfa-app",
    },
    {
      id: 4,
      icon: Database,
      title: "Enterprise-Ready Integrations",
      description:
        "Integrate effortlessly with Tally, Sage, SAP, BUSY, Zoho, and 20+ other accounting and business applications to streamline data exchange across your business ecosystem. PepUpSales ensures information flows seamlessly across systems, improving data accuracy and providing a unified view of sales and distribution operations.",
      buttonText: "Read More",
      link: "/integration",
    },
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Why Growing Brands Prefer{" "}
            <span className="text-[#e60000]">PepUpSales?</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed font-medium">
            PepUpSales brings together field teams, distributors, retailers, and channel partners on a single platform, helping brands improve execution, increase distribution control, and respond faster to changing market demands.
          </p>
        </div>

        {/* Fixed Height Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardsData.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className="group relative bg-[#f0f0f0] hover:bg-[#e60000] rounded-2xl p-6 flex flex-col justify-between border border-slate-200/80 hover:border-[#e60000] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_35px_-10px_rgba(230,0,0,0.35)] cursor-pointer h-[440px]"
              >
                {/* Content Container */}
                <div className="flex flex-col flex-1 overflow-hidden">
                  {/* Icon & Title Row */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-shrink-0 p-2.5 rounded-xl bg-white text-slate-900 group-hover:text-[#e60000] shadow-sm border border-slate-200/60 transition-all duration-300">
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>

                    {/* Heading: Locked to 2 Lines */}
                    <h3 className="text-slate-900 group-hover:text-white font-extrabold text-lg leading-snug line-clamp-2 transition-colors duration-300 pt-0.5">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description: Auto-Clamped inside height */}
                  <p className="text-slate-600 group-hover:text-white text-sm leading-relaxed font-normal line-clamp-[7] transition-colors duration-300">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Button */}
                <div className="pt-4 mt-auto">
                  <a
                    href={card.link}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white text-slate-900 group-hover:bg-white group-hover:text-[#e60000] font-bold text-xs tracking-wider uppercase py-3 px-4 rounded-xl border border-slate-900/80 group-hover:border-white transition-all duration-300 shadow-sm group-hover:shadow-lg"
                  >
                    <span>{card.buttonText}</span>
                    <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyPreferSection;