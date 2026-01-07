import React from "react";

const brands = ["Apple", "Lenovo", "ThinkPad", "Asus", "HP"];

export default function FilterSidebar() {
    return (
        <div className="w-full md:w-64 flex-shrink-0 space-y-8">
            {/* Brands Filter */}
            <div>
                <h3 className="font-bold text-lg mb-4">Filters</h3>
                <h4 className="font-semibold mb-3">Brands</h4>
                <div className="space-y-2">
                    {brands.map((brand) => (
                        <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center">
                                <input type="checkbox" className="peer w-5 h-5 rounded border-2 border-gray-300 checked:bg-orange-500 checked:border-orange-500 transition-colors appearance-none cursor-pointer" />
                                <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-gray-700 font-medium">{brand}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="border-t border-dashed border-gray-300 my-4"></div>

            {/* Duplicate Brands Filter for demonstration of multiple sections */}
            <div>
                <h4 className="font-semibold mb-3">Brands</h4>
                <div className="space-y-2">
                    {brands.map((brand) => (
                        <label key={`2-${brand}`} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center">
                                <input type="checkbox" className="peer w-5 h-5 rounded border-2 border-gray-300 checked:bg-orange-500 checked:border-orange-500 transition-colors appearance-none cursor-pointer" />
                                <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-gray-700 font-medium">{brand}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
