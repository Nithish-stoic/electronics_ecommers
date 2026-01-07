import React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const categories = [
    { name: "Smartphone", img: "https://placehold.co/100x150/png?text=Phone" },
    { name: "Laptop", img: "https://placehold.co/150x100/png?text=Laptop" },
    { name: "Headphone", img: "https://placehold.co/100x100/png?text=Headphone" },
    { name: "Watch", img: "https://placehold.co/100x100/png?text=Watch" },
    { name: "Keyboard", img: "https://placehold.co/150x50/png?text=Keyboard" },
    { name: "Camera", img: "https://placehold.co/100x100/png?text=Camera" },
];

export default function CategorySection() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Explore Popular Categories</h2>
                <a href="#" className="text-sm font-medium text-gray-500 hover:text-black">View all</a>
            </div>

            <div className="flex items-center gap-4">
                <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                    <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="flex-1 flex items-center justify-between overflow-x-auto gap-4 scrollbar-hide py-2">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2 group cursor-pointer min-w-[100px]">
                            <div className="w-24 h-24 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center p-4 group-hover:border-blue-200 transition-colors">
                                <Image
                                    src={cat.img}
                                    alt={cat.name}
                                    width={80}
                                    height={80}
                                    className="object-contain max-h-16"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </section>
    );
}
