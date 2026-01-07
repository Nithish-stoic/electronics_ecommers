import React, { useState } from "react";
import Image from "next/image";
import { Star, Minus, Plus } from "lucide-react";

export default function CheckoutSteps() {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="space-y-4">
            {/* Step 1: Login */}
            <div className="bg-gray-100 rounded-lg p-4 flex justify-between items-center border border-gray-200">
                <div className="flex gap-4 items-center">
                    <span className="bg-gray-300 text-gray-600 font-bold w-8 h-8 flex items-center justify-center rounded-md text-sm">1</span>
                    <div>
                        <h3 className="font-bold text-gray-900 text-sm">Login</h3>
                        <p className="text-xs text-gray-600 font-bold mt-1">+91 93456 65442</p>
                    </div>
                </div>
                <button className="px-4 py-1.5 bg-gray-300 hover:bg-gray-400 text-gray-700 text-xs font-bold rounded">Change</button>
            </div>

            {/* Step 2: Delivery Address */}
            <div className="bg-gray-100 rounded-lg p-4 flex justify-between items-center border border-gray-200">
                <div className="flex gap-4 items-center">
                    <span className="bg-gray-300 text-gray-600 font-bold w-8 h-8 flex items-center justify-center rounded-md text-sm">2</span>
                    <div>
                        <h3 className="font-bold text-gray-900 text-sm">Delivery Address</h3>
                        <p className="text-xs text-gray-600 font-bold mt-1">No 3/1, 1 street, West Mambalam, Chennai - 33</p>
                    </div>
                </div>
                <button className="px-4 py-1.5 bg-gray-300 hover:bg-gray-400 text-gray-700 text-xs font-bold rounded">Change</button>
            </div>

            {/* Step 3: Order Summary */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-[#4a00e0] px-4 py-3 flex items-center gap-4">
                    <span className="bg-white text-[#4a00e0] font-bold w-9 h-9 flex items-center justify-center rounded-md text-base shadow-sm">3</span>
                    <h3 className="font-bold text-white text-lg">Order Summary</h3>
                </div>

                <div className="p-4 md:p-6">
                    <div className="flex gap-4 md:gap-6">
                        {/* Product Image Side */}
                        <div className="flex flex-col gap-2 shrink-0">
                            <div className="w-24 h-24 md:w-32 md:h-24 relative bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
                                <Image
                                    src="https://placehold.co/200x150/png?text=Lenovo"
                                    alt="Lenovo Laptop"
                                    fill
                                    className="object-contain p-2"
                                />
                                <span className="absolute bottom-1 right-1 bg-black text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">+5</span>
                            </div>
                            <div className="flex gap-2 justify-center">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-7 h-7 md:w-8 md:h-8 bg-gray-50 rounded border border-gray-200 flex items-center justify-center relative">
                                        <Image
                                            src="https://placehold.co/50x50/png?text=Tb"
                                            alt="thumb"
                                            fill
                                            className="object-cover rounded"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Product Details Side */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div className="space-y-1">
                                <h4 className="font-bold text-gray-900 text-sm leading-tight line-clamp-4">
                                    Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD NVMe, Windows 11, Dolby Audio, Arctic Grey, 1 Year Onsite Brand Warranty
                                </h4>

                                <div className="flex items-center gap-2 mt-1">
                                    <span className="font-bold text-gray-900 text-sm">4.5</span>
                                    <div className="flex items-center gap-0.5">
                                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />)}
                                        <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500 clip-half" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-end gap-1 mt-2">
                                <span className="text-xl font-bold text-gray-900 mb-1">₹</span>
                                <span className="text-3xl font-bold text-gray-900 leading-none">27,000</span>
                                <span className="text-xs text-red-500 line-through font-bold mb-1 ml-2">30,000</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-6 border-t border-dashed border-gray-200 pt-4">
                        <div className="flex flex-col leading-tight">
                            <span className="font-bold text-gray-900 text-sm">Select The</span>
                            <span className="font-bold text-gray-900 text-sm">Quantity</span>
                        </div>
                        <div className="flex items-center rounded-md overflow-hidden bg-white border border-gray-200 shadow-sm">
                            <button
                                className="w-10 h-9 flex items-center justify-center bg-black text-white hover:bg-gray-800 transition-colors"
                                onClick={() => quantity > 1 && setQuantity(q => q - 1)}
                            >
                                <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-12 text-center font-bold text-gray-900 text-sm bg-white h-9 flex items-center justify-center border-x border-gray-200">{quantity.toString().padStart(2, '0')}</span>
                            <button
                                className="w-10 h-9 flex items-center justify-center bg-black text-white hover:bg-gray-800 transition-colors"
                                onClick={() => setQuantity(q => q + 1)}
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
