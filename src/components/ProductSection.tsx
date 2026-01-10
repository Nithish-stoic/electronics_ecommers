import React from "react";
import ProductCard from "./ProductCard";

interface ProductSectionProps {
    title: string;
    products: Array<{
        name: string;
        price: number;
        rating: number;
        image: string;
        isNew?: boolean;
    }>;
}

export default function ProductSection({ title, products }: ProductSectionProps) {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                <a href="#" className="text-sm font-medium text-black hover:underline transition-all">View all</a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {products.map((product, idx) => (
                    <ProductCard key={idx} {...product} />
                ))}
            </div>
        </section>
    );
}
