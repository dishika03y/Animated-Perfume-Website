import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import BlushBloomPerfume from "../../assets/branding/BlushBloomPerfume.png";
import Oceanblue from "../../assets/branding/Orchidblue.png";
import cherryred from "../../assets/branding/cherryred.png";
import { UpdateFollower } from "react-mouse-follower";
import {
  AnimatePresence,
  easeInOut,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import collection from "../../assets/branding/collection.png";

const fadeUp = (delay) => {
  return {
    hidden: {
      scale: 0.5,
      opacity: 0,
      y: 100,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: delay,
        ease: easeInOut,
      },
      exit: {
        opacity: 0,
        y: 50,
        scale: 0.5,
        transition: {
          duration: 0.2,
          ease: easeInOut,
        },
      },
    },
  };
};

const PerfumeData = [
  {
    id: 1,
    Image: BlushBloomPerfume,
    title: "Eau de Parfum",
    description:
      "A captivating fragrance that lingers with notes of jasmine, vanilla, and sandalwood. That evokes elegance and allure. Perfect for any date.",
    price: "$79.99",
    modal: "Blush Blossom",
    bgcolor: "#D37697",
  },
  {
    id: 2,
    Image: Oceanblue,
    title: "Ocean Breeze",
    description:
      "A refreshing scent with hints of sea salt, citrus, and fresh florals. That evokes a sense of tranquility and freshness. Ideal for daytime wear and casual outings.",
    price: "$69.99",
    modal: "Orchid Bliss",
    bgcolor: "#16648F",
  },
  {
    id: 3,
    Image: cherryred,
    title: "Mystic Amber",
    description:
      "An alluring fragrance featuring warm amber, exotic flowers, and rich woods. That creates an aura of mystery and sophistication. Perfect for date nights and special occasions.",
    price: "$89.99",
    modal: "Cherry Breeze",
    bgcolor: "#7B050B",
  },
];

const Hero = () => {
  const [activePerfume, setActivePerfume] = React.useState(PerfumeData[0]);
  const handleActiveData = (id) => () => {
    const selectedPerfume = PerfumeData.find((item) => item.id === id);
    setActivePerfume(selectedPerfume);
  };

  // Scroll-based diagonal floating animation
  const { scrollYProgress } = useScroll();

  // Move slightly left and down — stays visible
  const x = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.8],
    ["0%", "-55%", "-20%", "0"] // smaller horizontal shift=
  );

  const y = useTransform(
    scrollYProgress,
    [0, 0.2, 0.3, 0.6],
    ["0%", "100%", "200%", "400%"] // gentle downward move
  );

  const rotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0deg", "-5deg", "2deg"]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.3, 0.5],
    [1, 0.9, 0.6, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.1, 0.5, 0.75],
    [1, 0.8, 0.5, 0.2]
  );

  return (
    <div className=" pt-20 md:pt-40 ">
      <section className="mx-10 md:mx-20 lg:mx-32 xl:mx-44 ">
        <div className="grid gap-50 grid-cols-1 md:grid-cols-2 min-h-[700px] justify-items-center font-varela">
          {/* --------Perfume Info--------- */}
          <div className="flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px]">
            <div className="space-y-6  md:text-left text-center backdrop-blur-sm z-[100] bg-white/10 md:bg-transparent p-20 md:p-0">
              <AnimatePresence mode="wait">
                <UpdateFollower
                  mouseOptions={{
                    backgroundColor: "white",
                    zIndex: 9999,
                    followSpeed: 0.5,
                    rotate: -720,
                    mixBlendMode: "difference",
                    scale: 10,
                  }}
                >
                  <motion.h1
                    key={activePerfume.id}
                    variants={fadeUp(0.2)}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="text-3xl lg:text-6xl font-bold font-varela"
                  >
                    {activePerfume.title}
                  </motion.h1>
                </UpdateFollower>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePerfume.id}
                  variants={fadeUp(0.3)}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="text-sm leading-loose dark:text-white/80 text-secondaryText"
                >
                  {activePerfume.description}
                </motion.p>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <UpdateFollower
                  mouseOptions={{
                    scale: 5,
                    backgroundColor: activePerfume.bgcolor,
                    rotate: -720,
                    followSpeed: 0.5,
                    backgroundElement: (
                      <div>
                        <img
                          src={activePerfume.Image}
                          alt=""
                          className="w-30"
                        />
                      </div>
                    ),
                  }}
                >
                  <motion.button
                    key={activePerfume.id}
                    variants={fadeUp(0.3)}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    style={{ backgroundColor: activePerfume.bgcolor }}
                    className="px-4 py-2 font-normal rounded-sm"
                  >
                    Buy and Try
                  </motion.button>
                </UpdateFollower>
              </AnimatePresence>

              {/* -----------perfume list seperator--------- */}
              <div className="flex items-center justify-center md:justify-start gap-4 !mt-24 ">
                <div
                  style={{ backgroundColor: activePerfume.bgcolor }}
                  className="w-40 h-[1px]"
                />
                <p className="uppercase text-sm">Top picks for you </p>
                <div
                  style={{ backgroundColor: activePerfume.bgcolor }}
                  className="w-40 h-[1px]"
                />
              </div>

              {/* -----------perfume list switcher--------- */}
              <div className="flex gap-12 ">
                {PerfumeData.map((item) => (
                  <UpdateFollower
                    key={item.id}
                    mouseOptions={{
                      scale: 5,
                      backgroundColor: item.bgcolor,
                      text: "view product",
                      textFontSize: "2px",
                      textColor: "#fff",
                      textFontFamily: "cursive",
                    }}
                  >
                    <div
                      onClick={handleActiveData(item.id)}
                      className="grid grid-cols-2 place-items-center gap-20 cursor-pointer"
                    >
                      <div className="w-[90px] h-[50px] flex justify-center overflow-hidden mx-auto">
                        <img
                          src={item.Image}
                          alt={item.title}
                          className="object-contain w-full h-full scale-110"
                        />
                      </div>
                      <div className="space-y-2">
                        <p className="text-base font-bold">{item.price}</p>
                        <p className="text-xs font-normal text-nowrap">
                          {item.modal}
                        </p>
                      </div>
                    </div>
                  </UpdateFollower>
                ))}
              </div>
            </div>
          </div>

          {/* --------hero image--------*/}
          <div className="w-[150px] md:w-[400px] xl:w-[550px] flex flex-col justify-end items-center">
            <AnimatePresence mode="wait">
              {/* --- Hero bottle (fades out) --- */}
              <motion.img
                key={activePerfume.id}
                style={{ y, x, rotate, opacity, scale }}
                initial={{ opacity: 0, scale: 0.9, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 30, damping: 20 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                src={activePerfume.Image}
                className="object-contain w-[350px] md:w-full h-[700px] md:h-[550px] scale-110 absolute"
                alt="perfume img"
              />
            </AnimatePresence>
          </div>

          {/*--------whatsapp icon--------*/}
          <div>
            <a href="">
              <FaWhatsapp className="text-3xl fixed bottom-10 right-10 hover:text-green-500 hover:rotate-[360deg] duration-500 z-[99999] mix-blend-difference" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
