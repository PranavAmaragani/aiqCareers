"use client";
import { motion } from "framer-motion";

export const Career = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center py-20 bg-white text-[#12091E]">
      {/* Vertical line (top) */}
      <div className="flex justify-center">
        <div className="w-[1px] h-[160px] bg-[#e2e2e2]" />
      </div>
      <div className="flex justify-center">
        <div className="w-[230px] h-[1px] bg-[#e2e2e2]" />
      </div>

      {/* ✅ Animated Text */}
      <motion.h2
        initial={{ opacity: 0, y: 60 }} // same as Hero h1
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-[36px] md:text-[54px] lg:text-[64px] max-w-[90%] md:max-w-[500px] lg:max-w-[600px] tracking-tighter leading-[0.95] font-medium text-center mt-10"
      >
        Fuel Your Passions, Power Your Future
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-[#7F7A85] text-[20px] md:text-[20px] mt-6 max-w-[250px] md:max-w-[400px] tracking-tighter font-medium leading-[1.2] text-center"
      >
        Discover why AIQ is your ultimate partner in navigating the AI job market.
      </motion.p>

      {/* Vertical line (bottom) */}
      <div className="flex justify-center mt-10">
        <div className="w-[1px] h-[100px] bg-[#e2e2e2]" />
      </div>
    </div>
  );
};
