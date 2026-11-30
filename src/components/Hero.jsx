import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/pagination";
import TrustedBrands from "./TrustedBrands";

const slides = [
  {
    badge: "Visual Merchandising",
    title: "Sales Beautifully Re-imagined with Best Visual Merchandising Solution",
    description: "Transform your retail footprint with AI-driven visual auditing and actionable real-time insights.",
    image: "/hero-img1.webp",
  },
  {
    badge: "AI Automation",
    title: "Boost Retail Execution With AI Powered Sales Automation",
    description: "Empower your field team with optimized routes, automated order booking, and smart forecasting.",
    image: "/hero-img2.webp",
  },
  {
    badge: "Field Operations",
    title: "Manage Field Force And Distribution More Efficiently",
    description: "Streamline expense management, track team movement, and drive zero-leakage operations.",
    image: "/hero-img3.webp",
  },
];



export default function Hero() {
  return (
    <section className="relative bg-white pt-12 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-72 w-[min(90vw,900px)] -translate-x-1/2 rounded-full bg-red-50/40 blur-3xl sm:h-96" />

      {/* Hero Carousel */}
      <Swiper
        modules={[Autoplay, Pagination]}
        effect="slide"
        speed={800}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        loop={true}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16"
      >
        {slides.map((slide, index) => {
          const words = slide.title.split(" ");
          const firstWord = words[0];
          const remainingText = words.slice(1).join(" ");

          return (
            <SwiperSlide key={index}>
              <div className="flex flex-col lg:grid lg:grid-cols-12 items-center gap-6 sm:gap-10 py-6 lg:py-6">
                
                {/* 1. IMAGE (Mobile Upar, Desktop Right) */}
                <div className="order-1 lg:order-2 lg:col-span-5 flex w-full justify-center items-center">
                  <div className="relative flex h-[240px] xs:h-[280px] sm:h-[380px] lg:h-[420px] w-full max-w-[500px] items-center justify-center">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* 2. TEXT & CTA (Mobile Center, Desktop Left) */}
                <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center sm:items-start text-center sm:text-left space-y-4 sm:space-y-6 w-full">
                  
                  {/* Badge: Mobile par Hidden (`hidden sm:inline-flex`) */}
                  <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
                    {slide.badge}
                  </div>

                  {/* Heading */}
                  <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.25] max-w-2xl">
                    <span className="text-red-600">
                      {firstWord}
                    </span>{" "}
                    {remainingText}
                  </h1>

                  {/* Description */}
                  <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                    {slide.description}
                  </p>

                  {/* Red Pill Button: Mobile Center Aligned */}
                  <div className="flex justify-center sm:justify-start w-full pt-2">
                    <button className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-red-600/25 transition-all duration-200 active:scale-95">
                      Read More
                    </button>
                  </div>

                </div>

              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Brands Section */}
   

{/* Bottom Brands Section */}

<TrustedBrands/>


    </section>
  );
}