import React, { useState } from "react";
import Image from "next/image";
import { Star, Minus, Plus } from "lucide-react";

export default function CheckoutSteps() {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="space-y-4">
            {/* Step 1: Login */}
            <div className="bg-[#E5E7EB] rounded-lg p-6 flex justify-between items-center">
                <div className="flex gap-4 items-center">
                    <span className="bg-[#BDC3C7] text-gray-800 font-bold w-10 h-10 flex items-center justify-center rounded-lg text-lg">1</span>
                    <div>
                        <h3 className="font-bold text-black text-lg">Login</h3>
                        <p className="text-sm text-black font-medium">+91 93456 65442</p>
                    </div>
                </div>
                <button className="px-8 py-3 bg-[#BDC3C7] hover:bg-gray-400 text-black text-lg font-bold rounded-xl transition-colors">Change</button>
            </div>

            {/* Step 2: Delivery Address */}
            <div className="bg-[#E5E7EB] rounded-lg p-6 flex justify-between items-center">
                <div className="flex gap-4 items-center">
                    <span className="bg-[#BDC3C7] text-gray-800 font-bold w-10 h-10 flex items-center justify-center rounded-lg text-lg">2</span>
                    <div>
                        <h3 className="font-bold text-black text-lg">Delivery Address</h3>
                        <p className="text-sm text-black font-medium">No 3/1, 1 street, West Mambalam, Chennai - 33</p>
                    </div>
                </div>
                <button className="px-8 py-3 bg-[#BDC3C7] hover:bg-gray-400 text-black text-lg font-bold rounded-xl transition-colors">Change</button>
            </div>

            {/* Step 3: Order Summary */}
            <div className="bg-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
                <div className="bg-[#3B00E3] px-6 py-4 flex items-center gap-4">
                    <span className="bg-white text-black font-bold w-10 h-10 flex items-center justify-center rounded-lg text-lg">3</span>
                    <h3 className="font-bold text-white text-xl">Order Summary</h3>
                </div>

                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 pb-6">
                        {/* Left Side: Images */}
                        <div className="space-y-4">
                            <div className="relative bg-[#BDC3C7] rounded-xl p-4 aspect-[4/3] flex items-center justify-center border border-gray-100">
                                <Image
                                    src="/images/laptop.png"
                                    alt="Lenovo Laptop"
                                    width={160}
                                    height={120}
                                    className="object-contain "
                                />
                                <span className="absolute bottom-2 right-2 bg-black text-white text-[10px] w-6 h-6 flex items-center justify-center rounded-full font-bold">
                                    +9
                                </span>
                            </div>

                            {/* Small Thumbnails */}
                            <div className="flex gap-2">
                                <div className="w-14 h-12 bg-[#BDC3C7] rounded-md flex items-center justify-center p-1">
                                    <Image src="/images/lenovo.png" alt="thumb" width={40} height={30} className="object-contain" />
                                </div>
                                <div className="w-14 h-12 bg-[#BDC3C7] rounded-md flex items-center justify-center p-1">
                                    <Image src="/images/laptop-back.png" alt="thumb" width={40} height={30} className="object-contain" />
                                </div>
                                <div className="w-14 h-12 bg-[#BDC3C7] rounded-md flex items-center justify-center p-1 relative">
                                    <Image src="/images/lenovo.png" alt="thumb" width={40} height={30} className="object-contain opacity-60" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-black/80 rounded-full p-0.5">
                                            <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Details */}
                        <div className="flex flex-col justify-between">
                            <h4 className="text-black text-sm font-semibold leading-relaxed">
                                Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD NVMe, Windows 11, Dolby Audio, Arctic Grey, 1 Year Onsite Brand Warranty
                            </h4>

                            <div className="flex flex-col gap-1 border-y border-dashed border-gray-400 py-4 mt-auto">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-black font-bold">4.5</span>
                                        <div className="flex items-center gap-0.5">
                                            {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-[#FF5A2D] text-[#FF5A2D]" />)}
                                            <Star className="w-4 h-4 text-[#FF5A2D] fill-[#FF5A2D] clip-half" />
                                        </div>
                                    </div>

                                    <div className="flex items-baseline gap-2">
                                        <span className="text-black text-4xl font-bold">₹ 27,000</span>
                                        <span className="text-red-600 text-sm line-through font-bold">30,000</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <div className="flex flex-col leading-tight">
                            <span className="text-black font-bold text-lg">Select The Quantity</span>
                        </div>

                        <div className="flex items-center bg-[#F3F4F6] rounded-xl overflow-hidden border border-gray-300">
                            <button
                                className="w-12 h-10 flex items-center justify-center bg-black text-white hover:bg-gray-800"
                                onClick={() => quantity > 1 && setQuantity(q => q - 1)}
                            >
                                <Minus className="w-6 h-6 stroke-[3px]" />
                            </button>
                            <span className="w-16 h-10 flex items-center justify-center text-xl font-bold text-black border-x border-gray-300">
                                {quantity.toString().padStart(2, '0')}
                            </span>
                            <button
                                className="w-12 h-10 flex items-center justify-center bg-black text-white hover:bg-gray-800"
                                onClick={() => setQuantity(q => q + 1)}
                            >
                                <Plus className="w-6 h-6 stroke-[3px]" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
