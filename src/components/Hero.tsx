import React from "react";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[500px]">
                {/* Main Banner */}
                <div className="lg:col-span-2 relative bg-[#E6F4F1] rounded-2xl p-8 flex flex-col justify-center overflow-hidden">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>

                    <div className="relative z-10 max-w-lg">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 font-display">
                            Sequoia Inspiring Musica...
                        </h2>
                        <div className="h-1 w-20 bg-black mb-6"></div>

                        <div className="flex items-center gap-4 mb-8">
                            <p className="text-sm font-medium">Own Space <br /> <span className="text-xs text-gray-500">Immersive sound experiences</span></p>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="bg-accent-green text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-lime-400 transition-colors">
                                Start preview <Play className="w-4 h-4 fill-current" />
                            </button>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="absolute right-0 bottom-0 md:right-10 md:top-1/2 md:-translate-y-1/2 w-64 md:w-80 h-auto">
                        {/* Placeholder for Headphones */}
                        <Image
                            src="https://placehold.co/400x400/png?text=Headphones"
                            alt="Headphones"
                            width={400}
                            height={400}
                            className="object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* Side Banners */}
                <div className="flex flex-col gap-6 h-full">
                    {/* Top Side Banner */}
                    <div className="flex-1 bg-gray-100 rounded-2xl p-6 relative overflow-hidden flex items-center">
                        <div className="z-10">
                            <h3 className="font-bold text-lg mb-1">Best Collection For Summer</h3>
                            <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mt-2">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="absolute right-0 bottom-0 w-32">
                            <Image
                                src="https://placehold.co/200x200/png?text=Laptop"
                                alt="Laptop"
                                width={200}
                                height={200}
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Bottom Side Banner */}
                    <div className="flex-1 bg-gray-100 rounded-2xl p-6 relative overflow-hidden flex items-center">
                        <div className="z-10">
                            <h3 className="font-bold text-lg mb-1">New Product Launch</h3>
                            <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mt-2">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="absolute right-0 bottom-0 w-24">
                            <Image
                                src="https://placehold.co/200x350/png?text=Phone"
                                alt="Phone"
                                width={200}
                                height={350}
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
