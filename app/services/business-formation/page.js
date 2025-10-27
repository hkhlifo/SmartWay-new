import React from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
    "Family Visa (New / Renewal) - Hassle-free visa applications and renewals for residents and dependents.",
    "Investor Visa (New / Renewal) - Fast and reliable assistance for investors starting or expanding their business.",
    "Employee Visa (New / Renewal) - Complete processing and renewal of employment visas for your staff.",
    "Maid Visa (New / Renewal) - Quick and easy maid/domestic worker visa applications and renewals.",
    "Change Status - Smooth transition between visa categories without leaving the country.",
    "Medical Typing - Accurate medical test application typing for visa issuance.",
    "Emirates ID Typing - Expert help with Emirates ID form typing and renewals.",
    "Insurance - Health insurance plans for individuals, families, and employees.",
    "Humanitarian Exception - Support for humanitarian visa and residency applications.",
    "VAT Registration - Simplify VAT registration and ensure timely compliance.",
    "Port & Custom Services - Assistance for import/export documentation and customs clearance.",
    "PRO Card - Help with obtaining and renewing PRO cards for business representatives.",
    "Business Code (Import/Export) - Register your import/export code and ensure trade readiness.",
    "Police Clearance Certificate - Fast processing for local and international clearance certificates.",
    "Driving License Application (New / Renewal) - Assistance with obtaining or renewing UAE driving licenses.",
    "Vehicle Registration - Quick vehicle registration and renewal services.",
    "Embassy Services - Coordination for embassy document submissions and approvals.",
    "Document Attestation - Professional attestation for educational, personal, and business documents.",
    "Legal Translation - Certified translations accepted by all UAE authorities.",
];

const Business = () => {
    return (
        <section className="relative w-full min-h-screen bg-linear-to-br from-[#1E4E9C] via-[#2B2B2B] to-[#0F0F0F] text-white font-[Montserrat] overflow-hidden">
            {/* Hero */}
            <div className="relative w-full h-[400px]">
                <Image
                    src="/services/business-2.jpg"
                    alt="Business Meeting"
                    fill
                    className="object-cover object-center brightness-[0.4]"
                    priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0F0F0F]/80 to-transparent z-10" />
                <div className="absolute z-20 bottom-10 left-10 max-w-3xl space-y-4">
                    <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] drop-shadow-lg">
                        Businessman Services
                    </h1>
                    <p className="text-white/90 text-lg sm:text-xl">
                        Simplify your business setup and management in the UAE with our full range of professional and documentation services.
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                        {services.map((item, index) => (
                            <div key={index} className="group flex items-start gap-3">
                                <span className="text-[#D4AF37] font-bold text-[16px] mt-1">{index + 1}.</span>
                                <div className="space-y-1">
                                    <h3 className="text-white text-[15px] font-semibold leading-snug group-hover:text-[#D4AF37] transition duration-200">
                                        {item.split(" - ")[0]}
                                    </h3>
                                    <p className="text-white/70 text-[14px] leading-relaxed">
                                        {item.split(" - ")[1]}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Decorative SVG shimmer */}
            <svg className="absolute top-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none z-0" viewBox="0 0 200 200">
                <path
                    fill="#D4AF37"
                    d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9..."
                    transform="translate(100 100)"
                />
            </svg>
        </section>
    );
};

export default Business;