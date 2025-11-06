import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BlushBloomPerfume from "../../assets/branding/BlushBloomPerfume.png";
import Oceanblue from "../../assets/branding/Orchidblue.png";
import CherryRed from "../../assets/branding/cherryred.png";
import collection from "../../assets/branding/collection.png";

const FragnanceCollection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Bottle Y-axis scroll movement (moves slightly down)
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);

  // Crossfade opacity for 3 perfumes (as scroll progresses)
  const opacity1 = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.35, 0.5, 0.65], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);

  // Optional: background color transition
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.4, 0.7, 1],
    ["#D37697", "#16648F", "#7B050B", "#000000"]
  );

  const categories = ["Fruity", "Floral", "Woody", "Fresh", "Sweet", "Amber"];

  return (
    <section
      ref={ref}
      style={{ backgroundColor: bgColor }}
      className="relative h-[250vh] overflow-hidden"
    >
      {/* -------------- Hero text section -------------- */}
      <div className="flex flex-col justify-center items-center text-center min-h-screen text-light-text dark:text-dark-text ">
        <div className="bg-dark-secondary/40 border-dark-secondary border-[2px] backdrop-blur-md w-[80%] p-52 rounded-2xl shadow-lg flex flex-col justify-end">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Discover Our Collection
          </h1>
          <p className="text-base md:text-lg">Scroll down to see</p>
        </div>
      </div>
      <div className="text-center mt-20 font-varela">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-wide text-dark-secondary/95 dark:text-light-secondary drop-shadow-md">
          What's your Fragrance?
        </h2>
        <p className="mt-3 text-sm md:text-base text-secondaryText dark:text-white/70">
          Discover the scent that defines your essence.
        </p>
      </div>

      {/* -------------- Sticky bottle morph section -------------- */}
      <div className="sticky flex justify-center  ">
        {/* 3rd perfume */}
        <motion.img
          src={collection}
          alt="Cherry Red"
          className="absolute w-[250px] md:w-[400px]"
          style={{ y, opacity: opacity3 }}
        />
      </div>

      {/* -------------- Fragrance category grid -------------- */}
      <motion.div
        className="absolute top-[180vh] left-0 w-full px-10 pb-20"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-semibold text-center mb-10">
          Explore by Fragrance Type
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <motion.div
              key={cat}
              whileHover={{ scale: 1.05 }}
              className="bg-light-secondary/50 backdrop-blur-md p-6 rounded-xl text-center"
            >
              <h3 className="text-xl font-medium">{cat}</h3>
              <p className="text-sm text-white/60 mt-2">
                Explore our {cat} signature scents.
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default FragnanceCollection;
