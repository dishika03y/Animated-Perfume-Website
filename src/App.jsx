import React, { useContext } from "react";
import Navbar from "./components/Navbar/Navbar";
import { UpdateFollower } from "react-mouse-follower";
import Hero from "./components/Hero/Hero";
import FragnanceCollection from "./components/Fragnance Collection/index";
import WhyChooseUsSection from "./components/WhychooseUs/index.jsx";
import Footer from "./components/Footer/Footer";
import { ThemeContext } from "./context/ThemeContext";
import BestsellerPerfumeSection from "./components/Bestseller.jsx";

const App = () => {
  const { isDark } = useContext(ThemeContext);
  const mouseOptions = {
    backgroundColor: isDark ? "#fef3c7" : "#000000",
    zIndex: 9999,
    followSpeed: 1.5,
  };
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-colors duration-700 font-poppins">
      <main className="overflow-x-hidden">
        <UpdateFollower mouseOptions={mouseOptions}>
          <Navbar />
          <Hero />
          <FragnanceCollection />
          <BestsellerPerfumeSection />
          <WhyChooseUsSection />
          <Footer />
        </UpdateFollower>
      </main>
    </div>
  );
};

export default App;
