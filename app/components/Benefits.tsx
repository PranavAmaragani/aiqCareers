"use client";
import Image from "next/image";
import { motion } from "framer-motion";

// Animation variants (for clean stagger control)
const containerVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const Benefits = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-white py-10">
      {/* Main Container */}
      <div className="flex flex-col lg:flex-row w-[90%] max-w-[1300px] items-start lg:items-center gap-10 lg:gap-20">

        {/* ✅ Image Section (no animation) */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start order-2 lg:order-1 mt-8 lg:mt-0">
          <div className="relative w-full h-[500px] sm:h-[500px] md:h-[600px] lg:h-[650px] rounded-3xl overflow-hidden">
            <Image
              src="/group.webp"
              alt="Team working"
              fill
              className="object-cover rounded-3xl"
            />
          </div>
        </div>

        {/* ✅ Animated Text Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full lg:w-1/2 flex flex-col gap-8 lg:gap-10 order-1 lg:order-2"
        >
          {/* Feature 1 */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <div className="text-[#12091E] mb-2">
              <Image src="/star.svg" alt="star" width={40} height={40} />
            </div>
            <div>
              <h3 className="text-[20px] sm:text-[22px] lg:text-[28px] font-semibold text-[#12091E] mb-1">
                Hidden Job Gems
              </h3>
              <p className="text-gray-500 text-[14px] sm:text-[15px] lg:text-[16px] max-w-[450px] leading-[1.5] font-medium">
                Go beyond traditional job boards. We leverage our network to unlock exclusive AI job openings that may not be advertised.
              </p>
            </div>
          </motion.div>

          {/* Feature 2 */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <div className="text-[#12091E] mb-2">
              <Image src="/threePeople.svg" alt="network" width={40} height={40} />
            </div>
            <div>
              <h3 className="text-[20px] sm:text-[22px] lg:text-[28px] font-semibold text-[#12091E] mb-1">
                Network with Industry Leaders
              </h3>
              <p className="text-gray-500 text-[14px] sm:text-[15px] lg:text-[16px] max-w-[450px] leading-[1.5] font-medium">
                Gain access to exclusive networking events and connect with industry experts, giving you a competitive edge in the market.
              </p>
            </div>
          </motion.div>

          {/* Feature 3 */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <div className="text-[#12091E] mb-2">
              <Image src="/rocket.svg" alt="rocket" width={40} height={40} />
            </div>
            <div>
              <h3 className="text-[20px] sm:text-[22px] lg:text-[28px] font-semibold text-[#12091E] mb-1">
                Land Your Dream Job Faster
              </h3>
              <p className="text-gray-500 text-[14px] sm:text-[15px] lg:text-[16px] max-w-[450px] leading-[1.5] font-medium">
                Our system cuts through the noise, saving you time and frustration by focusing on the most promising job opportunities.
              </p>
            </div>
          </motion.div>

          {/* Feature 4 */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <div className="text-[#12091E] mb-2">
              <Image src="/flag.svg" alt="flag" width={40} height={40} />
            </div>
            <div>
              <h3 className="text-[20px] sm:text-[22px] lg:text-[28px] font-semibold text-[#12091E] mb-1">
                Competitive Salary Insights
              </h3>
              <p className="text-gray-500 text-[14px] sm:text-[15px] lg:text-[16px] max-w-[450px] leading-[1.5] font-medium">
                Get access to data-driven insights on salary ranges for different AI positions, ensuring you negotiate fair compensation for you.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ✅ Bottom CTA */}
      <div className="flex flex-col gap-10 mt-14 justify-center items-center">
        <div className="h-16 w-px bg-[#e2e2e2]" />
        <button className="bg-black text-white rounded-full py-3 px-8 text-[15px] sm:text-[16px] font-medium hover:opacity-90 transition">
          Contact Us
        </button>
      </div>
    </section>
  );
};
