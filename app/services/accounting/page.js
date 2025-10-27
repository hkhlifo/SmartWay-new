import React from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
    {
        title: "Accounting & Bookkeeping",
        description:
            "Organized records and accurate reporting for better financial control.",
    },
    {
        title: "VAT & Corporate Tax Registration",
        description:
            "Hassle-free registration and compliance assistance.",
    },
    {
        title: "Tax Filing & Compliance",
        description:
            "On-time tax filing, audit support, and financial transparency.",
    },
];

const Accounting = () => {
    return (
        <section className="relative w-full min-h-screen bg-linear-to-br from-[#1E4E9C] via-[#2B2B2B] to-[#0F0F0F] text-white font-[Montserrat] overflow-hidden">
            {/* Hero Section */}
            <div className="relative w-full h-[400px]">
                <Image
                    src="/services/accounting-2.jpg"
                    alt="Accounting Workspace"
                    fill
                    className="object-cover object-center brightness-[0.4]"
                    priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0F0F0F]/80 to-transparent z-10" />
                <div className="absolute z-20 bottom-10 left-10 max-w-3xl space-y-4">
                    <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] drop-shadow-lg">
                        Accounting & Taxation
                    </h1>
                    <p className="text-white/90 text-lg sm:text-xl">
                        Keep your business financially healthy and compliant with UAE tax regulations.
                    </p>
                </div>
            </div>

            {/* Return Button */}
            <Link
                href="/services"
                className="fixed bottom-4 left-4 z-50 px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-[#D4AF37] text-[#2B2B2B] font-semibold rounded-full shadow-md hover:scale-105 hover:bg-[#d4af37]/90 transition-transform duration-300"
            >
                ← Back to Services
            </Link>

            {/* Services Section */}
            <div className="relative z-30 px-6 md:px-20 py-20 max-w-6xl mx-auto">
                <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-8 md:p-12 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                        {services.map((item, index) => (
                            <div key={index} className="group space-y-2">
                                <h3 className="text-white text-[16px] font-semibold group-hover:text-[#D4AF37] transition duration-200">
                                    {index + 1}. {item.title}
                                </h3>
                                <p className="text-white/70 text-[14px] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-12 text-center space-y-4">
                        <p className="text-white/90 text-lg">
                            Ensure your business stays compliant and stress-free.
                        </p>
                        <p className="text-[#D4AF37] text-xl font-semibold">
                            Book a consultation with our accounting experts today!
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block mt-4 px-6 py-3 bg-[#D4AF37] text-[#2B2B2B] rounded-full font-semibold hover:scale-105 transition duration-300"
                        >
                            Book Now
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative SVG shimmer */}
            <svg
                className="absolute top-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none z-0"
                viewBox="0 0 200 200"
            >
                <path
                    fill="#D4AF37"
                    d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9..."
                    transform="translate(100 100)"
                />
            </svg>
        </section>
    );
};

export default Accounting;