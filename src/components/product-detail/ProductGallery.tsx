import React from "react";
import Image from "next/image";
import { Heart, Maximize2 } from "lucide-react";

export default function ProductGallery() {
    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-gray-100 rounded-2xl p-8 aspect-[4/3] flex items-center justify-center group overflow-hidden">
                <button className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
                    <Heart className="w-5 h-5 text-gray-500" />
                </button>
                <button className="absolute bottom-4 right-4 z-10 p-2 bg-black text-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                </button>
                <Image
                    src="https://placehold.co/400x300/png?text=Lenovo+Laptop"
                    alt="Lenovo Laptop"
                    width={400}
                    height={300}
                    className="object-contain" // mix-blend-multiply if background was not white 
                />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className={`bg-gray-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center cursor-pointer border-2 ${i === 1 ? 'border-orange-500' : 'border-transparent'}`}>
                        <Image
                            src={`https://placehold.co/100x100/png?text=View+${i}`}
                            alt={`View ${i}`}
                            width={60}
                            height={60}
                            className="object-contain"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
