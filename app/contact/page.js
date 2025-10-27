import React from "react";
import Link from "next/link";
import Image from "next/image";

const Contact = () => {
  return (
    <section className="relative w-full min-h-screen text-white font-[Montserrat] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/contact-bg.png"
        alt="Gold Shimmer Background"
        fill
        priority
        className="object-cover object-center brightness-[0.4] z-0"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-[#1E4E9C]/70 via-[#2B2B2B]/80 to-[#0F0F0F]/80 z-0" />

      {/* Floating SVG shimmer */}
      <svg className="absolute top-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none z-0" viewBox="0 0 200 200">
        <path
          fill="#D4AF37"
          d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9..."
          transform="translate(100 100)"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6 md:px-20 py-32 space-y-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] leading-snug">
          Need Any of These Services?
        </h1>
        <p className="text-white/90 text-lg md:text-xl">
          Let our professionals handle the details while you focus on growing your business.
        </p>

        {/* Contact Info */}
        <div className="space-y-4 text-white/80 text-lg md:text-xl font-medium">
          <p>
            📞{" "}
            <a href="tel:+971585678938" className="text-white hover:text-[#D4AF37] transition duration-300">
              +971 585678938
            </a>
          </p>
          <p>
            📧{" "}
            <a href="mailto:info@smartwayae.com" className="text-white hover:text-[#D4AF37] transition duration-300">
              info@smartwayae.com
            </a>
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
          <Link
            href="https://wa.me/971585678938"
            target="_blank"
            className="px-8 py-3 bg-[#D4AF37] text-[#2B2B2B] font-semibold rounded-full shadow-md hover:scale-105 hover:bg-[#d4af37]/90 transition-transform duration-300"
          >
            Contact Us on WhatsApp
          </Link>
          <Link
            href="/services"
            className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white hover:text-[#1E4E9C] transition duration-300"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;