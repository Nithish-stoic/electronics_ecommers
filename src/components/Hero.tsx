import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[500px]">
                {/* Main Banner */}
                <div className="lg:col-span-2 relative bg-gradient-to-br from-[#E0FAFA] via-[#F0FDF4] to-[#FFF0F5] rounded-[2rem] p-8 md:p-12 min-h-[450px] md:min-h-0 flex flex-col justify-between md:justify-center overflow-hidden">

                    {/* Decorative Blobs */}
                    <div className="absolute inset-0 pointer-events-none">
                        {/* Pink blur top right */}
                        <div className="absolute top-[10%] right-[35%] w-4 h-4 bg-[#FF69B4] rounded-full opacity-60 blur-[1px]"></div>
                        {/* Turquoise blur bottom left */}
                        <div className="absolute bottom-[25%] left-[45%] w-5 h-5 bg-[#40E0D0] rounded-full opacity-60 blur-[1px]"></div>

                        {/* Blob 1 - Top Right Blue */}
                        <div className="absolute top-[10%] md:top-[15%] right-[10%] md:right-[15%] w-10 h-10 md:w-14 md:h-14 opacity-80 z-20 md:z-auto">
                            <Image src="/images/decorations/blob-1.png" alt="" width={56} height={56} className="object-contain" />
                        </div>

                        {/* Blob 2 - Bottom Center/Left Pinkish */}
                        <div className="absolute bottom-[10%] left-[55%] w-16 h-16 md:w-20 md:h-20 opacity-70 z-0 md:z-auto">
                            <Image src="/images/decorations/blob-2.png" alt="" width={80} height={80} className="object-contain" />
                        </div>

                        {/* Blob 3 - Middle/Right Blue */}
                        <div className="absolute top-[40%] md:top-[45%] right-[5%] w-8 h-8 md:w-10 md:h-10 opacity-70 z-0 md:z-auto">
                            <Image src="/images/decorations/blob-3.png" alt="" width={40} height={40} className="object-contain" />
                        </div>

                        {/* Small Yellow Dot - restored for desktop */}
                        <div className="hidden md:block absolute right-[25%] bottom-[25%] w-3 h-3 bg-[#FFD700] rounded-full shadow-sm"></div>
                    </div>

                    <div className="relative z-20 md:z-10 max-w-lg">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl text-black mb-6 md:mb-10 italic leading-tight" style={{ fontFamily: 'serif' }}>
                            Sequoia Inspiring <br /> Musico...
                        </h2>

                        <div className="flex flex-row md:flex-row items-center md:items-center gap-4 md:gap-8 mb-8 md:mb-12 relative">
                            {/* 01 Outline */}
                            <span className="text-5xl md:text-6xl font-bold text-transparent select-none z-0" style={{ WebkitTextStroke: '1px #6B7280' }}>
                                01
                            </span>

                            <div className="flex flex-row items-center gap-4 relative z-0">
                                {/* Long Arrow */}
                                <div className="h-[1px] bg-gray-400 w-16 md:w-32 relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-gray-400 rotate-45"></div>
                                </div>

                                <div className="flex flex-col">
                                    <span className="font-bold text-black text-base md:text-lg leading-none mb-1">Clear Sound</span>
                                    <p className="text-[10px] md:text-xs text-black font-medium leading-relaxed max-w-[120px] md:max-w-[150px]">
                                        make your dream music come true stay with your song
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-30 md:z-10 flex items-center mt-auto md:mt-0">
                        <button className="bg-[#D4F749] text-black px-6 py-3 rounded-full font-bold text-sm md:text-base flex items-center gap-4 hover:bg-[#cbf035] transition-colors group shadow-lg shadow-lime-200/50">
                            View all product
                            <span className="w-8 h-8 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                                <ArrowUpRight className="w-4 h-4 text-white" />
                            </span>
                        </button>
                    </div>

                    {/* Hero Image - Centered on Mobile, right-aligned on Desktop */}
                    <div className="absolute left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 top-1/2 -translate-y-1/2 w-[280px] md:w-[320px] h-auto pointer-events-none z-10">
                        <Image
                            src="/images/H200.png"
                            alt="Headphones"
                            width={500}
                            height={500}
                            priority
                            className="object-contain drop-shadow-2xl relative z-10"
                        />
                    </div>
                </div>

                {/* Side Banners - Horizontal on Mobile, Vertical on Desktop */}
                <div className="flex flex-col gap-6 h-auto lg:h-full">
                    {/* Top Side Banner */}
                    <div className="flex-1 bg-gradient-to-br from-[#E0FAFA] to-[#C9F8F8] rounded-[2rem] p-6 relative overflow-hidden flex flex-row md:flex-col justify-between group cursor-pointer transition-transform hover:-translate-y-1 min-h-[140px] md:min-h-0">
                        <div className="z-10 relative w-full flex flex-col justify-between md:block">
                            <h3 className="font-bold text-xl md:text-2xl mb-1 text-black leading-tight md:leading-normal">Best Sale On <br className="md:hidden" /> this Month</h3>

                            {/* Mobile button on left */}
                            <div className="md:hidden mt-4">
                                <button className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center">
                                    <ArrowUpRight className="w-6 h-6 text-gray-600" />
                                </button>
                            </div>
                        </div>

                        {/* Desktop button at bottom-left */}
                        <div className="hidden md:block absolute bottom-6 left-6 z-10">
                            <button className="w-16 h-16 bg-gray-200/80 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                                <ArrowUpRight className="w-8 h-8 text-gray-600" />
                            </button>
                        </div>

                        <div className="absolute right-0 md:-right-4 bottom-0 md:-bottom-8 w-32 md:w-56 transition-transform group-hover:scale-105">
                            <Image
                                src="/images/laptop.png"
                                alt="Laptop"
                                width={540}
                                height={540}
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Bottom Side Banner */}
                    <div className="flex-1 bg-gradient-to-br from-[#E0FAFA] to-[#C9F8F8] rounded-[2rem] p-6 relative overflow-hidden flex flex-row md:flex-col justify-between group cursor-pointer transition-transform hover:-translate-y-1 min-h-[140px] md:min-h-0">
                        <div className="z-10 relative w-full flex flex-col justify-between md:block">
                            <h3 className="font-bold text-xl md:text-2xl mb-1 text-black leading-tight md:leading-normal">New Product <br className="md:hidden" /> Launch</h3>

                            {/* Mobile button on left */}
                            <div className="md:hidden mt-4">
                                <button className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center">
                                    <ArrowUpRight className="w-6 h-6 text-gray-600" />
                                </button>
                            </div>
                        </div>

                        {/* Desktop button at bottom-left */}
                        <div className="hidden md:block absolute bottom-6 left-6 z-10">
                            <button className="w-16 h-16 bg-gray-200/80 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                                <ArrowUpRight className="w-8 h-8 text-gray-600" />
                            </button>
                        </div>

                        <div className="absolute right-2 bottom-0 md:-bottom-1 w-28 md:w-48 transition-transform group-hover:scale-105">
                            <Image
                                src="/images/phone.png"
                                alt="Phone"
                                width={680}
                                height={680}
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
