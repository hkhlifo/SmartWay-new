"use client";

import { useEffect } from "react";
import { animate, stagger } from "motion";
import AboutTeaser from "./components/About_teaser";
import Services_teaser from "./components/Services_teaser";
import WhyChooseUs from "./components/Whychooseus";
import Testimonials from "./components/Testimonies";
import Ready from "./components/Ready";

const Hero = () => {
  useEffect(() => {
    animate(
      ".hero-fade",
      { opacity: [0, 1], y: [-30, 0] },
      { duration: 1, delay: stagger(0.2) }
    );
  }, []);

  return (
    <div>
      <section className="relative w-full h-screen overflow-hidden font-sans">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/bg-video/smart_bg.jpg"
          className="absolute inset-0 w-full h-full object-cover brightness-90"
        >
          <source src="/bg-video/smart2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 " />

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center h-full px-6 md:px-20">
          {/* Text Box */}
          <div className="hero-fade max-w-xl bg-white/10 backdrop-blur-md rounded-xl p-6 md:p-10 text-white  md:text-left shadow-lg z-20">
            <h1 className="text-3xl md:text-5xl font-bold text-center text-[#D4AF37] mb-4">
              Smart Way Consultancy
            </h1>
            <h2 className="text-xl md:text-2xl text-center font-medium mb-4 leading-relaxed">
              Building Better Future Together
            </h2>
            <p className="text-sm md:text-base text-center text-white/90 leading-relaxed">
              UAE's Trusted Partner for Business Setup, Visa Processing, IT and Accounting Solutions.
              <br />
              At Smart Way Consultancy, we provide seamless support for entrepreneurs, investors, and united families who wish to establish themselves in the UAE. From business setup to visa services, IT solutions, and accounting & tax compliance, we handle every step so you can focus on what matters — your success.
            </p>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 animate-pulse">
            {/* Circle with glow */}
            <div className="w-4 h-4 rounded-full bg-[#ffff] shadow-[0_0_10px_#D4AF37] animate-bounce" />

            {/* Text */}
            <span className="text-sm text-white font-medium tracking-wide">
              Explore More
            </span>

            {/* Arrow */}
            <svg
              className="w-5 h-5 text-[#ffff] animate-bounce"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>
      <section>
        <AboutTeaser />
      </section>
      <section>
        <Services_teaser />
      </section>
      <section>
        <WhyChooseUs />
      </section>
      <section>
        <Testimonials />
      </section>
      <section>
        <Ready />
      </section>
    </div>
  );
};

export default Hero;