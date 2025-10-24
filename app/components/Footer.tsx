"use client";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="bg-[#12091E] text-white pt-16 pb-8 rounded-t-3xl w-full mt-40">
      {/* Top Section */}
      <div className="flex flex-col items-center text-center space-y-8 py-6">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <Image src="/whiteLogo.svg" alt="logo" height={80} width={80} />
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-10 text-[16px] font-medium">
          <a href="#" className="hover:opacity-80 transition">
            About
          </a>
          <a href="#" className="hover:opacity-80 transition">
            Careers
          </a>
          <a href="#" className="hover:opacity-80 transition">
            Blog
          </a>
          <a href="#" className="hover:opacity-80 transition">
            Contact Us
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-6">
          <a href="#" className="hover:opacity-100 transition">
            <Image
              src="/linkedin.svg"
              alt="LinkedIn"
              width={20}
              height={20}
              className="opacity-30 hover:opacity-100"
            />
          </a>
          <a href="#" className="hover:opacity-80 transition">
            <Image
              src="/X.svg"
              alt="X (Twitter)"
              width={20}
              height={20}
              className="opacity-30 hover:opacity-100"
            />
          </a>
          <a href="#" className="hover:white transition">
            <Image
              src="/facebook.svg"
              alt="Facebook"
              width={20}
              height={20}
              className="opacity-30 hover:opacity-100"
            />
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#2A1E39] my-8 w-full mx-auto"></div>

      {/* Bottom Text */}
      <div className="text-center text-[#ffffff80] text-[16px] font-medium leading-relaxed">
        © 2024, All Rights Reserved
        <br />
        <a href="#" className="hover:text-white transition">
          Licenses
        </a>
      </div>
    </footer>
  );
};
