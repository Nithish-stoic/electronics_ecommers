import React from "react";
import { ChevronDown } from "lucide-react";

export default function EMICalculator() {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 h-full">
            <h3 className="font-bold text-gray-900 mb-6">EMI Calculator</h3>

            {/* Slider */}
            <div className="mb-6">
                <div className="flex justify-between text-xs font-semibold mb-2">
                    <span>Select EMI Duration</span>
                    <span>12 Months</span>
                </div>
                <div className="relative h-2 bg-gray-200 rounded-full">
                    <div className="absolute top-0 left-0 h-full w-1/2 bg-[#FF4500] rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#FF4500] rounded-full shadow cursor-pointer"></div>
                </div>
            </div>

            {/* Dropdown */}
            <div className="mb-6">
                <div className="flex justify-between text-xs font-semibold mb-2">
                    <span>Select EMI Option</span>
                </div>
                <div className="relative border border-gray-300 rounded px-3 py-2 flex items-center justify-between cursor-pointer">
                    <span className="text-xs text-gray-400">Select Bank</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
            </div>

            <div className="border-t border-dashed border-gray-300 my-4"></div>

            <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-sm text-gray-800">Total EMI Amount</span>
                <span className="font-bold text-lg text-gray-900">₹ 27,000</span>
            </div>

            <button className="w-full bg-[#3D550C] text-white font-bold py-3 rounded hover:bg-[#2d4009] transition-colors text-sm">
                Submit
            </button>

        </div>
    );
}
