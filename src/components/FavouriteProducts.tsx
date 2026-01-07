
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const products = [
    {
        name: "HP 255 Athlon 4 GB/ 128 GB SSD",
        price: 46000,
        image: "https://placehold.co/200x200/png?text=HP+Laptop",
        link: "/product/laptop"
    },
    {
        name: "Apple iPhone 15 (128 GB) - Blue",
        price: 46000,
        image: "https://placehold.co/200x200/png?text=iPhone+15"
    },
    {
        name: "Basics Wired Keyboard and Mouse",
        price: 46000,
        image: "https://placehold.co/200x200/png?text=Keyboard"
    },
    {
        name: "Canon EOS R50 RF-S18-45mm f/4.5-6.3...",
        price: 46000,
        image: "https://placehold.co/200x200/png?text=Camera"
    }
];

export default function FavouriteProducts() {
    return (
        <section className="container mx-auto px-4 py-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Favourite Product</h2>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
                <button className="bg-black text-white px-6 py-2 rounded-full font-medium text-sm">All Product</button>
                <button className="text-gray-600 px-4 py-2 font-medium text-sm hover:text-black">Washing Machine</button>
                <button className="text-gray-600 px-4 py-2 font-medium text-sm hover:text-black">Fridge</button>
                <button className="text-gray-600 px-4 py-2 font-medium text-sm hover:text-black">Microvan</button>
                <button className="text-gray-600 px-4 py-2 font-medium text-sm hover:text-black">Smart Phone</button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product, idx) => {
                    const Card = (
                        <div className="flex flex-col items-center group cursor-pointer">
                            {/* Card Content Container */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow w-full aspect-square flex flex-col justify-between mb-3 relative">
                                <div className="flex-1 flex items-center justify-center p-4">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={200}
                                        height={200}
                                        className="object-contain"
                                    />
                                </div>

                                <div className="flex items-end justify-between w-full mt-2">
                                    <span className="text-xl font-bold text-gray-900">₹ {product.price.toLocaleString()}</span>
                                    <button className="w-10 h-10 bg-[#d4ff32] rounded flex items-center justify-center hover:bg-lime-400 transition-colors">
                                        <ArrowRight className="w-5 h-5 text-black" />
                                    </button>
                                </div>
                            </div>

                            {/* Product Title below card */}
                            <h3 className="text-sm font-semibold text-gray-800 text-center w-3/4 leading-tight">
                                {product.name}
                            </h3>
                        </div>
                    );

                    return product.link ? (
                        <Link key={idx} href={product.link}>
                            {Card}
                        </Link>
                    ) : (
                        <React.Fragment key={idx}>
                            {Card}
                        </React.Fragment>
                    );
                })}
            </div>
        </section>
    );
}
