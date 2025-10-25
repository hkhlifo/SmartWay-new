"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    const navItems = [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/aboutus" },
        { label: "Services", href: "/services" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
    ];

    const isActive = (href) => {
        return pathname === href || (pathname === "/home" && href === "/");
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/60 backdrop-blur-md shadow-lg"
                    : "bg-white"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-3">
                    <Image
                        src="/SmartWay.png"
                        alt="SmartWay Logo"
                        width={180}
                        height={180}
                        priority
                        quality={100}
                        className="object-contain"
                    />
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex space-x-10 text-[18px] z-30 font-semibold text-[#1E4E9C]">
                    {navItems.map(({ label, href }) => (
                        <li key={label}>
                            <Link
                                href={href}
                                className={`relative transition-all duration-300 ease-in-out ${isActive(href)
                                        ? "text-[#D4AF37] font-semibold"
                                        : "hover:text-[#D4AF37]"
                                    }`}
                            >
                                <span className="group">
                                    {label}
                                    <span
                                        className={`absolute left-0 -bottom-1 h-0.5 w-full bg-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left ${isActive(href) ? "scale-x-100" : ""
                                            }`}
                                    />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Toggle Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-[#1E4E9C] transition duration-300"
                    aria-label="Toggle Menu"
                >
                    {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Content */}
            <div
                className={`z-30 md:hidden overflow-hidden transition-all duration-500 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="flex flex-col justify-center items-center px-6 pb-4 pt-2 space-y-4 text-[16px] font-semibold text-[#1E4E9C]">
                    {navItems.map(({ label, href }) => (
                        <li key={label}>
                            <Link
                                href={href}
                                className={`block transition duration-300 ${isActive(href)
                                        ? "text-[#D4AF37] font-bold"
                                        : "hover:text-[#D4AF37]"
                                    }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;