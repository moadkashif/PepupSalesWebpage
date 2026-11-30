
import React, { useEffect, useRef, useState } from "react";

const GrowthSection = () => {
  const [startAnimation, setStartAnimation] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { target: 15, suffix: "+", label: "Countries", display: "15" },
    { target: 7.5, suffix: "M+", label: "Outlets", display: "7.5M" },
    { target: 200, suffix: "K+", label: "Users", display: "200K" },
    { target: 80, suffix: "K+", label: "Distributors", display: "80K" },
    { target: 1000, suffix: "+", label: "Brands", display: "1000" },
    { target: 25, suffix: "Bn+", label: "Annual GMV", display: "$25" },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto mt-16 w-full max-w-[1200px] pb-0 text-center max-[768px]:mt-[50px]"
    >
      {/* Heading */}
      <h2 className="mb-[15px] text-[30px] font-bold leading-[1.3] text-gray-900 sm:text-[36px] md:text-[40px]">
        What Growth Looks Like with{" "}
        <span className="text-[#E60000]">
          PepUpSales Software
        </span>
      </h2>

      {/* Subheading */}
      <p className="mb-8 pb-2 text-base font-semibold text-gray-700">
        Delivering Impact • Powering Sales • Expanding Reach
      </p>

      {/* Statistics Box */}
      <div className="rounded-[25px] bg-[#E9E9E9] p-5">
        <div className="flex flex-wrap items-center justify-between gap-5 max-[768px]:justify-center max-[768px]:gap-y-[35px]">
          {stats.map((stat, index) => {
            const progress = startAnimation ? 1 : 0;
            const [unused] = [null];

            return (
              <StatItem
                key={stat.label}
                stat={stat}
                animate={progress === 1}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

const StatItem = ({ stat, animate }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;

    let frame;
    const start = performance.now();
    const duration = 700;

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(stat.target * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [animate, stat.target]);

  const value =
    stat.target % 1 !== 0
      ? count.toFixed(1)
      : Math.floor(count).toLocaleString("en-US");

  const isGMV = stat.label === "Annual GMV";

  return (
    <div className="min-w-[130px] flex-1 max-[768px]:min-w-[calc(33.333%-24px)] max-[480px]:min-w-[calc(50%-18px)]">
      <div
        className={`relative flex items-center justify-center text-[40px] font-bold leading-tight text-black max-[768px]:text-[26px] ${
          isGMV ? "gap-0" : ""
        }`}
      >
        {isGMV && <span>$</span>}

        <span>
          {value}
          {stat.suffix.includes("M") && "M"}
          {stat.suffix.includes("K") && "K"}
        </span>

        <span className="relative -top-3 ml-0.5 text-2xl font-bold text-[#D90000] max-[768px]:-top-2 max-[768px]:text-lg">
          +
        </span>
      </div>

      <div className="mt-1 text-lg text-[#222] max-[768px]:text-[15px]">
        {stat.label}
      </div>
    </div>
  );
};

export default GrowthSection;
