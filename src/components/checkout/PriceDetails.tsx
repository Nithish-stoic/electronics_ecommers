import React from "react";
import { ShieldCheck } from "lucide-react";

export default function PriceDetails() {
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                    <h3 className="font-bold text-gray-900 text-lg">Price Details</h3>
                </div>
                <div className="p-4 space-y-4">
                    <div className="flex justify-between items-center text-sm font-medium text-gray-700">
                        <span>Price 01 item</span>
                        <span className="font-bold text-gray-900">₹ 27,000</span>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-base mb-2">Fees</h4>
                        <div className="flex justify-between items-center text-sm font-medium text-gray-700">
                            <span>Protect Promise Fee</span>
                            <span className="font-bold text-gray-900">₹ 160</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-lg font-bold text-gray-900">
                        <span>Total Payable</span>
                        <span>₹ 27,160</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-3 items-start p-2">
                <ShieldCheck className="w-6 h-6 text-gray-900 flex-shrink-0" />
                <p className="text-xs text-gray-600 font-medium leading-tight">
                    Safe and Secure payment easy return<br />100 % Authentic product
                </p>
            </div>

            <button className="w-full bg-[#FF4500] hover:bg-[#ff571a] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transition-all text-lg">
                Pay Now
            </button>
        </div>
    );
}
