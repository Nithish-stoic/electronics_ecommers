import React from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductFilterChips from "@/components/ProductFilterChips";
import ProductListingItem from "@/components/ProductListingItem";

const products = [
    {
        name: "Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD.....",
        description: "FREE delivery Sun, 4 Jan Or fastest delivery Tomorrow, 3 Jan",
        price: 27000,
        originalPrice: 30000,
        rating: 4.5,
        image: "https://placehold.co/300x200/png?text=Lenovo+Laptop"
    },
    {
        name: "Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD.....",
        description: "FREE delivery Sun, 4 Jan Or fastest delivery Tomorrow, 3 Jan",
        price: 27000,
        originalPrice: 30000,
        rating: 4.5,
        image: "https://placehold.co/300x200/png?text=Lenovo+Laptop"
    },
    {
        name: "Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD.....",
        description: "FREE delivery Sun, 4 Jan Or fastest delivery Tomorrow, 3 Jan",
        price: 27000,
        originalPrice: 30000,
        rating: 4.5,
        image: "https://placehold.co/300x200/png?text=Lenovo+Laptop"
    },
    {
        name: "Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Laptop, AMD Graphics, 16GB DDR5 5500Mhz Ram, 512GB SSD.....",
        description: "FREE delivery Sun, 4 Jan Or fastest delivery Tomorrow, 3 Jan",
        price: 27000,
        originalPrice: 30000,
        rating: 4.5,
        image: "https://placehold.co/300x200/png?text=Lenovo+Laptop"
    }
];

export default function LaptopPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Top Filter Chips */}
            <div className="mb-8">
                <ProductFilterChips />
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <FilterSidebar />

                {/* Product List */}
                <div className="flex-1">
                    <h2 className="text-xl font-bold mb-6">List Of Product</h2>
                    <div className="space-y-4">
                        {products.map((product, idx) => (
                            <ProductListingItem key={idx} {...product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
