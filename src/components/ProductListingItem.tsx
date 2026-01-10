import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

interface ProductListingItemProps {
    name: string;
    description: string;
    price: number;
    originalPrice: number;
    rating: number;
    image: string;
}

export default function ProductListingItem({ name, description, price, originalPrice, rating, image }: ProductListingItemProps) {
    return (
        <Link href="/product/laptop/detail" className="block">
            <div className="bg-[#f5f5f5] rounded-xl p-4 flex flex-col md:flex-row gap-6 items-center md:items-start group hover:shadow-md transition-shadow cursor-pointer">
                {/* Image */}
                <div className="w-full md:w-64 h-48 bg-white rounded-lg flex items-center justify-center p-4 flex-shrink-0">
                    <Image
                        src= "/images/lenovo.png"
                        alt={name}
                        width={200}
                        height={150}
                        className="object-contain"
                    />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2 w-full">
                    <h3 className="font-bold text-gray-900 text-base md:text-lg leading-tight">
                        {name}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">
                        {description}
                    </p>

                    <p className="text-[10px] text-orange-600 font-medium mt-1">
                        FREE delivery Sun, 4 Jan Or fastest delivery Tomorrow, 3 Jan
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                        <div className="font-bold text-sm bg-white px-2 py-0.5 rounded border border-gray-200">{rating}</div>
                        <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-orange-500 text-orange-500' : 'fill-gray-300 text-gray-300'}`} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Price */}
                <div className="flex flex-col items-end md:self-center min-w-[120px]">
                    <div className="text-2xl font-bold text-gray-900">
                        ₹ {price.toLocaleString()}
                    </div>
                    <div className="text-xs text-red-500 line-through font-medium">
                        {originalPrice.toLocaleString()}
                    </div>
                </div>
            </div>
        </Link>
    );
}
