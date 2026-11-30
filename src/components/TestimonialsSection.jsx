import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const testimonialsData = [
  {
    id: 1,
    title: "Expanded Market Coverage",
    quote:
      "We needed tools to help our sales team expand outlet coverage efficiently while automating our sales and distribution network. With PepUpSales’ routing and SFA solutions, we’ve significantly increased our coverage over a long-term partnership of nearly a decade.",
    author: "Vivek Gautam",
    role: "CMO, Amrit Foods",
    caseStudyLink: "/case-study/amrit-foods",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    title: "Real-time Field Operations Control",
    quote:
      "PepUpSales transformed our field force tracking and order execution. The real-time visibility into distributor performance and rep activities has eliminated blind spots across our supply chain, driving a 30% surge in daily productive calls.",
    author: "Rajesh Sharma",
    role: "VP Sales, FMCG Enterprise",
    caseStudyLink: "/case-study/fmcg-enterprise",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
  },
];

const CompactTestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className="w-full bg-slate-50 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Compact Heading */}
        <div className="text-center mb-8">
          <span className="text-[#e60000] text-xs font-bold uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full border border-red-100">
            Client Stories
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            What <span className="text-[#e60000]">Our Customers</span> Say
          </h2>
        </div>

        {/* Ultra Modern Glass Container */}
        <div className="relative bg-white/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow duration-300">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col md:flex-row items-center gap-6 md:gap-8"
            >
              {/* Left Profile Image (Compact Badge Look) */}
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden ring-4 ring-slate-100 shadow-inner">
                  <img
                    src={current.image}
                    alt={current.author}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[#e60000] text-white p-1.5 rounded-lg shadow-sm">
                  <Quote className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Right Content Area */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-lg font-bold text-[#e60000] mb-2">
                  {current.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal mb-4 italic">
                  "{current.quote}"
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">
                      {current.author}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500">
                      {current.role}
                    </p>
                  </div>

                  <a
                    href={current.caseStudyLink}
                    className="inline-flex items-center justify-center gap-1 text-xs font-bold text-[#e60000] hover:text-red-700 hover:underline underline-offset-4 transition-all"
                  >
                    <span>Read Case Study</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Floating Navigation Buttons */}
          <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100/60">
            <button
              onClick={handlePrev}
              className="p-2 rounded-lg bg-slate-100 hover:bg-[#e60000] text-slate-600 hover:text-white transition-colors duration-200 cursor-pointer"
              aria-label="Previous"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-lg bg-slate-100 hover:bg-[#e60000] text-slate-600 hover:text-white transition-colors duration-200 cursor-pointer"
              aria-label="Next"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompactTestimonialsSection;