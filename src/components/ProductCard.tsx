import React from "react";
import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";

interface ProductProps {
    name: string;
    price: number;
    rating: number;
    image: string;
    isNew?: boolean;
}

export default function ProductCard({ name, price, rating, image, isNew = false }: ProductProps) {
    return (
        <div className="bg-[#E0FFF8] rounded-xl p-3 hover:shadow-md transition-shadow relative group border border-transparent hover:border-cyan-100/50">
            {isNew && (
                <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    NEW
                </span>
            )}

            {/* White Image Container */}
            <div className="w-full aspect-square relative mb-3 bg-white rounded-lg overflow-hidden flex items-center justify-center p-4">
                <Image
                    src={image}
                    alt={name}
                    width={180}
                    height={180}
                    className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
            </div>

            {/* Content */}
            <h3 className="text-black text-sm font-medium mb-1 line-clamp-2 min-h-[40px] leading-tight">
                {name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rating ? 'fill-[#FF5A2D] text-[#FF5A2D]' : 'fill-[#D1D5DB] text-[#D1D5DB]'}`}
                    />
                ))}
            </div>

            {/* Price */}
            <div className="flex items-center">
                <span className="text-black font-bold text-xl flex items-center gap-1">
                    <span className="text-lg">₹</span>
                    {price.toLocaleString()}
                </span>
            </div>
        </div>
    );
}
