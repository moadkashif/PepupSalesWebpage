import React from "react";

// Default brands data (agar kisi page par alag props na bheje jayein)
const DefaultBrands = [
  { name: "Expense Management", src: "/br-logo1.jpg" },
  { name: "Retail Execution", src: "/br-logo2.jpg" },
  { name: "Route Optimization", src: "/br-logo3.jpg" },
  { name: "Expense Management Alt", src: "/br-logo4.jpg" },
  { name: "Retail Execution Alt", src: "/br-logo5.webp" },
  { name: "Route Optimization Alt", src: "/brl-logo6.webp" },
];

const TrustedBrands = ({
  brands = DefaultBrands,
  title = "Trusted by 1000+",
  subtitle = "CPG Brands Across the Globe",
  buttonText = "ASK FOR DEMO",
  onButtonClick,
  showButton = true,
  className = "",
}) => {
  return (
    <section className={`mx-auto mt-4 max-w-6xl border-t border-slate-100 px-4 pt-8 sm:px-6 ${className}`}>
      {/* Dynamic Heading */}
      <h2 className="text-center text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl lg:text-4xl">
        <span className="text-red-600">{title}</span> {subtitle}
      </h2>

      {/* First Marquee - Left to Right */}
      <div className="brand-marquee mt-6">
        <div className="brand-marquee-track brand-marquee-forward">
          {[...brands, ...brands].map((brand, index) => (
            <div className="brand-marquee-item" key={`row1-${brand.name}-${index}`}>
              <img src={brand.src} alt={brand.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Second Marquee - Right to Left */}
      <div className="brand-marquee mt-3">
        <div className="brand-marquee-track brand-marquee-reverse">
          {[...brands, ...brands].map((brand, index) => (
            <div className="brand-marquee-item" key={`row2-${brand.name}-${index}`}>
              <img src={brand.src} alt={brand.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Ask for Demo Button */}
      {showButton && (
        <div className="flex justify-center w-full pt-6">
          <button
            onClick={onButtonClick}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-red-600/25 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            {buttonText}
          </button>
        </div>
      )}
    </section>
  );
};

export default TrustedBrands;