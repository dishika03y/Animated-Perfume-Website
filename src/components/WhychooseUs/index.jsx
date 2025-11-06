import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaStar } from "react-icons/fa";

// --- Counter Animation Hook ---
const useCountUp = (end, duration = 2000, inView) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = end / (duration / 16);
    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(interval);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(interval);
  }, [end, duration, inView]);
  return count;
};

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: "Happy Customers", value: 15000 },
    { label: "Fragrance Varieties", value: 120 },
    { label: "Years of Trust", value: 10 },
    { label: "Awards Won", value: 8 },
  ];

  return (
    <section
      ref={ref}
      className="w-full py-24 bg-gradient-to-b from-[#F9F3FA]/70 to-[#f8f4f8]/40 
                 dark:from-[#1b1a1b]/60 dark:to-[#0d0d0d]/80 backdrop-blur-lg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#A47EB7]/20 via-[#7E5A6F]/20 to-[#A47EB7]/10 blur-3xl"></div>

      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-2 font-poppins">
          Why Choose <span className="text-[#A47EB7]">Us</span>?
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Because your scent deserves something unforgettable.
        </p>
      </div>

      {/* --- Stats Section --- */}
      <div className="flex flex-wrap justify-center gap-8 md:gap-16 px-6 relative z-10">
        {stats.map((s, i) => {
          const count = useCountUp(s.value, 2500, inView);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative w-[230px] h-[160px] rounded-2xl 
                         backdrop-blur-md bg-white/20 dark:bg-white/10
                         border border-white/30 shadow-[0_4px_30px_rgba(0,0,0,0.1)]
                         flex flex-col justify-center items-center hover:scale-105 duration-300"
            >
              <h3 className="text-4xl font-bold text-[#7E5A6F]">
                {count.toLocaleString()}+
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mt-2 font-medium">
                {s.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

// --- Customer Reviews Marquee ---
const CustomerReviews = () => {
  const reviews1 = [
    {
      rating: 5,
      text: "Rose Blush is simply divine! It lasts all day.",
      name: "Rhea",
    },
    {
      rating: 4,
      text: "Velvet Oud feels so luxurious and rich.",
      name: "Ananya",
    },
    {
      rating: 5,
      text: "Ocean Mist gives pure freshness. Love it!",
      name: "Meera",
    },
    {
      rating: 5,
      text: "Such an elegant fragrance. Perfect for evenings.",
      name: "Aisha",
    },
  ];

  const reviews2 = [
    {
      rating: 4,
      text: "Citrus Glow is perfect for summer mornings!",
      name: "Sneha",
    },
    {
      rating: 5,
      text: "Best perfume experience ever, super classy!",
      name: "Divya",
    },
    {
      rating: 4,
      text: "Every scent feels premium and unique.",
      name: "Simran",
    },
    {
      rating: 5,
      text: "Totally worth the price, amazing packaging.",
      name: "Tanya",
    },
  ];

  const StarRow = ({ rating }) => (
    <div className="flex gap-1 justify-center mb-2">
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          className={`text-[#A47EB7] ${
            i < rating ? "opacity-100" : "opacity-30"
          }`}
        />
      ))}
    </div>
  );

  return (
    <section className="py-20 overflow-hidden relative bg-gradient-to-b from-[#F9F3FA]/60 to-[#E9D9E8]/30 dark:from-[#111]/70 dark:to-[#222]/80">
      <div className="absolute inset-0 bg-gradient-to-r from-[#A47EB7]/10 via-[#7E5A6F]/10 to-[#A47EB7]/10 blur-2xl"></div>

      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold font-poppins">
          What Our Customers <span className="text-[#A47EB7]">Say</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Real voices. Real love. Real scents.
        </p>
      </div>

      {/* --- Marquee 1 --- */}
      <div className="overflow-hidden relative z-10">
        <div className="flex whitespace-nowrap animate-marquee gap-6">
          {[...reviews1, ...reviews1].map((r, i) => (
            <div
              key={i}
              className="mx-2 px-6 py-5 min-w-[280px] max-w-[320px] rounded-2xl 
                         backdrop-blur-lg bg-gradient-to-br from-[#ffffff]/30 via-[#A47EB7]/10 to-[#7E5A6F]/20 
                         border border-white/30 shadow-lg text-center"
            >
              <StarRow rating={r.rating} />
              <p className="text-gray-800 dark:text-gray-200 text-sm mb-3 line-clamp-3">
                “{r.text}”
              </p>
              <p className="text-[#7E5A6F] font-semibold text-xs">– {r.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- Marquee 2 --- */}
      <div className="overflow-hidden mt-10 relative z-10">
        <div className="flex whitespace-nowrap animate-marquee-reverse gap-6">
          {[...reviews2, ...reviews2].map((r, i) => (
            <div
              key={i}
              className="mx-2 px-6 py-5 min-w-[280px] max-w-[320px] rounded-2xl 
                         backdrop-blur-lg bg-gradient-to-br from-[#ffffff]/30 via-[#A47EB7]/10 to-[#7E5A6F]/20 
                         border border-white/30 shadow-lg text-center"
            >
              <StarRow rating={r.rating} />
              <p className="text-gray-800 dark:text-gray-200 text-sm mb-3 line-clamp-3">
                “{r.text}”
              </p>
              <p className="text-[#7E5A6F] font-semibold text-xs">– {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Infinite Scroll Keyframes ---
const styles = `
@keyframes marquee {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
@keyframes marquee-reverse {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0%); }
}
.animate-marquee {
  animation: marquee 45s linear infinite;
}
.animate-marquee-reverse {
  animation: marquee-reverse 45s linear infinite;
}
`;

const WhyChooseUsAndReviews = () => {
  return (
    <>
      <style>{styles}</style>
      <WhyChooseUs />
      <CustomerReviews />
    </>
  );
};

export default WhyChooseUsAndReviews;
