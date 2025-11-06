import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="relative bg-gradient-to-b from-[#F9F3FA]/70 to-[#E9D9E8]/40 
                        dark:from-[#111]/60 dark:to-[#1b1a1b]/80 backdrop-blur-xl pt-16 pb-8 overflow-hidden"
    >
      {/* Blurred Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#A47EB7]/15 via-[#7E5A6F]/10 to-[#A47EB7]/15 blur-2xl"></div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 text-center md:text-left">
        {/* --- Brand --- */}
        <div>
          <h2 className="text-3xl font-bold font-poppins text-[#A47EB7] mb-3">
            Scentora
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
            Discover the essence of elegance — fragrances crafted to leave an
            unforgettable impression.
          </p>
        </div>

        {/* --- Quick Links --- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#7E5A6F]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
            <li>
              <a
                href="#hero"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#fragrances"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Fragrances
              </a>
            </li>
            <li>
              <a
                href="#bestsellers"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Bestsellers
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Reviews
              </a>
            </li>
          </ul>
        </div>

        {/* --- Support --- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#7E5A6F]">Support</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
            <li>
              <a
                href="#"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                FAQs
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Shipping Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Return Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#A47EB7] transition-colors duration-200"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* --- Newsletter --- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#7E5A6F]">
            Stay Updated
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
            Join our newsletter for exclusive offers & scent stories.
          </p>
          <div className="flex items-center bg-white/30 dark:bg-white/10 border border-white/30 rounded-full overflow-hidden backdrop-blur-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 text-sm bg-transparent outline-none text-gray-700 dark:text-gray-200 placeholder-gray-400"
            />
            <button className="px-4 py-2 bg-[#A47EB7] text-white text-sm font-semibold hover:bg-[#7E5A6F] transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="relative z-10 max-w-7xl mx-auto mt-12 border-t border-white/20"></div>

      {/* Bottom Row */}
      <div className="relative z-10 mt-6 max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Scentora. All rights reserved.</p>
        <div className="flex gap-5 mt-4 md:mt-0 text-[#7E5A6F]">
          <a
            href="#"
            className="hover:text-[#A47EB7] transition-colors duration-200"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href="#"
            className="hover:text-[#A47EB7] transition-colors duration-200"
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="#"
            className="hover:text-[#A47EB7] transition-colors duration-200"
          >
            <FaTwitter size={18} />
          </a>
          <a
            href="mailto:info@scentora.com"
            className="hover:text-[#A47EB7] transition-colors duration-200"
          >
            <FaEnvelope size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
