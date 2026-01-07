import React from "react";
import { Star } from "lucide-react";

export default function ProductInfo() {
    return (
        <div className="space-y-6">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD NVMe, Windows 11, Dolby Audio, Arctic Grey, 1 Year Onsite Brand Warranty
            </h1>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 bg-white border border-gray-200 px-2 py-1 rounded text-sm font-bold">
                    4.5 <Star className="w-3 h-3 fill-orange-500 text-orange-500" />
                </div>
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                </div>
            </div>

            <div className="flex items-baseline gap-3 border-b border-dashed border-gray-300 pb-6">
                <span className="text-3xl font-bold text-gray-900">₹ 27,000</span>
                <span className="text-sm text-red-500 line-through font-semibold">30,000</span>
            </div>

            <div className="space-y-4">
                <div>
                    <h3 className="font-bold text-gray-900 mb-3">Processor</h3>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:border-black transition-colors focus:ring-2 focus:ring-black">Core i7 - 12700H</button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:border-black transition-colors focus:ring-2 focus:ring-black">Core i9 - 12700H</button>
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-gray-900 mb-3">Computer Memory Size</h3>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:border-black transition-colors focus:ring-2 focus:ring-black">16 GB</button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:border-black transition-colors focus:ring-2 focus:ring-black">32 GB</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
