"use client";
import React from "react";
import { motion } from "framer-motion";

const jobs = [
  {
    company: "Squash",
    date: "June 28, 2024",
    title: "Data Scientist",
    location: "US San Francisco, CA",
    level: "Middle",
    type: "Full-Time",
    mode: "Remote",
  },
  {
    company: "Accurex",
    date: "June 28, 2024",
    title: "Computer Vision Engineer",
    location: "US New York, NY",
    level: "Senior",
    type: "Part-Time",
    mode: "Remote",
  },
  {
    company: "Tactix",
    date: "June 28, 2024",
    title: "Research Scientist",
    location: "CA Ottawa, Ontario",
    level: "Entry",
    type: "Full-Time",
    mode: "Onsite",
  },
  {
    company: "Forge",
    date: "June 28, 2024",
    title: "Robotics Engineer",
    location: "US Phoenix, AZ",
    level: "Middle",
    type: "Full-Time",
    mode: "Remote",
  },
  {
    company: "Cipherly",
    date: "June 28, 2024",
    title: "AI Ethics Specialist",
    location: "GB London",
    level: "Senior",
    type: "Part-Time",
    mode: "Onsite",
  },
  {
    company: "Choice",
    date: "June 28, 2024",
    title: "AI Product Manager",
    location: "IE Dublin",
    level: "Middle",
    type: "Full-Time",
    mode: "Remote",
  },
  {
    company: "NeuraFlow",
    date: "June 28, 2024",
    title: "Machine Learning Engineer",
    location: "US Seattle, WA",
    level: "Senior",
    type: "Full-Time",
    mode: "Hybrid",
  },
  {
    company: "Visium",
    date: "June 28, 2024",
    title: "Data Analyst",
    location: "CA Toronto, ON",
    level: "Entry",
    type: "Full-Time",
    mode: "Remote",
  },
  {
    company: "Cognify",
    date: "June 28, 2024",
    title: "AI Research Intern",
    location: "IN Bangalore",
    level: "Intern",
    type: "Internship",
    mode: "Onsite",
  },
];

export const JobsSection = () => {
  return (
    <div className="py-16 flex flex-col items-center bg-white">
      {/* Job Cards Grid */}
      <motion.div 
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[96%]">
        {jobs.map((job, i) => (
          <motion.div
            key={i}
            className="rounded-3xl px-5 py-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer bg-[#F7F7F7]"
          >
            <div className="flex justify-between items-start mb-4 text-gray-500 text-[16px] font-medium">
              <span>{job.company}</span>
              <span>{job.date}</span>
            </div>

            <h3 className="text-[28px] font-semibold text-[#12091E] mb-4 tracking-tighter">
              {job.title}
            </h3>

            <div className="flex flex-wrap gap-2 text-[14px]">
              <span className="rounded-full px-3 py-2 bg-white">{job.location}</span>
              <span className="rounded-full px-3 py-2 bg-white">{job.level}</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-3 text-[14px]">
              <span className="rounded-full px-3 py-2 bg-white">{job.type}</span>
              <span className="rounded-full px-3 py-2 bg-white">{job.mode}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
