import React from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
    {
        title: "Businessman Services",
        tagline: "Simplify your business setup.",
        preview: "Visa processing, Emirates ID, insurance, attestation, and more — all handled with precision.",
        image: "/services/Business_setup.png",
        gif: "/icons/business.gif",
        link: "/services/business-formation",
    },
    {
        title: "IT Services",
        tagline: "Empower your business with tech.",
        preview: "Web development, hosting, email setup, and IT support to keep your business connected.",
        image: "/services/It&tech.png",
        gif: "/icons/it.gif",
        link: "/services/it",
    },
    {
        title: "Accounting & Taxation",
        tagline: "Stay compliant. Stay confident.",
        preview: "Bookkeeping, VAT registration, tax filing, and audit support — stress-free financial clarity.",
        image: "/services/Accounting.png",
        gif: "/icons/accounting.gif",
        link: "/services/accounting",
    },
];

const Service = () => {
    return (
        <section className="w-full bg-[#0F0F0F] text-white">
            {/* Cinematic Hero Intro */}
            <div className="relative w-full min-h-screen overflow-hidden flex items-center justify-center text-center px-6 md:px-20 py-20">
                {/* Background Image */}
                {/* <Image
                    src="/services/hero-bg.png" // Replace with your cinematic background
                    alt="Smart Way Hero Background"
                    fill
                    className="object-cover object-center brightness-[0.3]"
                /> */}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-br from-[#1E4E9C]/80 via-[#2B2B2B]/80 to-[#0F0F0F]/80 z-0" />

                {/* Floating SVG shimmer */}
                <svg className="absolute top-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none z-0" viewBox="0 0 200 200">
                    <path
                        fill="#D4AF37"
                        d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9..."
                        transform="translate(100 100)"
                    />
                </svg>

                {/* Text Content */}
                <div className="relative z-10 max-w-4xl space-y-6 animate-fade-in">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[#D4AF37] leading-snug">
                        Comprehensive Business Solutions<br />Tailored to Your Success
                    </h1>
                    <p className="text-white/90 text-lg md:text-2xl">
                        At Smart Way Consultancy, we offer a complete range of professional services designed to make your business journey in the UAE smooth, compliant, and successful.
                    </p>
                    <p className="text-white/80 text-lg md:text-xl">
                        Whether you're an entrepreneur launching a new company, a family settling in, or an established business upgrading your IT or accounting systems — we've got you covered.
                    </p>
                    <p className="text-white/70 text-lg md:text-xl font-semibold italic">
                        Start your business the Smart Way — Contact us today for expert guidance!
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-3 bg-[#D4AF37] text-[#2B2B2B] font-semibold rounded-full shadow-md hover:scale-105 hover:bg-[#d4af37]/90 transition-transform duration-300"
                    >
                        Get in Touch
                    </Link>
                </div>
            </div>

            {/* Cinematic Panels */}
            {services.map((service, index) => (
                <div key={index} className="relative w-full min-h-[600px] overflow-hidden group">
                    {/* Background Image */}
                    <Image
                        src={service.image}
                        alt={`${service.title} Background`}
                        fill
                        className="object-cover object-center brightness-[0.3] transition duration-500"
                    />

                    {/* Gradient Overlay */}
                    {/* <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F0F]/70 via-[#1E4E9C]/60 to-[#2B2B2B]/70 z-0" /> */}

                    {/* Floating SVG shimmer */}
                    <svg className="absolute top-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none z-0" viewBox="0 0 200 200">
                        <path
                            fill="#D4AF37"
                            d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9..."
                            transform="translate(100 100)"
                        />
                    </svg>

                    {/* Content Overlay */}
                    <div className="relative z-10 px-6 md:px-20 py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
                        {/* Text Block with backdrop */}
                        <div className="max-w-xl space-y-6 text-center lg:text-left bg-[#000]/40 backdrop-blur-md p-6 rounded-xl shadow-lg">
                            <h2 className="text-3xl font-semibold text-[#D4AF37] drop-shadow-md">{service.tagline}</h2>
                            <h3 className="text-2xl font-bold text-white drop-shadow-md">{service.title}</h3>
                            <p className="text-white/90 text-base leading-relaxed">{service.preview}</p>
                            <Link
                                href={service.link}
                                className="inline-block px-6 py-2 bg-[#D4AF37] text-[#2B2B2B] font-semibold rounded-full hover:scale-105 transition-transform"
                            >
                                Explore
                            </Link>
                        </div>

                        {/* Embedded GIF Badge */}
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-lg animate-fade-in">
                            <Image
                                src={service.gif}
                                alt={`${service.title} GIF`}
                                fill
                                className="object-cover object-center"
                            />
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Service;