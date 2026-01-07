import React from "react";

export default function TopBrandLeft() {
    return (
        <div className="flex flex-col justify-center gap-4 h-full p-6">
            <h3 className="font-bold text-gray-900"><span className="text-gray-600">Top Brand</span> HP</h3>

            <ul className="list-disc list-outside ml-4 space-y-3 text-xs text-gray-800 font-bold">
                <li>86% positive ratings from 100K+ customers</li>
                <li>100K+ recent orders from this brand</li>
                <li>12+ years on Amazon</li>
            </ul>
        </div>
    );
}
