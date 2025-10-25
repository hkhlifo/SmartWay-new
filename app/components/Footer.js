import React from "react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-[#1E4E9C] text-white text-center pt-10 pb-6 px-4 md:px-10 lg:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* Logo & Tagline */}
                <div className="space-y-4">
                    <div className="inline-block bg-white p-2 rounded-xl shadow-md">
                        <Image
                            src="/SmartWay.png"
                            alt="SmartWay Logo"
                            width={160}
                            height={160}
                            className="object-contain"
                        />
                    </div>
                    <p className="text-sm text-[#D4AF37] font-medium">
                        Your Smart Way to Business Success in the UAE.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 text-[#D4AF37]">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        {["Home", "About Us", "Services", "Contact"].map((item) => (
                            <li key={item}>
                                <Link
                                    href={`/${item.toLowerCase().replace(/\s+/g, "")}`}
                                    className="hover:text-[#D4AF37] transition duration-300"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 text-[#D4AF37]">Our Services</h3>
                    <ul className="space-y-2 text-sm">
                        {[
                            "Business Setup",
                            "Visa Services",
                            "IT Solutions",
                            "Accounting & Tax",
                            "PRO Services",
                        ].map((service) => (
                            <li key={service}>
                                <span className="hover:text-[#D4AF37] transition duration-300 cursor-pointer">
                                    {service}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 text-sm">
                    <h3 className="text-lg font-semibold mb-4 text-[#D4AF37]">Contact</h3>
                    <p>Dubai, United Arab Emirates</p>
                    <p>📞 +971 585678938</p>
                    <p>📧 info@smartwayae.com</p>
                    <Link
                        href="https://wa.me/971585678938"
                        target="_blank"
                        className="inline-block mt-2 px-4 py-2 bg-[#D4AF37] text-[#1E4E9C] font-semibold rounded hover:opacity-90 transition"
                    >
                        Contact Us on WhatsApp
                    </Link>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="mt-10 border-t border-white/20 pt-4 text-center text-xs text-white/80">
                © 2025 Smart Way Consultancy. All Rights Reserved. <br />
                Trusted partner for Business Setup, Visa, Accounting & IT Solutions in the UAE.
            </div>
        </footer>
    );
};

export default Footer;