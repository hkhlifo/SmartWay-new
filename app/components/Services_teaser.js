"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { animate, inView } from "motion";

const services = [
    {
        id: 1,
        title: "Business Setup",
        image: "/services/Business_setup.png",
        icon: "/icons/business.gif",
        link: "/services/business-setup",
    },
    {
        id: 2,
        title: "Visa Services",
        image: "/services/Visa.png",
        icon: "/icons/visa.gif",
        link: "/services/visa-services",
    },
    {
        id: 3,
        title: "IT & Accounting",
        image: "/services/It&tech.png",
        icon: "/icons/it.gif",
        link: "/services/it-accounting",
    },
];

const ServicesTeaser = () => {
    useEffect(() => {
        inView(".curtain", () => {
            animate(".curtain-left", { transform: ["translateX(0%)", "translateX(-100%)"] }, { duration: 1 });
            animate(".curtain-right", { transform: ["translateX(0%)", "translateX(100%)"] }, { duration: 1 });
        });
    }, []);

    return (
        <section className="relative w-full overflow-hidden bg-white py-20 px-6 md:px-20 font-sans curtain">
            
            {/* Curtain Panels */}
            <div className="absolute inset-0 z-20 pointer-events-none">
                <div className="curtain-left absolute top-0 left-0 w-1/2 h-full bg-[#1E4E9C] z-20" />
                <div className="curtain-right absolute top-0 right-0 w-1/2 h-full bg-[#D4AF37] z-20" />
            </div>

            {/* Section Title */}
            <h2 className="text-center text-[#1E4E9C] mb-16 relative z-10">
                <span className="block text-sm md:text-base text-[#D4AF37] font-medium mb-2 italic">
                    Our Expertise
                </span>
                <span className="inline-block text-3xl md:text-4xl font-bold tracking-tight transition-all duration-700 ease-out scale-100 opacity-100">
                    What We Offer
                </span>
            </h2>

            {/* Service Tiles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className="group relative rounded-xl overflow-hidden shadow-xl h-80 md:h-[400px]"
                    >
                        {/* Background Image */}
                        <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                        />

                        {/* Floating Icon */}
                        <div className="absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 z-10">
                            <Image
                                src={service.icon}
                                alt={`${service.title} Icon`}
                                fill
                                className="object-contain rounded-3xl"
                            />
                        </div>

                        {/* Hover Overlay + Mobile CTA */}
                        {/* CTA Overlay */}
                        <div className="absolute inset-0 transition duration-500 backdrop-blur-sm md:opacity-0 md:group-hover:opacity-100 flex items-center justify-center">
                            {/* Mobile Pulse CTA */}
                            <Link
                                href={service.link}
                                className="md:hidden absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-[#1E4E9C] font-semibold px-5 py-2 rounded-full shadow-md animate-pulse"
                            >
                                Click Here →
                            </Link>

                            {/* Desktop Hover CTA */}
                            <Link
                                href={service.link}
                                className="hidden md:inline-block px-6 py-3 bg-[#D4AF37] text-[#1E4E9C] font-semibold rounded-full shadow-md hover:scale-105 transition-transform duration-300"
                            >
                                Explore {service.title} →
                            </Link>
                        </div>
                        {/* Title */}
                        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white text-[#1E4E9C] text-sm md:text-base px-6 py-2 rounded-full shadow-xl font-semibold tracking-wide z-10">
                            {service.title}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServicesTeaser;