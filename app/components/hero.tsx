"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <div className="bg-[#12091E] min-h-screen w-[98vw] text-white rounded-3xl flex flex-col pb-20 relative overflow-x-hidden">
      {/* ✅ Fixed Navbar (no animation) */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] md:w-[80%] lg:w-[65%] max-w-6xl">
        <div className="bg-white rounded-full px-6 md:px-10 py-3 md:py-4 flex items-center justify-between shadow-lg">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/aiqLogo.svg" alt="logo" width={60} height={60} />
          </div>

          {/* Nav Links (hidden on mobile) */}
          <ul className="hidden md:flex gap-4 text-black font-medium text-[16px] py-3">
            <li>
              <a
                href="#"
                className="px-4 py-2 rounded-full font-medium text-[#12091E] transition-all duration-300 hover:bg-[#f2f1f2]"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                className="px-4 py-2 rounded-full font-medium text-[#12091E] transition-all duration-300 hover:bg-[#f2f1f2]"
              >
                Careers
              </a>
            </li>

            <li>
              <a
                href="#"
                className="px-4 py-2 rounded-full font-medium text-[#12091E] transition-all duration-300 hover:bg-[#f2f1f2]"
              >
                Blog
              </a>
            </li>

          </ul>

          {/* Hamburger Icon (mobile) */}
          <div className="md:hidden flex items-center justify-center bg-black text-white w-12 h-12 rounded-full py-4">
            <div className="w-4 h-[1px] bg-white relative before:absolute before:content-[''] before:w-4 before:h-[1px] before:bg-white before:top-[-6px] after:absolute after:content-[''] after:w-4 after:h-[1px] after:bg-white after:top-[6px]" />
          </div>

          {/* Desktop Button */}
          <button className="hidden md:block bg-[#12091E] text-white px-6 py-2 rounded-full hover:opacity-80 transition">
            Contact Us
          </button>
        </div>
      </div>

      {/* ✅ Hero Section (only text animates) */}
      <div className="flex flex-col justify-center items-center text-center mt-40 md:mt-48 px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-[60px] md:text-[72px] lg:text-[88px] leading-[0.95] font-semibold max-w-[900px] tracking-tighter"
        >
          Take Center Stage in the Job Market
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
          className="text-[#ffffffb3] text-[20px] md:text-[20px] mt-6 max-w-[90%] lg:max-w-[500px] tracking-tighter leading-[1.1] font-medium"
        >
          We connect you with a curated selection of high-quality openings that
          align with your skills.
        </motion.p>
      </div>
    </div>
  );
};
