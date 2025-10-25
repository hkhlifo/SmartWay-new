"use client";

import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const iconBase =
    "relative w-12 h-12 flex items-center justify-center rounded-full backdrop-blur-md shadow-xl transition-all duration-300";

const iconStyle =
    "text-white text-xl transition-transform duration-300 group-hover:scale-110";

const pingRing =
    "before:absolute before:inset-0 before:rounded-full before:border-2 before:border-current before:animate-ping before:opacity-40";

const ContactTrio = () => {
    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
            {/* WhatsApp */}
            <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${iconBase} bg-[#25D366] text-[#25D366] ring-2 ring-[#25D366]/60 ring-offset-2 ring-offset-[#1E4E9C] ${pingRing} hover:scale-110 hover:shadow-2xl`}
                title="Chat on WhatsApp"
            >
                <FaWhatsapp className={iconStyle} />
            </a>

            {/* Call */}
            <a
                href="tel:+971501234567"
                className={`group ${iconBase} bg-[#727ff7] text-[#D4AF37] ring-2 ring-[#1E4E9C]/60 ring-offset-2 ring-offset-[#10227f] ${pingRing} hover:scale-110 hover:shadow-2xl`}
                title="Call Us"
            >
                <FaPhoneAlt className={iconStyle} />
            </a>

            {/* Email */}
            <a
                href="mailto:info@smartway.ae"
                className={`group ${iconBase} bg-[#EA4335] text-[#EA4335] ring-2 ring-[#EA4335]/60 ring-offset-2 ring-offset-[#1E4E9C] ${pingRing} hover:scale-110 hover:shadow-2xl`}
                title="Send Email"
            >
                <FaEnvelope className={iconStyle} />
            </a>
        </div>
    );
};

export default ContactTrio;