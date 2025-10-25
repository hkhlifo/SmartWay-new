"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const features = [
    {
        title: "Fast Process",
        description: "We ensure quick turnaround on all services.",
    },
    {
        title: "Trusted Experts",
        description:
            "Experienced professionals who understand UAE business laws and regulations.",
    },
    {
        title: "End-to-End Support",
        description:
            "From setup to compliance, everything handled under one roof.",
    },
];

const WhyChooseUs = () => {
    useEffect(() => {
        document.querySelectorAll(".feature-card").forEach((el, i) => {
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
        <section className="w-full bg-gradient-to-br from-[#1E4E9C] via-[#1E3A7C] to-[#0F254F] py-20 px-6 md:px-20 font-sans text-white">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 tracking-tight">
                Why Choose <span className="text-[#D4AF37]">Smart Way Consultancy</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="feature-card relative bg-white/5 border border-[#D4AF37]/30 rounded-xl p-6 shadow-2xl text-white transition duration-500 hover:scale-[1.03] hover:border-[#D4AF37] hover:bg-white/10"
                    >
                        {/* Icon */}
                        <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#D4AF37]">
                            <CheckCircleIcon className="w-6 h-6" />
                        </div>

                        {/* Text */}
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-sm md:text-base text-white/80 leading-relaxed">
                            {feature.description}
                        </p>

                        {/* Glow Ring */}
                        <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-[#D4AF37]/30 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhyChooseUs;