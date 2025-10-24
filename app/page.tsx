"use client";
import React from "react";
import Image from "next/image";
import { Hero } from "./components/hero";
import { Section } from "./components/Section";
import { JobsSection } from "./components/JobsSection";
import { Career } from "./components/Career";
import { Benefits } from "./components/Benefits";
import { Footer } from "./components/Footer";


export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <Hero />
      <Section />
      <JobsSection />
      <Career/>
      <Benefits/>
      <Footer/>
    </main>
  );
}
