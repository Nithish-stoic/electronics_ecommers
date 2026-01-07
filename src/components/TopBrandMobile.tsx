import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

const products = [
    {
        name: "HP 255 Athlon 4 GB/ 128 GB SSD",
        price: 46000,
        rating: 4.5,
        image: "https://placehold.co/200x200/png?text=HP+Laptop",
        link: "/product/laptop"
    },
    {
        name: "Apple iPhone 15 (128 GB) - Blue",
        price: 54740,
        rating: 4.5,
        image: "https://placehold.co/200x200/png?text=iPhone+15"
    },
    {
        name: "Basics Wired Keyboard and Mouse",
        price: 560,
        rating: 4.5,
        image: "https://placehold.co/200x200/png?text=Keyboard"
    },
    {
        name: "Canon EOS R50 RF-S18-45mm f/4.5-6.3 IS STM",
        price: 27000,
        rating: 4.5,
        image: "https://placehold.co/200x200/png?text=Canon+R50"
    },
    {
        name: "Noise Twist Round dial Smart Watch",
        price: 1300,
        rating: 4.5,
        image: "https://placehold.co/200x200/png?text=Smart+Watch"
    }
];

export default function TopBrandMobile() {
    return (
        <section className="container mx-auto px-4 py-8">
            {/* Geometric Colorful Header */}
            <div className="relative bg-gradient-to-r from-orange-300 via-pink-300 to-blue-300 rounded-t-3xl p-8 pt-12 pb-32 overflow-hidden">
                {/* Decorative Overlay Shapes for "Geometric" feel */}
                <div className="absolute top-0 left-0 w-full h-full opacity-30">
                    <div className="absolute top-0 left-[10%] w-40 h-40 bg-white rotate-45 transform origin-center mix-blend-overlay"></div>
                    <div className="absolute bottom-0 right-[20%] w-60 h-60 bg-white rotate-12 transform origin-center mix-blend-overlay"></div>
                    <div className="absolute top-10 right-10 w-20 h-20 bg-blue-500 rounded-full blur-xl mix-blend-multiply"></div>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                    <h2 className="text-2xl md:text-3xl font-bold text-black">List of Top Brand Mobile</h2>
                    <a href="#" className="text-sm font-semibold text-gray-800 hover:underline">View all</a>
                </div>
            </div>

            {/* Overlapping Product Cards */}
            <div className="relative z-20 px-4 -mt-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {products.map((product, idx) => {
                        const CardContent = (
                            <div className="bg-[#FFFFE0] rounded-xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-50 cursor-pointer">
                                <div className="flex-1 flex items-center justify-center mb-4 min-h-[160px]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={160}
                                        height={160}
                                        className="object-contain hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                <div className="space-y-2 mt-auto">
                                    <h3 className="font-semibold text-gray-800 text-sm leading-tight line-clamp-2 min-h-[40px]">
                                        {product.name}
                                    </h3>

                                    <div className="flex items-center gap-1">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className="w-3 h-3 fill-orange-500 text-orange-500" />
                                        ))}
                                    </div>

                                    <div className="text-xl font-bold text-gray-900">
                                        ₹ {product.price.toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        );

                        return product.link ? (
                            <Link key={idx} href={product.link}>
                                {CardContent}
                            </Link>
                        ) : (
                            <div key={idx}>{CardContent}</div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
