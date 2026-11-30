import React from "react";

const CVBanner = () => {
  const demoUrl = "https://www.pepupsales.com/landing-page-demo.php";

  return (
    <section className="mt-4 w-full overflow-hidden font-sans">
      <div className="flex w-full flex-col md:flex-row">

        {/* Left Red Banner */}
        <div className="relative flex flex-1 items-center bg-[#F40000] py-6 md:py-7">

          {/* Extend background to the left viewport edge */}
          <div className="absolute inset-y-0 right-0 -left-[100vw] bg-[#F40000]" />

          <div className="relative z-10 flex w-full max-w-[600px] ml-auto items-center justify-between gap-6 px-6 sm:px-8 lg:px-10 max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-4">

            <h3 className="mb-0 max-w-[420px] text-[16px] sm:text-[18px] font-bold leading-[1.4] text-white tracking-wide">
              See how PepUpSales can grow revenue &amp; drive business growth
            </h3>

            <a
              href={demoUrl}
              className="inline-block shrink-0 whitespace-nowrap rounded-full bg-black px-6 py-2.5 text-[13px] font-semibold text-white no-underline transition-all duration-200 hover:bg-gray-900 hover:scale-105 shadow-sm"
            >
              Get Started
            </a>

          </div>
        </div>

        {/* Right Grey Banner */}
        <div className="relative flex flex-1 items-center bg-[#5C5C5C] py-6 md:py-7">

          {/* Extend background to the right viewport edge */}
          <div className="absolute inset-y-0 -right-[100vw] left-0 bg-[#5C5C5C]" />

          <div className="relative z-10 mr-auto flex w-full max-w-[600px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-10 max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-4">

            <h3 className="mb-0 max-w-[420px] text-[16px] sm:text-[18px] font-bold leading-[1.4] text-white tracking-wide">
              Unlock the Full Potential of Your Sales &amp; Distribution Network
            </h3>

            <a
              href={demoUrl}
              className="inline-block shrink-0 whitespace-nowrap rounded-full bg-white px-6 py-2.5 text-[13px] font-semibold text-black no-underline transition-all duration-200 hover:bg-gray-100 hover:scale-105 shadow-sm"
            >
              Know More
            </a>

          </div>
        </div>

      </div>
    </section>
  );
};

export default CVBanner;