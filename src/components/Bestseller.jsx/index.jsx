import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar } from "react-icons/fa";
import Bestseller1 from "../../assets/bestseller/bestseller1.png";
import Bestseller2 from "../../assets/bestseller/bestseller2.png";
import Bestseller3 from "../../assets/bestseller/bestseller3.png";
import Bestseller4 from "../../assets/bestseller/bestseller4.png";

const perfumes = [
  {
    id: 1,
    name: "Rose Blush",
    price: "$79.99",
    description: "Soft floral notes with vanilla and jasmine undertones.",
    lovedBy: "12k+ users love this fragrance",
    bestFor: "Perfect for date nights & romantic evenings.",
    rating: 4.9,
    img: Bestseller1,
    glow: "#f4c2d7",
  },
  {
    id: 2,
    name: "Ocean Mist",
    price: "$69.99",
    description: "Refreshing aquatic scent with sea salt & citrus.",
    lovedBy: "9k+ users adore this refreshing scent",
    bestFor: "Best for daytime & casual outings.",
    rating: 4.7,
    img: Bestseller2,
    glow: "#b4d7ff",
  },
  {
    id: 3,
    name: "Velvet Oud",
    price: "$89.99",
    description: "Rich woody tones blended with sensual amber.",
    lovedBy: "15k+ users find it irresistible",
    bestFor: "Ideal for special nights & parties.",
    rating: 5.0,
    img: Bestseller3,
    glow: "#f7b0b0",
  },
  {
    id: 4,
    name: "Citrus Glow",
    price: "$74.99",
    description: "A zesty mix of orange blossom & warm amber.",
    lovedBy: "10k+ users love its brightness",
    bestFor: "Perfect for morning wear & summer vibes.",
    rating: 4.8,
    img: Bestseller4,
    glow: "#E4F4E3",
  },
];

const BestsellerPerfumeSection = () => {
  const [active, setActive] = useState(perfumes[0]);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center text-center overflow-hidden py-20">
      {/* Heading */}
      <div className="mb-10 z-20 absolute top-0">
        <h2 className=" text-4xl md:text-5xl font-bold font-poppins">
          Our Bestsellers
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Fragrances loved by thousands — choose your signature scent.
        </p>
      </div>

      {/* Perfumes Row */}
      <div className="relative flex justify-center items-end gap-2 md:gap-4 z-10 flex-wrap">
        {perfumes.map((p) => (
          <motion.div
            key={p.id}
            onMouseEnter={() => setActive(p)}
            className="relative flex flex-col items-center cursor-pointer transition-all duration-500"
            animate={{
              scale: active.id === p.id ? 1.25 : 0.9,
              y: active.id === p.id ? -10 : 0,
              zIndex: active.id === p.id ? 50 : 1,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Perfume Glow */}
            <motion.div
              className="absolute w-[160px] h-[160px] rounded-full blur-[90px] opacity-30"
              style={{ background: p.glow }}
              animate={{
                opacity: active.id === p.id ? 0.4 : 0.15,
                scale: active.id === p.id ? 1.3 : 1,
              }}
            ></motion.div>

            {/* Perfume Bottle */}
            <motion.img
              src={p.img}
              alt={p.name}
              className="object-contain h-[180px] md:h-[240px] drop-shadow-2xl relative z-10 transition-all duration-300"
              animate={{
                filter:
                  active.id === p.id ? "brightness(1.05)" : "brightness(0.9)",
              }}
            />

            {/* Perfume Label */}
            <div className="mt-3 z-30">
              <h3
                className={`text-base md:text-lg font-semibold transition-colors ${
                  active.id === p.id
                    ? "text-dark-primary dark:text-light-primary"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                {p.name}
              </h3>
              <p className="text-sm font-medium text-gray-500">{p.price}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Active Perfume Details Section */}
      <div className="absolute bottom-20 w-[90%] md:w-[80%] z-[50]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="backdrop-blur-sm bg-light-secondary/30 border border-white/10 rounded-md p-8 text-left overflow-hidden"
          >
            <h3 className="text-2xl font-bold mb-2">{active.name}</h3>
            <div className="flex items-center gap-1 text-yellow-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`${
                    i < Math.round(active.rating) ? "opacity-100" : "opacity-40"
                  }`}
                />
              ))}
            </div>
            <p className="italic text-gray-600 dark:text-gray-300 mb-2">
              {active.bestFor}
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              {active.lovedBy}
            </p>
            <p className="text-gray-500 dark:text-gray-200 mb-6">
              {active.description}
            </p>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative px-6 py-3 rounded-full font-semibold text-white tracking-wide
                         bg-gradient-to-r from-[#A47EB7] via-[#7E5A6F] to-[#A47EB7]
                         shadow-[0_4px_20px_rgba(164,126,183,0.4)]
                         overflow-hidden transition-all duration-300
                         hover:shadow-[0_0_25px_rgba(164,126,183,0.6)]
                         hover:brightness-110"
            >
              <span className="relative z-10">Shop Now</span>
              <motion.div
                className="absolute inset-0 bg-white/20 opacity-0"
                whileHover={{ opacity: 0.2 }}
              />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BestsellerPerfumeSection;
