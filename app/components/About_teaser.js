"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { animate, inView } from "motion";

const AboutTeaser = () => {
    useEffect(() => {
        inView(".about-fade", () => {
            animate(".about-fade", { opacity: [0, 1], y: [30, 0] }, { duration: 1.2 });
        });
        inView(".about-image", () => {
            animate(".about-image", { scale: [1, 1.05] }, { duration: 1.5, easing: "ease-in-out" });
        });
    }, []);

    return (
        <section className="relative w-full py-20 px-6 md:px-20 bg-linear-to-br from-[#1d51a4] via-[#676767] to-[#D4AF37] text-white overflow-hidden">
            {/* Gold Glow Accents */}
            {/* <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37]/30 rounded-full blur-[120px] opacity-70 pointer-events-none z-0" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D4AF37]/30 rounded-full blur-[100px] opacity-60 pointer-events-none z-0" /> */}

            {/* Blue Glow Accents */}
            <div className="absolute top-1/2 left-[10%] w-60 h-60 bg-[#1E4E9C]/60 rounded-full blur-[80px] opacity-40 pointer-events-none z-0" />
            <div className="absolute bottom-1/3 right-[15%] w-48 h-48 bg-[#1E4E9C]/60 rounded-full blur-[90px] opacity-40 pointer-events-none z-0" />

            {/* SVG Bokeh Mist */}
            <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none z-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="grad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#1E4E9C" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#1E4E9C" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <circle cx="10%" cy="20%" r="60" fill="url(#grad)" />
                <circle cx="30%" cy="40%" r="40" fill="url(#grad)" />
                <circle cx="50%" cy="25%" r="80" fill="url(#grad)" />
                <circle cx="70%" cy="60%" r="50" fill="url(#grad)" />
                <circle cx="85%" cy="30%" r="30" fill="url(#grad)" />
                <circle cx="20%" cy="80%" r="70" fill="url(#grad)" />
                <circle cx="60%" cy="85%" r="40" fill="url(#grad)" />
            </svg>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center justify-between relative z-10">
                {/* Text Content */}
                <div className="about-fade bg-white/5 border border-[#D4AF37]/30 backdrop-blur-md rounded-xl p-8 shadow-xl space-y-6">
                    <h2 className="text-3xl md:text-4xl font-semibold text-white drop-shadow-sm">
                        Who We Are
                    </h2>
                    <p className="text-white/90 text-sm md:text-lg leading-relaxed">
                        Smart Way Consultancy is a trusted UAE-based firm specializing in business setup, visa services, IT solutions, and accounting & tax compliance. We simplify complex procedures and empower entrepreneurs, families, and businesses to succeed in the UAE.
                    </p>
                    <Link
                        href="/aboutus"
                        className="group inline-block px-6 py-3 bg-[#D4AF37] text-[#1E4E9C] font-semibold rounded-full shadow-md hover:scale-105 transition-transform duration-300"
                    >
                        Learn More About Us
                        <span className="inline-block ml-2 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-0">
                            →
                        </span>
                    </Link>
                </div>

                {/* Visual Accent */}
                <div className="about-image overflow-hidden rounded-xl shadow-xl border-4 border-[#D4AF37]/40 relative">
                    <Image
                        src="/ad-images/img3.png"
                        alt="Smart Way Team"
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                    {/* Caption Bar */}
                    <div className="absolute bottom-0 w-full bg-[#1E4E9C]/80 text-white text-center py-3 text-sm font-semibold tracking-wide">
                        Trusted Experts. Proven Results.
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutTeaser;