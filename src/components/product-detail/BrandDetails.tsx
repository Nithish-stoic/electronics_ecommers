
import React from "react";

export default function BrandDetails() {
    const specs = [
        { label: "Model Name", value: "255 G10" },
        { label: "Screen Size", value: "39.6 Centimetres" },
        { label: "Graphics Card", value: "Integrated" },
        { label: "Hard Disk Size", value: "128 GB" },
        { label: "CPU", value: "8 GB" },
        { label: "Colour", value: "Silver" },
        { label: "CPU Model", value: "Others" },
        { label: "Operating System", value: "Windows 11 Home" },
        { label: "Special Feature", value: "Anti Glare Coating" },
    ];

    return (
        <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-sm">Brand</h3>

            <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold text-gray-800">
                {specs.map((spec, idx) => (
                    <div key={idx} className="flex gap-1 items-center">
                        <span className="text-gray-900 whitespace-nowrap">{spec.label} :</span>
                        <span className="text-gray-700 whitespace-nowrap">{spec.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
