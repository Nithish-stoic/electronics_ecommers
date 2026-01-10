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
                    src="/images/laptop.png"
                    alt="Lenovo Laptop"
                    width={400}
                    height={300}
                    className="object-contain" // mix-blend-multiply if background was not white 
                />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4">
                {/* Thumbnail 1: Front View */}
                <div className="bg-gray-200 rounded-2xl p-2 w-32 h-32 flex items-center justify-center cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all">
                    <Image
                        src="/images/lenovo.png"
                        alt="Front View"
                        width={100}
                        height={100}
                        className="object-contain"
                    />
                </div>

                {/* Thumbnail 2: Back View */}
                <div className="bg-gray-200 rounded-2xl p-2 w-32 h-32 flex items-center justify-center cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all">
                    <Image
                        src="/images/laptop-back.png"
                        alt="Back View"
                        width={100}
                        height={100}
                        className="object-contain"
                    />
                </div>

                {/* Thumbnail 3: Video Preview */}
                <div className="bg-gray-200 rounded-2xl p-2 w-32 h-32 flex items-center justify-center cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all relative">
                    <Image
                        src="/images/lenovo.png"
                        alt="Video Preview"
                        width={100}
                        height={100}
                        className="object-contain opacity-80"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/60 rounded-full p-2">
                            <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
