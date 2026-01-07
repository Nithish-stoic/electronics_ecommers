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
        <div className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-lg transition-shadow relative group">
            {isNew && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    NEW
                </span>
            )}

            <div className="w-full h-40 relative mb-4 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center">
                <Image
                    src={image}
                    alt={name}
                    width={150}
                    height={150}
                    className="object-contain group-hover:scale-105 transition-transform"
                />
            </div>

            <h3 className="font-semibold text-sm mb-1 line-clamp-2 min-h-[40px]">{name}</h3>

            <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={`w-3 h-3 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
                    />
                ))}
            </div>

            <div className="flex items-center justify-between">
                <span className="font-bold text-lg">₹ {price.toLocaleString()}</span>
                <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
