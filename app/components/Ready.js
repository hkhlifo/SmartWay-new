"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";
import Link from "next/link";

const ContactCTA = () => {
    useEffect(() => {
        inView(".cta-card", () => {
            animate(".cta-card", { opacity: [0, 1], y: [60, 0] }, { duration: 1 });
        });
    }, []);

    return (
        <section className="w-full bg-[#1E4E9C] relative py-24 px-6 md:px-20 text-white overflow-hidden font-[Montserrat]">
            {/* Gold Accent Glow */}
            
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4AF37]/30 rounded-full blur-3xl opacity-70 pointer-events-none" />

            {/* CTA Card */}
            <div className="max-w-5xl mx-auto cta-card bg-[#1E3A7C] border border-[#D4AF37]/40 rounded-2xl shadow-2xl p-10 md:p-16 text-center md:text-left transition duration-700">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight text-white">
                    Ready to Get Started?
                </h2>
                <p className="text-[#D4D4D4] text-sm md:text-base mb-8 leading-relaxed max-w-3xl mx-auto md:mx-0">
                    Your growth journey begins here. Contact us today for a free consultation and discover how we can help your business thrive in the UAE.
                </p>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    {/* Contact Info */}
                    <div className="space-y-2 text-[#D4D4D4] text-sm md:text-base">
                        <p>
                            📞 <a href="tel:+971585678938" className="hover:text-[#D4AF37] transition">+971 585678938</a>
                        </p>
                        <p>
                            📧 <a href="mailto:info@smartwayae.com" className="hover:text-[#D4AF37] transition">info@smartwayae.com</a>
                        </p>
                        <p>
                            💬 <a href="https://wa.me/971585678938" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition">Chat on WhatsApp</a>
                        </p>
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/contact"
                        className="inline-block px-6 py-3 bg-[#D4AF37] text-[#1E4E9C] font-semibold rounded-full shadow-md hover:scale-105 transition-transform duration-300"
                    >
                        Book Your Free Consultation →
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ContactCTA;