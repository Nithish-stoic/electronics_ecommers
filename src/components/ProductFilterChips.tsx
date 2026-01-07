import React from "react";

const filters = ["Best Laptop", "Apple", "Dell", "HP", "Lenovo", "ASUS", "Gaming Laptop", "ASUS", "Dell"];

export default function ProductFilterChips() {
    return (
        <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide md:justify-center">
            {filters.map((filter, idx) => (
                <button
                    key={idx}
                    className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors
                ${idx === 0
                            ? 'bg-[#FF4500] text-white hover:bg-orange-700'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}
            `}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}
