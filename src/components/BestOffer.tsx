import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function BestOffer() {
    return (
        <section className="container mx-auto px-4 py-8 bg-[#f5f5f7]">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Best offer this Month</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Card 1 - Washing Machine */}
                <div className="bg-[#FFF5D7] rounded-[30px] p-6 relative h-[380px] flex flex-col items-center justify-between group overflow-visible">
                    <h3 className="text-2xl font-bold text-gray-900 self-start">Washing Machine</h3>

                    <div className="w-48 h-48 relative z-10 my-4 transform group-hover:scale-105 transition-transform duration-300">
                        <Image
                            src="https://placehold.co/300x300/png?text=Washing+Machine"
                            alt="Washing Machine"
                            width={300}
                            height={300}
                            className="object-contain drop-shadow-xl"
                        />
                    </div>

                    <button className="w-full bg-[#FFBC0D] text-black font-semibold py-3 px-6 rounded-full flex items-center justify-between hover:bg-[#ffc933] transition-colors shadow-sm">
                        <span>Book Your Order &gt;&gt;</span>
                        <div className="bg-[#1a1a1a] rounded-full w-8 h-8 flex items-center justify-center text-white">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>

                {/* Card 2 - New Fridge */}
                <div className="bg-[#E3F2FD] rounded-[30px] p-6 relative h-[380px] flex flex-col items-center justify-between group overflow-visible">
                    <h3 className="text-2xl font-bold text-gray-900 self-start">New Fridge</h3>

                    <div className="w-40 h-56 relative z-10 my-2 transform group-hover:scale-105 transition-transform duration-300">
                        <Image
                            src="https://placehold.co/200x350/png?text=Fridge"
                            alt="Fridge"
                            width={200}
                            height={350}
                            className="object-contain drop-shadow-xl"
                        />
                    </div>

                    <button className="w-full bg-[#90CAF9] text-black font-semibold py-3 px-6 rounded-full flex items-center justify-between hover:bg-[#A5D6A7] transition-colors shadow-sm bg-gradient-to-r from-blue-200 to-blue-300">
                        <span>Book Your Order &gt;&gt;</span>
                        <div className="bg-[#1a1a1a] rounded-full w-8 h-8 flex items-center justify-center text-white">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>

                {/* Card 3 - New Microvan (Microwave) */}
                <div className="bg-[#FFE4FA] rounded-[30px] p-6 relative h-[380px] flex flex-col items-center justify-between group overflow-visible">
                    <h3 className="text-2xl font-bold text-gray-900 self-start">New Microvan</h3>

                    <div className="w-52 h-40 relative z-10 my-8 transform group-hover:scale-105 transition-transform duration-300 translate-y-4">
                        <Image
                            src="https://placehold.co/300x200/png?text=Microwave"
                            alt="Microwave"
                            width={300}
                            height={200}
                            className="object-contain drop-shadow-xl"
                        />
                    </div>

                    <button className="w-full bg-[#FF80AB] text-black font-semibold py-3 px-6 rounded-full flex items-center justify-between hover:bg-[#ff94c2] transition-colors shadow-sm">
                        <span>Book Your Order &gt;&gt;</span>
                        <div className="bg-[#1a1a1a] rounded-full w-8 h-8 flex items-center justify-center text-white">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>

            </div>
        </section>
    );
}
