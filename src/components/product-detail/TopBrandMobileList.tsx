import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";

export default function TopBrandMobileList() {
    const products = [
        {
            id: 1,
            name: "HP 255 Athlon 4 GB/ 128 GB SSD",
            price: "₹ 46,000",
            rating: 4.5,
            image: "https://placehold.co/400x300/png?text=HP+Laptop",
        },
        {
            id: 2,
            name: "Apple iPhone 15 (128 GB) - Blue",
            price: "₹ 54,740",
            rating: 4.8,
            image: "https://placehold.co/300x400/png?text=iPhone+15",
        },
        {
            id: 3,
            name: "Basics Wired Keyboard and Mouse",
            price: "₹ 560",
            rating: 4.2,
            image: "https://placehold.co/400x200/png?text=Keyboard",
        },
        {
            id: 4,
            name: "Canon EOS R50 RF-S18-45mm f/4.5-6.3...",
            price: "₹ 27,000",
            rating: 4.7,
            image: "https://placehold.co/300x300/png?text=Canon+EOS",
        },
        {
            id: 5,
            name: "Noise Twist Round dial Smart Watch....",
            price: "₹ 1,300",
            rating: 4.0,
            image: "https://placehold.co/300x300/png?text=Smart+Watch",
        },
    ];

    return (
        <div className="space-y-4 pt-4">
            <div className="flex justify-between items-end px-2">
                <h3 className="font-bold text-gray-900 text-lg">List of Top Brand Mobile</h3>
                <button className="text-gray-900 text-xs font-bold hover:underline">View all</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="bg-[#FFFFE0] rounded-xl p-3 flex flex-col gap-3 hover:shadow-md transition-shadow cursor-pointer border border-transparent hover:border-yellow-200"
                    >
                        <div className="aspect-square bg-white rounded-lg flex items-center justify-center p-4 relative overflow-hidden">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-contain"
                            />
                        </div>

                        <div className="space-y-1">
                            <h4 className="font-bold text-gray-900 text-xs leading-tight line-clamp-2 min-h-[2.5em]">
                                {product.name}
                            </h4>

                            <div className="flex items-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-orange-500 text-orange-500' : (i === Math.floor(product.rating) && product.rating % 1 !== 0) ? 'fill-orange-500 text-orange-500 clip-half' : 'fill-gray-300 text-gray-300'}`}
                                    /* Simplified rating logic for now, standard star fill */
                                    />
                                ))}
                            </div>

                            <div className="font-bold text-gray-900 text-sm">
                                {product.price}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
