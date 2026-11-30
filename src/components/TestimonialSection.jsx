import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, ArrowUpRight } from "lucide-react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      heading: "Expanded Market Coverage",
      review:
        "We needed tools to help our sales team expand outlet coverage efficiently while automating our sales and distribution network. With PepUpSales’ routing and SFA solutions, we’ve significantly increased our coverage over a long-term partnership of nearly a decade. The platform performs reliably even in remote areas with poor connectivity.",
      name: "Vivek Gautam",
      designation: "CMO, Amrit Foods",
      caseStudyLink: "https://www.pepupsales.com/case-study/amrit-food.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/amrit-food.webp",
      alt: "amrit food",
    },
    {
      heading: "100% DMS Coverage",
      review:
        "With thousands of distributors across India, our DMS now delivers 100% coverage, giving us complete visibility and powerful data insights to drive nationwide sales. The team and product successfully handled large-scale rollouts, including SAP integration, seamlessly and without any major challenges.",
      name: "Shailesh kudu",
      designation: "Sr. Manager IT, FDC Pharma",
      caseStudyLink: "https://www.pepupsales.com/case-study/fdc.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/shailesh-kudu.webp",
      alt: "fdc",
    },
    {
      heading: "Trusted Tech Partnership",
      review:
        "I’ve seen PepUpSales evolve from a SFA system into a robust, fully integrated platform. The team has built something that covers everything from sales tracking to route optimization to influencer management to loyalty and even our server management, with continuous improvements.",
      name: "Vishal Lad",
      designation: "Sr. Manager IT, myTVS",
      caseStudyLink: "https://www.pepupsales.com/case-study/mytvs.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/my-tvs.webp",
      alt: "myTVS",
    },
    {
      heading: "End-to-End Digitisation",
      review:
        "We wanted to provide one of the best applications to our distributors and sales teams, so we partnered with PepUpSales for end-to-end solutions, including DMS and SFA with deep reporting insights. The PepUpSales team is helpful, sincere, and hardworking, always ready to provide support.",
      name: "Jigar Ravaria",
      designation: "Director, Beauty Garage",
      caseStudyLink: "https://www.pepupsales.com/case-study/beauty-grage.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/beauty-garage.webp",
      alt: "Beauty Garage",
    },
    {
      heading: "30% Higher Coverage",
      review:
        "Ease of use was our top priority, and PepUpSales delivered. We rolled it out across India seamlessly. Our sales team now moves faster, works with greater confidence, and we’ve seen a 30% increase in effective coverage.",
      name: "Mansur Saiyad",
      designation: "Head HR, Energy Beverages Pvt. Ltd. (Clear Pani)",
      caseStudyLink: "https://www.pepupsales.com/case-study/clear-pani.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/clear-pani.webp",
      alt: "Clear Pani",
    },
    {
      heading: "End-to-End Digitisation",
      review:
        "Before PepUpSales, we tried a few solutions, but none really fit the way our industry works. Either the system was too complex or the support wasn’t reliable. With PepUpSales, things finally clicked. The platform is easy to use, our team adapted quickly, and the support has been consistent.",
      name: "Gourav Jain",
      designation: "Director, Marvel Tea",
      caseStudyLink: "https://www.pepupsales.com/case-study/marvel-tea.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/marvel-tea.webp",
      alt: "Marvel Tea",
    },
    {
      heading: "Retail Execution Excellence",
      review:
        "PepUpSales provided us with a strong visual merchandising and retail execution solution. Their multi-industry experience helped bring in best practices that gave our sales and merchandising teams a clear edge in the market.",
      name: "Jyoti Sahu",
      designation: "Head Sales Development, Pernod Ricard",
      caseStudyLink: "https://www.pepupsales.com/case-study/pernod-ricard.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/parnod.webp",
      alt: "Pernod Ricard",
    },
    {
      heading: "Real-Time Sales Visibility",
      review:
        "PepUpSales has helped us bring more structure and visibility into our sales operations. Our team now tracks field activities more efficiently, and decision-making has become faster with real-time data.",
      name: "Fhirnaz Ahamed",
      designation: "Group Head IT, Rayyan",
      caseStudyLink: "https://www.pepupsales.com/case-study/rayyan.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/rayyan-fhirnaz-ahamed.webp",
      alt: "Rayyan",
    },
    {
      heading: "Greater Sales Control",
      review:
        "We were looking for a solution that could bring more clarity and control to our sales operations. With PepUpSales, we now have better visibility into field activities and improved coordination across the team.",
      name: "Jitin Ajith Kumar",
      designation: "Head of Marketing, Mohammed Fakhroo & Bros",
      caseStudyLink: "https://www.pepupsales.com/case-study/mohammed-fakhroo.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/moh-fakhro.webp",
      alt: "Mohammed Fakhroo & Bros",
    },
    {
      heading: "Channel Growth Partner",
      review:
        "PepUpSales has played a key role in strengthening our channel development through reliable service and consistent support. Our sales team now operates more efficiently with an easy-to-use field app, while we have complete visibility.",
      name: "Adwait Singh Chaudhari",
      designation: "Head Channel Development, Yokohama",
      caseStudyLink: "https://www.pepupsales.com/case-study/yokohama.php",
      image: "https://www.pepupsales.com/images/home-img/client-final/yokohama.webp",
      alt: "Yokohama",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className=" text-gray-900 py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center font-sans overflow-hidden">
      <div className="max-w-5xl w-full mx-auto relative">
        
        {/* Decorative Background Glows */}
        {/* <div className="absolute -top-24 -left-24 w-80 h-80 bg-red-200/40 rounded-full blur-3xl pointer-events-none" /> */}
        {/* <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-rose-300/30 rounded-full blur-3xl pointer-events-none" /> */}

        {/* Header Section */}
        <div className="text-center mb-12 relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-100/80 text-red-600 text-xs font-bold uppercase tracking-wider mb-3 border border-red-200/60 shadow-sm">
            Client Stories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            What{" "}
            <span className="bg-gradient-to-r from-[#E51D24] to-red-600 bg-clip-text text-transparent">
              Our Customers
            </span>{" "}
            Say
          </h2>
        </div>

        {/* Main Card with Soft Red Gradient Edge */}
        <div className="relative z-10 bg-white/80 backdrop-blur-xl border border-red-100 rounded-3xl p-6 sm:p-10 md:p-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Testimonial Text */}
              <div className="lg:col-span-8 order-2 lg:order-1 text-left">
                
                {/* Quote Icon Badge */}
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E51D24] to-red-600 flex items-center justify-center mb-5 text-white shadow-md shadow-red-500/20">
                  <Quote className="w-5 h-5 fill-white" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 tracking-tight leading-snug">
                  {current.heading}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  "{current.review}"
                </p>

                {/* Author Info & Case Study Button */}
                <div className="flex flex-wrap items-end justify-between gap-4 pt-5 border-t border-gray-100">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 leading-tight">
                      {current.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500 font-medium mt-0.5">
                      {current.designation}
                    </p>
                  </div>

                  <a
                    href={current.caseStudyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 hover:bg-[#E51D24] text-[#E51D24] hover:text-white border border-red-200/60 text-xs font-bold transition-all duration-300 group shadow-sm"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

              </div>

              {/* Right Column: Profile Image */}
              <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end">
                <div className="relative group">
                  {/* Subtle Red Ring Glow */}
                  <div className="absolute -inset-1.5  rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-500" />
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden bg-white border-2 border-red-100 shadow-xl">
                    <img
                      src={current.image}
                      alt={current.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Footer Controls: Counter + Dots + Arrows */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            
            {/* Counter */}
            <div className="text-xs font-bold text-gray-400 tracking-wider">
              <span className="text-[#E51D24] text-base font-extrabold">
                {String(currentIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {String(testimonials.length).padStart(2, "0")}
            </div>

            {/* Pagination Dots */}
            <div className="hidden sm:flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? "w-7 bg-gradient-to-r from-[#E51D24] to-red-600 shadow-sm shadow-red-500/30"
                      : "w-2 bg-gray-200 hover:bg-red-200"
                  }`}
                />
              ))}
            </div>

            {/* Nav Arrow Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous Testimonial"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#E51D24] border border-red-200 text-gray-700 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer hover:scale-105 active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Testimonial"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#E51D24] border border-red-200 text-gray-700 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer hover:scale-105 active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;