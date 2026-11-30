import React from "react";

const resultsData = [
  {
    id: 1,
    percentage: "76%",
    label: "Increase in Market Penetration",
    brandName: "CLEAR PANI",
    link: "#",
  },
  {
    id: 2,
    percentage: "72%",
    label: "Boost in Brand Visibility",
    brandName: "PERNOD RICARD",
    link: "#",
  },
  {
    id: 3,
    percentage: "68%",
    label: "Improvement in Secondary Sales Visibility",
    brandName: "MY TVS",
    link: "#",
  },
];

const MeasurableResults = () => {
  return (
    <section className="bg-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Guaranteed 2 Lines) */}
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            <span className="block">Measurable Results Brands Achieve With</span>
            <span className="text-[#e60000] block mt-1 sm:mt-2">PepUpSales</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg font-normal">
            Real business outcomes from brands transforming sales and distribution execution with PepUpSales.
          </p>
        </div>

        {/* Results Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {resultsData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-100 p-8 sm:p-10 flex flex-col justify-between text-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] transition-shadow duration-300 min-h-[260px]"
            >
              {/* Top Content: Percentage & Label */}
              <div className="flex flex-col items-center justify-center flex-grow mb-6">
                <span className="text-5xl sm:text-6xl font-black text-[#e60000] tracking-tight mb-3">
                  {item.percentage}
                </span>
                <p className="text-slate-800 text-sm sm:text-base font-medium leading-snug max-w-[240px]">
                  {item.label}
                </p>
              </div>

              {/* Bottom Content: Divider & Brand Name Link */}
              <div>
                <hr className="border-slate-100 mb-5" />
                <a
                  href={item.link}
                  className="inline-flex items-center justify-center gap-1.5 text-slate-900 hover:text-[#e60000] font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  <span>{item.brandName}</span>
                  {/* Top-Right Red Arrow Icon */}
                  <svg
                    className="w-3.5 h-3.5 text-[#e60000]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MeasurableResults;