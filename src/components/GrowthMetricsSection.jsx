import React from "react";

const GrowthMetricsSection = () => {
  const metricsData = [
    { value: "15", label: "Countries" },
    { value: "7.5M", label: "Outlets" },
    { value: "200K", label: "Users" },
    { value: "80K", label: "Distributors" },
    { value: "1000", label: "Brands" },
    { value: "$25Bn", label: "Annual GMV" },
  ];

  return (
    <section className="w-full bg-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          What Growth Looks Like with{" "}
          <span className="text-[#e60000] block sm:inline">
            PepUpSales Software
          </span>
        </h2>

        {/* Subtitle with Bullet Dividers */}
        <p className="mt-4 text-xs sm:text-sm md:text-base font-semibold text-slate-900 tracking-wide">
          Delivering Impact <span className="mx-1">•</span> Powering Sales{" "}
          <span className="mx-1">•</span> Expanding Reach
        </p>

        {/* Gray Container for Stats */}
        <div className="mt-10 sm:mt-12 bg-[#e9ecef]/80 rounded-3xl py-8 px-4 sm:px-8 lg:px-12 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center">
            {metricsData.map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* Number with Red Superscript Plus */}
                <div className="relative inline-flex items-start">
                  <span className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-none">
                    {item.value}
                  </span>
                  <span className="text-[#e60000] text-lg sm:text-xl lg:text-2xl font-bold leading-none ml-0.5 -mt-0.5">
                    +
                  </span>
                </div>

                {/* Metric Label */}
                <span className="mt-2 text-xs sm:text-sm font-semibold text-slate-800 tracking-wide">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthMetricsSection;