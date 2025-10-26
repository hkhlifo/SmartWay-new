import React from 'react'
import Image from 'next/image'

const page = () => {
    return (
        <div>

            <section className="relative px-6 md:px-20 py-24 text-white overflow-hidden">
                {/* Background Image using Next.js Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/ad-images/img2.png"
                        alt="Smart Way Consultancy Meeting"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div>

                {/* Overlay Linear */}
                <div className="absolute inset-0 bg-linear-to-br from-[#1E4E9C]/80 via-[#2B2B2B]/80 to-[#D4AF37]/70 z-10" />

                {/* Content */}
                <div className="relative z-20 max-w-6xl mx-auto text-center space-y-6">
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight drop-shadow-lg">About Us</h1>
                    <div className="h-1 w-16 mx-auto bg-[#D4AF37] rounded-full animate-pulse" />
                    <p className="text-lg md:text-xl text-white/90 z-10">
                        Hello. We're Smart Way Consultancy — your trusted partner for business growth in the UAE.
                    </p>
                    <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto z-10">
                        We deliver end-to-end consultancy services with a process-driven approach, trusted partnerships, and a dedicated professional team.
                    </p>
                </div>
            </section>

            <section className="px-6 md:px-20 py-20 bg-white text-[#1E4E9C] ">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-4xl font-semibold">Who We Are</h2>
                        <p className="text-base leading-relaxed">
                            Smart Way Consultancy is a UAE-based business consultancy firm providing a complete range of professional services including Business Setup, Visa Processing, Accounting & Taxation, and IT Solutions.
                            <br /><br />
                            Established to support entrepreneurs, investors, and professionals in building their future in the UAE, Smart Way has earned a strong reputation for trust, efficiency, and transparency.
                            <br /><br />
                            What makes Smart Way different is not just completing procedures — it's our commitment to ensuring every client experiences a smooth, compliant, and stress-free process.
                            <br /><br />
                            Our expert team combines in-depth market knowledge with a modern, technology-driven approach to deliver fast and reliable results.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute -top-6 -left-6 w-full h-full bg-[#1E4E9C]/10 rounded-xl z-0" />
                        <div className="rounded-xl overflow-hidden shadow-xl relative z-10">
                            <Image
                                src="/ad-images/img5.png"
                                alt="Smart Way Team"
                                width={600}
                                height={400}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative px-6 md:px-20 py-24 bg-linear-to-br from-[#d2ae39] via-[#2B2B2B] to-[#1E4E9C] text-white overflow-hidden">
                {/* Radial Glow Accent */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/20 rounded-full blur-[160px] opacity-40 pointer-events-none z-0" />

                {/* Floating SVG Motif */}
                <svg className="absolute bottom-0 left-0 w-64 h-64 opacity-20 pointer-events-none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#D4AF37" d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9C83.2,18.2,80.2,36.3,70.9,48.6C61.6,60.9,46,67.4,30.6,72.3C15.2,77.2,-0.1,80.5,-15.1,78.1C-30.1,75.6,-44.7,67.3,-55.9,55.1C-67.1,42.9,-74.9,26.8,-77.2,10.2C-79.5,-6.4,-76.3,-23.6,-68.3,-37.4C-60.3,-51.2,-47.5,-61.6,-33.4,-69.5C-19.3,-77.4,-3.9,-82.8,10.6,-85.1C25.1,-87.4,50.2,-83.6,43.4,-75.2Z" transform="translate(100 100)" />
                </svg>

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                    {/* Left Side: Heading + Description */}
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold tracking-tight">Our Achievements & Reach</h2>
                        <p className="text-white/80 text-base leading-relaxed max-w-md">
                            Every milestone reflects our commitment to speed, trust, and excellence. From launching businesses to securing visas, we measure success by the satisfaction of our clients.
                        </p>
                    </div>

                    {/* Right Side: Showcase Blocks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {[
                            { stat: "500+", label: "Businesses Established" },
                            { stat: "1,000+", label: "Visa Processes Completed" },
                            { stat: "24/7", label: "Client Assistance" },
                            { stat: "100%", label: "Client Satisfaction" },
                        ].map((item, index) => (
                            <div key={index} className="relative group bg-[#2B2B2B]/60 backdrop-blur-md rounded-2xl p-6 shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
                                <svg className="absolute -top-8 -right-8 w-24 h-24 opacity-20" viewBox="0 0 200 200">
                                    <path fill="#D4AF37" d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9C83.2,18.2,80.2,36.3,70.9,48.6C61.6,60.9,46,67.4,30.6,72.3C15.2,77.2,-0.1,80.5,-15.1,78.1C-30.1,75.6,-44.7,67.3,-55.9,55.1C-67.1,42.9,-74.9,26.8,-77.2,10.2C-79.5,-6.4,-76.3,-23.6,-68.3,-37.4C-60.3,-51.2,-47.5,-61.6,-33.4,-69.5C-19.3,-77.4,-3.9,-82.8,10.6,-85.1C25.1,-87.4,50.2,-83.6,43.4,-75.2Z" transform="translate(100 100)" />
                                </svg>
                                <h3 className="text-4xl font-bold text-white mb-1">{item.stat}</h3>
                                <p className="text-sm text-white/80">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 md:px-20 py-24 bg-linear-to-br from-[#1E4E9C] via-[#2B2B2B] to-[#d2ae39] text-white overflow-hidden">
                {/* Radial Glow Accent */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/20 rounded-full blur-[160px] opacity-40 pointer-events-none z-0" />

                {/* Floating SVG Motif */}
                <svg
                    className="absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none"
                    viewBox="0 0 200 200"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path fill="#D4AF37" d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9C83.2,18.2,80.2,36.3,70.9,48.6C61.6,60.9,46,67.4,30.6,72.3C15.2,77.2,-0.1,80.5,-15.1,78.1C-30.1,75.6,-44.7,67.3,-55.9,55.1C-67.1,42.9,-74.9,26.8,-77.2,10.2C-79.5,-6.4,-76.3,-23.6,-68.3,-37.4C-60.3,-51.2,-47.5,-61.6,-33.4,-69.5C-19.3,-77.4,-3.9,-82.8,10.6,-85.1C25.1,-87.4,50.2,-83.6,43.4,-75.2Z" transform="translate(100 100)" />
                </svg>

                {/* Content */}
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
                    {/* Left Side: Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="bg-[#2B2B2B]/60 backdrop-blur-md p-6 rounded-2xl shadow-xl transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl text-center">
                            <h3 className="text-2xl font-semibold mb-4 text-[#D4AF37]">Mission</h3>
                            <p className="text-white/80 leading-relaxed">
                                To simplify and accelerate business growth in the UAE by delivering efficient, transparent, and customized consultancy services that empower individuals and organizations.
                            </p>
                        </div>
                        <div className="bg-[#2B2B2B]/60 backdrop-blur-md p-6 rounded-2xl shadow-xl transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl text-center">
                            <h3 className="text-2xl font-semibold mb-4 text-[#D4AF37]">Vision</h3>
                            <p className="text-white/80 leading-relaxed">
                                To become the UAE's most trusted and preferred consultancy firm, setting the benchmark for innovation, professionalism, and client satisfaction in every service we provide.
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Heading + Description */}
                    <div className="space-y-6 text-right md:text-left">
                        <h2 className="text-4xl font-bold tracking-tight">Mission & Vision</h2>
                        <p className="text-white/80 text-base leading-relaxed max-w-md ml-auto md:ml-0">
                            Our purpose goes beyond consultancy. We simplify complex procedures, empower businesses, and deliver results with speed, precision, and trust.
                        </p>
                    </div>
                </div>
            </section>

            <section className="px-6 md:px-20 py-24 bg-white text-[#1E4E9C]">
                <div className="max-w-6xl mx-auto space-y-12">
                    <h2 className="text-3xl font-bold text-center">Our Values</h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                        {[
                            {
                                title: "Excellence",
                                desc: "Precision, care, and consistency for the best results.",
                                svg: (
                                    <svg className="w-8 h-8 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
                                    </svg>
                                ),
                            },
                            {
                                title: "Innovation",
                                desc: "Modern IT tools and secure systems for fast, accurate support.",
                                svg: (
                                    <svg className="w-8 h-8 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                                    </svg>
                                ),
                            },
                            {
                                title: "Integrity",
                                desc: "Built on honesty, transparency, and delivering what we promise.",
                                svg: (
                                    <svg className="w-8 h-8 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                                    </svg>
                                ),
                            },
                            {
                                title: "Customer Focus",
                                desc: "Tailored solutions for individuals and businesses.",
                                svg: (
                                    <svg className="w-8 h-8 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4z" />
                                    </svg>
                                ),
                            },
                            {
                                title: "Speed",
                                desc: "Prompt and efficient handling of every process.",
                                svg: (
                                    <svg className="w-8 h-8 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M4 4h16v2H4zm0 6h10v2H4zm0 6h7v2H4z" />
                                    </svg>
                                ),
                            },
                        ].map((value, index) => (
                            <div
                                key={index}
                                className="group bg-[#F9F9F9] rounded-xl p-4 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:bg-[#1E4E9C]/5"
                            >
                                <div className="mb-4">{value.svg}</div>
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                                    {value.title}
                                </h3>
                                <p className="text-sm text-[#2B2B2B] 
  opacity-100 sm:opacity-0 sm:group-hover:opacity-100 
  transition-opacity duration-300 max-w-[200px]">
                                    {value.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 md:px-20 py-24 bg-[#2B2B2B] text-white overflow-hidden">
                {/* Floating Golden SVG Motifs */}
                <svg className="absolute top-0 left-0 w-64 h-64 opacity-10 pointer-events-none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#D4AF37" d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9C83.2,18.2,80.2,36.3,70.9,48.6C61.6,60.9,46,67.4,30.6,72.3C15.2,77.2,-0.1,80.5,-15.1,78.1C-30.1,75.6,-44.7,67.3,-55.9,55.1C-67.1,42.9,-74.9,26.8,-77.2,10.2C-79.5,-6.4,-76.3,-23.6,-68.3,-37.4C-60.3,-51.2,-47.5,-61.6,-33.4,-69.5C-19.3,-77.4,-3.9,-82.8,10.6,-85.1C25.1,-87.4,50.2,-83.6,43.4,-75.2Z" transform="translate(100 100)" />
                </svg>

                <svg className="absolute bottom-0 right-0 w-80 h-80 opacity-10 pointer-events-none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#D4AF37" d="M43.4,-75.2C56.6,-66.8,68.4,-56.2,75.3,-43.1C82.2,-30,84.2,-14.4,83.7,1.9C83.2,18.2,80.2,36.3,70.9,48.6C61.6,60.9,46,67.4,30.6,72.3C15.2,77.2,-0.1,80.5,-15.1,78.1C-30.1,75.6,-44.7,67.3,-55.9,55.1C-67.1,42.9,-74.9,26.8,-77.2,10.2C-79.5,-6.4,-76.3,-23.6,-68.3,-37.4C-60.3,-51.2,-47.5,-61.6,-33.4,-69.5C-19.3,-77.4,-3.9,-82.8,10.6,-85.1C25.1,-87.4,50.2,-83.6,43.4,-75.2Z" transform="translate(100 100)" />
                </svg>

                <div className="max-w-6xl mx-auto space-y-12 relative z-10">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl font-bold text-[#D4AF37]">What Sets Us Apart</h2>
                        <p className="text-white/70 text-base max-w-xl mx-auto">
                            Six reasons clients trust Smart Way to lead their journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            { title: "Tailored & Transparent", desc: "Solutions customized to match your exact business needs." },
                            { title: "Experienced Team", desc: "Skilled professionals with deep UAE market knowledge." },
                            { title: "End-to-End Support", desc: "From company formation to accounting — all under one roof." },
                            { title: "Fast & Reliable", desc: "Quick processing and accurate documentation." },
                            { title: "Affordable Pricing", desc: "Competitive rates with no hidden costs." },
                            { title: "Client-Driven Growth", desc: "Your success is our goal — we grow through your satisfaction." },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className={`relative bg-Linear-to-br from-[#1E1E1E] to-[#2B2B2B] rounded-xl p-6 shadow-lg transition-all duration-300 hover:scale-[1.03] border border-[#D4AF37]/20
            ${index % 2 === 0 ? 'translate-y-0' : 'translate-y-4'}`
                                }
                            >
                                <div className="absolute -top-6 -left-6 w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center text-[#D4AF37] font-bold text-sm shadow-md">
                                    {index + 1}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-[#D4AF37]">{item.title}</h3>
                                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    )
}

export default page
