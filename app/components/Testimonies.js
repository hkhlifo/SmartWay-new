"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";

const testimonials = [
    {
        name: "Ayesha Khan",
        role: "Founder, Dubai Wellness Co.",
        quote:
            "Smart Way made our business setup effortless. Their team truly understands UAE regulations and delivers with speed and precision.",
    },
    {
        name: "Ravi Menon",
        role: "Managing Director, TechBridge UAE",
        quote:
            "From visa processing to IT solutions, Smart Way has been our go-to partner. Professional, reliable, and always ahead of the curve.",
    },
    {
        name: "Fatima Al Noor",
        role: "CEO, Al Noor Holdings",
        quote:
            "Their end-to-end support gave us peace of mind. We could focus on growth while Smart Way handled the rest.",
    },
];

const Testimonials = () => {
    useEffect(() => {
        document.querySelectorAll(".bubble").forEach((el, i) => {
            inView(el, () => {
                animate(
                    el,
                    { opacity: [0, 1], y: [60, 0], scale: [0.95, 1] },
                    { duration: 0.8, delay: i * 0.2 }
                );
            });
        });
    }, []);

    return (
        <section className="w-full bg-linear-to-br from-[#0F254F] via-[#1E3A7C] to-[#1E4E9C] py-22 px-6 md:px-20 text-white font-[Montserrat] relative overflow-hidden">

            {/* Bg Designs */}
            <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="grad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <circle cx="20%" cy="30%" r="60" fill="url(#grad)" />
                <circle cx="80%" cy="20%" r="40" fill="url(#grad)" />
                <circle cx="50%" cy="70%" r="80" fill="url(#grad)" />
                <circle cx="10%" cy="80%" r="50" fill="url(#grad)" />
            </svg>

            {/* Gold Glow Accents */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-[#D4AF37]/20 rounded-full blur-2xl opacity-70 pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#D4AF37]/20 rounded-full blur-3xl opacity-70 pointer-events-none" />

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-20 tracking-tight z-10 relative">
                What Our Clients Say
            </h2>

            {/* Gold Thread */}
            <div className="absolute top-40 left-1/2 transform -translate-x-1/2 h-[calc(100%-10rem)] w-[2px] bg-[#D4AF37]/40 z-0" />

            {/* Speech Bubbles */}
            <div className="space-y-16 max-w-3xl mx-auto relative z-10">
                {testimonials.map((t, i) => (
                    <div
                        key={i}
                        className={`bubble relative bg-white/10 border border-[#D4AF37]/30 backdrop-blur-md rounded-xl p-6 shadow-xl max-w-md ${i % 2 === 0 ? "ml-auto" : "mr-auto"
                            }`}
                    >
                        {/* Speech Bubble Tail */}
                        <div
                            className={`absolute w-4 h-4 bg-white/10 border border-[#D4AF37]/30 rotate-45 ${i % 2 === 0
                                ? "bottom-2 right-6"
                                : "bottom-2 left-6"
                                }`}
                        />

                        {/* Quote */}
                        <p className="text-white/90 text-sm md:text-base leading-relaxed mb-4 italic">
                            “{t.quote}”
                        </p>

                        {/* Name Tag */}
                        <div className="inline-block bg-[#D4AF37] text-[#1E4E9C] text-xs font-semibold px-3 py-1 rounded-full">
                            {t.name} — {t.role}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;