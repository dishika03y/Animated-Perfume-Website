import React, { useEffect } from "react";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

const ThemeToggle = () => {
  const { isDark, setIsDark } = useContext(ThemeContext);
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={`relative w-10 h-5 md:w-14 md:h-7 rounded-full 
      bg-light-primary/60 dark:bg-dark-secondary/60
      transition-colors duration-500 
      flex items-center 
      shadow-inner border border-[#ffffff20] overflow-hidden`}
    >
      <span
        className={`absolute w-5 h-5 rounded-full flex items-center justify-center text-sm 
        bg-light-bg dark:bg-dark-bg 
        shadow-[inset_0_0_6px_rgba(0,0,0,0.4)] 
        transform transition-transform duration-500 ease-in-out 
        ${
          isDark
            ? "translate-x-[1rem] md:translate-x-[1.9rem]"
            : "translate-x-0.8 md:translate-x-1"
        }`}
      >
        {" "}
        {isDark ? "☀️" : "🌙"}
      </span>
    </button>
  );
};

export default ThemeToggle;
