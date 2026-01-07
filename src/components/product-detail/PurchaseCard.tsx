"use client";
import React, { useState } from "react";
import { ShoppingCart, Square } from "lucide-react";
import Link from "next/link";

export default function PurchaseCard() {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="border border-gray-200 rounded-2xl p-6 space-y-6">
            {/* Compare Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer select-none">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                <span className="font-bold text-gray-700">Compare To Relevant</span>
            </label>

            {/* Quantity Stepper */}
            <div>
                <h4 className="font-medium text-sm text-gray-600 mb-2">Select The Quantity</h4>
                <div className="flex items-center justify-between border border-gray-200 rounded-lg p-1">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center bg-black text-white rounded font-bold"
                    >-</button>
                    <span className="font-bold text-gray-900">{quantity.toString().padStart(2, '0')}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-black text-white rounded font-bold"
                    >+</button>
                </div>
            </div>

            {/* Price Summary */}
            <div className="flex justify-between items-center">
                <span className="font-bold text-gray-700">Price</span>
                <span className="font-bold text-xl text-gray-900">₹ {(27000 * quantity).toLocaleString()}</span>
            </div>

            {/* Delivery Info */}
            <div className="text-xs text-center text-gray-500 space-y-1">
                <p>FREE delivery Thursday, 1 January.</p>
                <p>Or</p>
                <p>fastest delivery Tomorrow, 31 December. Order within 8 hrs 34 mins</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
                <button className="w-full bg-[#FF4500] hover:bg-orange-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
                    <ShoppingCart className="w-5 h-5 fill-white" />
                    Add to Cart
                </button>
                <Link href="/checkout" className="flex-1 bg-[#FF4500] hover:bg-[#ff571a] text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition-all text-sm flex items-center justify-center">
                    Buy Now
                </Link>
            </div>
        </div>
    );
}
