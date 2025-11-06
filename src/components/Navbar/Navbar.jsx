import React from "react";
import { MdMenu } from "react-icons/md";
import ThemeToggle from "../Theme/ThemeToggle";
import { UpdateFollower } from "react-mouse-follower";
import { motion } from "framer-motion";

const Navbar = () => {
  const navbarMenu = [
    { id: 1, title: "Home", link: "/" },
    { id: 2, title: "Category", link: "/category" },
    { id: 3, title: "Blog", link: "/blog" },
    { id: 4, title: "About", link: "/about" },
    { id: 5, title: "Contact", link: "/contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className=" flex fixed top-0 left-0 w-full z-[9999] backdrop-blur-md shadow-md bg-light-bg/70 dark:bg-dark-bg/70 transition-colors duration-700 justify-between items-center py-6 px-10 md:px-20 lg:px-32 xl:px-44"
      >
        {/* --------Logo section--------- */}
        <div>
          <a
            href="#"
            className="flex items-center gap-2 font-varela text-2xl font-bold"
          >
            AromaAura
          </a>
        </div>
        {/* --------Menu section--------- */}{" "}
        <ul className=" flex items-center gap-5 text-light-text dark:text-dark-text px-4 py-2 transition-colors duration-100">
          <div className=" hidden md:flex font-varela gap-4">
            {navbarMenu.map((item) => (
              <li key={item.id}>
                <UpdateFollower
                  mouseOptions={{ scale: 5, mixBlendMode: "difference" }}
                >
                  <a
                    href={item.link}
                    className="inline-block text-sm px-3 uppercase font-semibold"
                  >
                    {item.title}
                  </a>
                </UpdateFollower>
              </li>
            ))}
          </div>
        </ul>
        <div className="flex items-center gap-5">
          {/* --------Theme toggle section--------- */}
          <div>
            <ThemeToggle />
          </div>
          {/* --------Mobile hamburger section--------- */}
          <div className="md:hidden">
            <MdMenu className="text-2xl" />
          </div>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
